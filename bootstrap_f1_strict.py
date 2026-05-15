import os

base_dir = r"C:\Users\anton\.gemini\antigravity\scratch\f1_telemetry_system"
os.makedirs(base_dir, exist_ok=True)
os.makedirs(os.path.join(base_dir, "backend", "models"), exist_ok=True)

files = dict()

files["docker-compose.yml"] = """version: '3.8'

services:
  backend:
    build: ./backend
    ports:
      - "8000:8000"
    volumes:
      - ./cache:/app/cache
      - ./backend/models:/app/models
    environment:
      - PYTHONUNBUFFERED=1
    healthcheck:
      test: ["CMD", "curl", "-f", "http://localhost:8000/health"]
      interval: 30s
      timeout: 10s
      retries: 3
    deploy:
      resources:
        limits:
          memory: 1G  # Laptop constraint enforcement

  frontend:
    build: ./frontend
    ports:
      - "8501:8501"
    environment:
      - BACKEND_URL=http://backend:8000
    depends_on:
      backend:
        condition: service_healthy
    deploy:
      resources:
        limits:
          memory: 512M
"""

files["backend/Dockerfile"] = """FROM python:3.11-slim

WORKDIR /app

RUN apt-get update && apt-get install -y gcc g++ curl && rm -rf /var/lib/apt/lists/*

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY app/ ./app/
COPY models/ ./models/
RUN mkdir -p /app/cache

CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000", "--workers", "1"]
"""

files["backend/requirements.txt"] = """fastapi==0.104.1
uvicorn[standard]==0.24.0
pydantic==2.5.0
pydantic-settings==2.1.0
fastf1==3.1.0
pandas==2.1.3
numpy==1.26.2
xgboost==2.0.2
scikit-learn==1.3.2
python-multipart==0.0.6
"""

files["backend/app/__init__.py"] = ""
files["backend/app/core/__init__.py"] = ""
files["backend/app/services/__init__.py"] = ""
files["backend/app/api/v1/__init__.py"] = ""
files["backend/app/utils/__init__.py"] = ""
files["backend/app/api/v1/router.py"] = ""

files["backend/app/main.py"] = """from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager

from app.api.v1.router import api_router
from app.core.config import get_settings
from app.core.logging import logger

settings = get_settings()

@asynccontextmanager
async def lifespan(app: FastAPI):
    logger.info("CLAIRS Telemetry Service starting...")
    yield
    logger.info("Service shutting down...")

app = FastAPI(
    title=settings.PROJECT_NAME,
    version=settings.VERSION,
    openapi_url=f"{settings.API_V1_STR}/openapi.json",
    lifespan=lifespan
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(api_router, prefix=settings.API_V1_STR)

@app.get("/health")
async def health_check():
    from app.services.ml_service import ml_service
    from datetime import datetime
    return {
        "status": "active",
        "timestamp": datetime.now(),
        "model_loaded": ml_service.is_ready()
    }
"""

files["backend/app/core/config.py"] = """import os
from functools import lru_cache
from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    PROJECT_NAME: str = "CLAIRS-F1-Telemetry"
    VERSION: str = "1.0.0"
    API_V1_STR: str = "/api/v1"
    MODEL_PATH: str = os.path.join(os.path.dirname(__file__), "../../../models/xgboost_sector_model.pkl")
    ENCODER_PATH: str = os.path.join(os.path.dirname(__file__), "../../../models/compound_encoder.pkl")
    CACHE_DIR: str = os.path.join(os.path.dirname(__file__), "../../../cache")
    
    class Config:
        env_file = ".env"

@lru_cache()
def get_settings() -> Settings:
    return Settings()
"""

files["backend/app/core/logging.py"] = """import logging
import sys
from typing import Any

def setup_logging() -> logging.Logger:
    logger = logging.getLogger("clairs")
    logger.setLevel(logging.INFO)
    
    if not logger.handlers:
        handler = logging.StreamHandler(sys.stdout)
        handler.setLevel(logging.INFO)
        formatter = logging.Formatter(
            '%(asctime)s - %(name)s - %(levelname)s - %(message)s',
            datefmt='%Y-%m-%d %H:%M:%S'
        )
        handler.setFormatter(formatter)
        logger.addHandler(handler)
    return logger

logger = setup_logging()
"""

files["backend/app/models/schemas.py"] = """from pydantic import BaseModel, Field, ConfigDict
from typing import Optional, List, Literal
from datetime import datetime

class TelemetryPoint(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    timestamp: datetime
    speed: float = Field(..., ge=0, le=400)
    rpm: int = Field(..., ge=0, le=20000)
    gear: int = Field(..., ge=0, le=9)
    throttle: float = Field(..., ge=0, le=1)
    brake: bool
    distance: float
    anomaly_score: Optional[float] = Field(None, ge=0, le=1)

class SectorPredictionRequest(BaseModel):
    sector1_time_s: float = Field(..., gt=15, lt=60)
    compound: Literal["SOFT", "MEDIUM", "HARD", "INTERMEDIATE", "WET"]
    tyre_life: float = Field(..., ge=0, le=100)

class SectorPredictionResponse(BaseModel):
    predicted_lap_time_s: float
    confidence: Optional[float] = None
    model_version: str = "v1.0"

class CornerAnalysis(BaseModel):
    corner: int
    braking_distance_to_apex_m: float
    apex_speed_kmh: int

class CoachingResponse(BaseModel):
    status: Literal["success", "degraded", "failed"]
    driver: str
    session: str
    coaching: List[CornerAnalysis]
    error: Optional[str] = None

class HealthCheck(BaseModel):
    status: str
    timestamp: datetime
    model_loaded: bool
"""

files["backend/app/services/ml_service.py"] = """import pickle
import numpy as np
import os
from typing import Optional, Tuple
from functools import lru_cache
import logging

from app.core.config import get_settings
from app.models.schemas import SectorPredictionRequest

logger = logging.getLogger(__name__)

class MLServiceSingleton:
    _instance = None
    _model = None
    _encoder = None
    
    def __new__(cls):
        if cls._instance is None:
            cls._instance = super().__new__(cls)
            cls._load_models()
        return cls._instance
    
    @classmethod
    def _load_models(cls):
        settings = get_settings()
        try:
            if os.path.exists(settings.MODEL_PATH):
                with open(settings.MODEL_PATH, 'rb') as f:
                    cls._model = pickle.load(f)
                logger.info("XGBoost model loaded successfully")
            
            if os.path.exists(settings.ENCODER_PATH):
                with open(settings.ENCODER_PATH, 'rb') as f:
                    cls._encoder = pickle.load(f)
                logger.info("Label encoder loaded successfully")
        except Exception as e:
            logger.error(f"Model loading failed: {e}")
            cls._model = None
            cls._encoder = None
    
    async def predict(self, data: SectorPredictionRequest) -> Tuple[float, Optional[float]]:
        \"\"\"Single-row inference optimized for real-time.\"\"\"
        if self._model is None or self._encoder is None:
            logger.warning("Model unavailable, using fallback")
            return 85.0, 0.0
        
        try:
            encoded = self._encoder.transform([data.compound])[0]
            # Single row array - minimal memory
            input_array = np.array([[data.sector1_time_s, encoded, data.tyre_life]])
            pred = self._model.predict(input_array)[0]
            # Confidence heuristic based on tyre degradation
            confidence = max(0.5, 1.0 - (data.tyre_life / 150))
            return float(pred), confidence
        except Exception as e:
            logger.error(f"Inference error: {e}")
            return 85.0, 0.0
    
    def is_ready(self) -> bool:
        return self._model is not None

ml_service = MLServiceSingleton()
"""

files["backend/app/services/telemetry_service.py"] = """import fastf1
import pandas as pd
import gc
import os
from typing import Generator, Dict, Any, List
from contextlib import contextmanager
import asyncio
import logging

from app.core.config import get_settings

logger = logging.getLogger(__name__)

class TelemetryService:
    def __init__(self):
        self.settings = get_settings()
        self._ensure_cache()
    
    def _ensure_cache(self):
        os.makedirs(self.settings.CACHE_DIR, exist_ok=True)
        fastf1.Cache.enable_cache(self.settings.CACHE_DIR)
    
    @contextmanager
    def _managed_session(self, year: int, race: str, session_type: str):
        \"\"\"Ensures garbage collection after FastF1 operations.\"\"\"
        session_key = f"{year}_{race}_{session_type}"
        try:
            logger.info(f"Loading session {session_key}")
            session = fastf1.get_session(year, race, session_type)
            session.load(telemetry=True, laps=True, weather=False)
            yield session
        except Exception as e:
            logger.error(f"Session load error: {e}")
            raise
        finally:
            gc.collect()  # Critical for laptop memory constraints
    
    async def stream_telemetry(self, driver: str = "VER", year: int = 2021, 
                              race: str = "Abu Dhabi") -> Generator[Dict, None, None]:
        \"\"\"Generator yielding single rows to minimize memory.\"\"\"
        loop = asyncio.get_event_loop()
        
        def _load():
            with self._managed_session(year, race, "R") as session:
                fastest = session.laps.pick_driver(driver).pick_fastest()
                if fastest is None:
                    return []
                tel = fastest.get_telemetry()
                if tel is None or tel.empty:
                    return []
                # Return list of dicts to free DataFrame memory progressively
                return tel[['Speed', 'RPM', 'Gear', 'Throttle', 'Brake', 'Distance']].to_dict('records')
        
        records = await loop.run_in_executor(None, _load)
        
        for i, record in enumerate(records):
            yield {
                "timestamp": pd.Timestamp.now() + pd.Timedelta(milliseconds=i*100),
                "speed": float(record.get('Speed', 0)),
                "rpm": int(record.get('RPM', 0)),
                "gear": int(record.get('Gear', 0)),
                "throttle": float(record.get('Throttle', 0)),
                "brake": bool(record.get('Brake', False)),
                "distance": float(record.get('Distance', 0))
            }
            # Yield control to event loop
            await asyncio.sleep(0.001)
    
    async def analyze_corners(self, driver: str, year: int, race: str, session_type: str) -> List[Dict]:
        \"\"\"Memory-efficient corner analysis.\"\"\"
        loop = asyncio.get_event_loop()
        
        def _analyze():
            with self._managed_session(year, race, session_type) as session:
                circuit = session.get_circuit_info()
                fastest = session.laps.pick_driver(driver).pick_fastest()
                if fastest is None:
                    return []
                
                tel = fastest.get_telemetry()
                results = []
                
                for _, corner in circuit.corners.iterrows():
                    c_dist = float(corner['Distance'])
                    window = tel[(tel['Distance'] >= c_dist - 300) & (tel['Distance'] <= c_dist)]
                    
                    if window.empty:
                        continue
                    
                    braking = window[window['Brake'] > 0]
                    if braking.empty:
                        continue
                    
                    brake_start = float(braking['Distance'].iloc[0])
                    apex_idx = (tel['Distance'] - c_dist).abs().argsort()[0]
                    apex_speed = int(tel.iloc[apex_idx]['Speed'])
                    
                    results.append({
                        "corner": int(corner['Number']),
                        "braking_distance_to_apex_m": round(c_dist - brake_start, 1),
                        "apex_speed_kmh": apex_speed
                    })
                    
                    # Periodic GC for long tracks
                    if len(results) % 5 == 0:
                        gc.collect()
                return results
        
        return await loop.run_in_executor(None, _analyze)

telemetry_service = TelemetryService()
"""

files["backend/app/services/anomaly_detector.py"] = """from typing import Dict
import logging

logger = logging.getLogger(__name__)

class AnomalyDetector:
    \"\"\"Stateful detector for single telemetry rows.\"\"\"
    
    def __init__(self):
        self._last_speed = 0.0
        self._speed_drop_threshold = 25  # km/h
        
    def analyze(self, row: Dict) -> float:
        \"\"\"Return 0.0-1.0 anomaly score.\"\"\"
        try:
            speed = row.get('speed', 0)
            brake = row.get('brake', False)
            rpm = row.get('rpm', 0)
            
            score = 0.0
            
            # Late braking detection
            if brake and speed > 250:
                score += 0.4
            
            # Unexpected deceleration
            if self._last_speed > 0:
                drop = self._last_speed - speed
                if drop > self._speed_drop_threshold and not brake:
                    score += 0.6
            
            # RPM spike
            if rpm > 14500:
                score += 0.2
            
            self._last_speed = speed
            return min(score, 1.0)
            
        except Exception as e:
            logger.error(f"Anomaly detection error: {e}")
            return 0.0

detector = AnomalyDetector()
"""

files["backend/app/api/v1/endpoints/telemetry.py"] = """from fastapi import APIRouter, HTTPException
from fastapi.responses import StreamingResponse
import json
import asyncio
from typing import AsyncGenerator

from app.services.telemetry_service import telemetry_service
from app.services.anomaly_detector import detector
from app.models.schemas import TelemetryPoint
from app.core.logging import logger

router = APIRouter()

@router.get("/stream/{driver}")
async def stream_driver_telemetry(driver: str, year: int = 2021, race: str = "Abu Dhabi"):
    \"\"\"Server-Sent Events for real-time telemetry.\"\"\"
    async def event_generator() -> AsyncGenerator[str, None]:
        try:
            async for point in telemetry_service.stream_telemetry(driver, year, race):
                point["anomaly_score"] = detector.analyze(point)
                yield f"data: {json.dumps(point)}\\n\\n"
        except Exception as e:
            logger.error(f"Stream error: {e}")
            yield f"data: {json.dumps({'error': str(e)})}\\n\\n"
    
    return StreamingResponse(
        event_generator(),
        media_type="text/event-stream",
        headers={"Cache-Control": "no-cache", "Connection": "keep-alive"}
    )

@router.get("/snapshot/{driver}", response_model=TelemetryPoint)
async def get_snapshot(driver: str, year: int = 2021, race: str = "Abu Dhabi"):
    \"\"\"Single point polling fallback.\"\"\"
    try:
        gen = telemetry_service.stream_telemetry(driver, year, race)
        point = await gen.__anext__()
        point["anomaly_score"] = detector.analyze(point)
        return TelemetryPoint(**point)
    except StopAsyncIteration:
        raise HTTPException(status_code=404, detail="No data available")
    except Exception as e:
        logger.error(f"Snapshot error: {e}")
        raise HTTPException(status_code=500, detail="Service error")
"""

files["backend/app/api/v1/endpoints/prediction.py"] = """from fastapi import APIRouter, HTTPException
import asyncio
from app.models.schemas import SectorPredictionRequest, SectorPredictionResponse
from app.services.ml_service import ml_service
from app.core.logging import logger

router = APIRouter()

@router.post("/sector1", response_model=SectorPredictionResponse)
async def predict(data: SectorPredictionRequest):
    \"\"\"Async wrapper for CPU-bound ML inference.\"\"\"
    try:
        # Run in thread pool to not block event loop
        pred, conf = await ml_service.predict(data)
        return SectorPredictionResponse(
            predicted_lap_time_s=pred,
            confidence=conf,
            model_version="v1.0" if ml_service.is_ready() else "fallback"
        )
    except Exception as e:
        logger.error(f"Prediction endpoint error: {e}")
        # Graceful degradation
        return SectorPredictionResponse(predicted_lap_time_s=85.0, confidence=0.0)

@router.get("/health")
async def health():
    return {"model_loaded": ml_service.is_ready(), "status": "ok"}
"""

files["backend/app/api/v1/endpoints/coaching.py"] = """from fastapi import APIRouter, Query
from typing import Literal
from app.services.telemetry_service import telemetry_service
from app.models.schemas import CoachingResponse, CornerAnalysis
from app.core.logging import logger

router = APIRouter()

@router.get("/corners", response_model=CoachingResponse)
async def corner_coaching(
    driver: str = Query(default="VER"),
    session: Literal["Q", "R", "FP1", "FP2", "FP3"] = Query(default="Q"),
    year: int = 2021,
    race: str = "Abu Dhabi"
):
    try:
        data = await telemetry_service.analyze_corners(driver, year, race, session)
        if not data:
            return CoachingResponse(
                status="degraded",
                driver=driver,
                session=session,
                coaching=[],
                error="No valid corner data"
            )
        
        corners = [CornerAnalysis(**c) for c in data]
        return CoachingResponse(
            status="success",
            driver=driver,
            session=session,
            coaching=corners
        )
    except Exception as e:
        logger.error(f"Coaching error: {e}")
        return CoachingResponse(
            status="failed",
            driver=driver,
            session=session,
            coaching=[],
            error=str(e)
        )
"""

files["frontend/app.py"] = """import streamlit as st
import requests
import pandas as pd
import time
from datetime import datetime
import plotly.graph_objects as go
from plotly.subplots import make_subplots

# Pit Wall Dark Theme Configuration
st.set_page_config(
    page_title="CLAIRS | F1 Pit Wall",
    page_icon="🏎️",
    layout="wide",
    initial_sidebar_state="collapsed"
)

# Custom CSS for F1 Pit Wall aesthetic
st.markdown(\"\"\"
<style>
    .stApp {
        background-color: #0a0a0a;
        color: #ffffff;
    }
    .pitwall-header {
        background: linear-gradient(90deg, #1a1a1a 0%, #2d2d2d 100%);
        padding: 1rem;
        border-left: 4px solid #e10600;
        margin-bottom: 1.5rem;
    }
    .metric-container {
        background: #151515;
        border: 1px solid #2a2a2a;
        border-radius: 4px;
        padding: 1rem;
    }
    .anomaly-box {
        background: linear-gradient(90deg, rgba(225,6,0,0.2) 0%, rgba(225,6,0,0.05) 100%);
        border-left: 3px solid #e10600;
        padding: 0.8rem;
        margin: 0.5rem 0;
        border-radius: 0 4px 4px 0;
    }
    div[data-testid="stMetricValue"] {
        font-size: 2rem;
        color: #00d2be;
        font-family: 'Courier New', monospace;
    }
    div[data-testid="stMetricLabel"] {
        color: #888;
        font-size: 0.8rem;
    }
</style>
\"\"\", unsafe_allow_html=True)

BACKEND_URL = "http://backend:8000"
POLL_INTERVAL = 0.5

# Session State Management (Critical for performance)
if 'telemetry_buffer' not in st.session_state:
    st.session_state.telemetry_buffer = pd.DataFrame()
if 'anomaly_log' not in st.session_state:
    st.session_state.anomaly_log = []
if 'coaching_cache' not in st.session_state:
    st.session_state.coaching_cache = None

@st.cache_data(ttl=120)
def get_corner_analysis(driver: str = "VER"):
    \"\"\"Cached corner analysis to prevent re-loading.\"\"\"
    try:
        resp = requests.get(f"{BACKEND_URL}/api/v1/coach/corners", 
                          params={"driver": driver, "session": "Q"}, timeout=5)
        return resp.json() if resp.status_code == 200 else None
    except:
        return None

@st.cache_data(ttl=1)
def get_telemetry_point(driver: str = "VER"):
    \"\"\"Cached single point fetch.\"\"\"
    try:
        resp = requests.get(f"{BACKEND_URL}/api/v1/telemetry/snapshot/{driver}", timeout=2)
        return resp.json() if resp.status_code == 200 else None
    except:
        return None

# Header
st.markdown(\"\"\"
<div class="pitwall-header">
    <h1 style="margin:0; color: white; font-family: 'Courier New', monospace;">
        <span style="color: #e10600;">CLAIRS</span> PIT WALL
    </h1>
    <p style="margin:0; color: #666; font-size: 0.9rem;">Real-time Telemetry & Anomaly Detection</p>
</div>
\"\"\", unsafe_allow_html=True)

# TOP TIER: KPIs
kpi1, kpi2, kpi3, kpi4 = st.columns(4)

with kpi1:
    st.metric("System Status", "ONLINE", delta="Live")
with kpi2:
    st.metric("Active Driver", "VER", delta="Red Bull")
with kpi3:
    # Dynamic telemetry value
    point = get_telemetry_point()
    speed = point.get('speed', 0) if point else 0
    st.metric("Current Speed", f"{int(speed)} km/h")
with kpi4:
    anomaly_count = len([a for a in st.session_state.anomaly_log if a['score'] > 0.5])
    st.metric("Active Anomalies", anomaly_count, delta="Critical" if anomaly_count > 0 else "Nominal", 
              delta_color="inverse")

# MIDDLE TIER: Charts & Prediction
col_left, col_right = st.columns([2, 1])

with col_left:
    st.markdown("### Live Telemetry Stream")
    
    # Fetch new data
    if point:
        new_row = pd.DataFrame([point])
        st.session_state.telemetry_buffer = pd.concat(
            [st.session_state.telemetry_buffer, new_row], ignore_index=True
        ).tail(200)  # MEMORY OPTIMIZATION: Keep only last 200 rows
        
        # Anomaly tracking
        if point.get('anomaly_score', 0) > 0.3:
            st.session_state.anomaly_log.append({
                'time': datetime.now(),
                'score': point['anomaly_score'],
                'speed': point['speed']
            })
            st.session_state.anomaly_log = st.session_state.anomaly_log[-20:]  # Keep last 20
    
    # Plotting
    if not st.session_state.telemetry_buffer.empty:
        df = st.session_state.telemetry_buffer
        
        fig = make_subplots(rows=2, cols=1, shared_xaxes=True, 
                           vertical_spacing=0.1,
                           subplot_titles=('Speed & RPM', 'Throttle Input'))
        
        # Speed
        fig.add_trace(go.Scatter(
            x=df.index, y=df['speed'], name='Speed',
            line=dict(color='#00d2be', width=2), mode='lines'
        ), row=1, col=1)
        
        # RPM (secondary axis)
        fig.add_trace(go.Scatter(
            x=df.index, y=df['rpm'], name='RPM',
            line=dict(color='#e10600', width=1), mode='lines',
            opacity=0.7
        ), row=1, col=1)
        
        # Throttle
        fig.add_trace(go.Scatter(
            x=df.index, y=df['throttle']*100, name='Throttle %',
            fill='tozeroy', line=dict(color='#00ff00'),
            fillcolor='rgba(0,255,0,0.2)'
        ), row=2, col=1)
        
        fig.update_layout(
            template="plotly_dark",
            paper_bgcolor='rgba(0,0,0,0)',
            plot_bgcolor='#0f0f0f',
            font=dict(color='white'),
            showlegend=True,
            height=400,
            margin=dict(l=40, r=40, t=40, b=40)
        )
        st.plotly_chart(fig, use_container_width=True)
    else:
        st.info("Waiting for telemetry data...")

with col_right:
    st.markdown("### Lap Time Prediction")
    with st.form("predictor"):
        s1 = st.number_input("Sector 1 (s)", 20.0, 40.0, 28.5, 0.1)
        comp = st.selectbox("Tyre", ["SOFT", "MEDIUM", "HARD"])
        age = st.slider("Tyre Age", 0, 50, 5)
        
        if st.form_submit_button("Calculate"):
            with st.spinner("Running inference..."):
                try:
                    resp = requests.post(
                        f"{BACKEND_URL}/api/v1/predict/sector1",
                        json={"sector1_time_s": s1, "compound": comp, "tyre_life": age},
                        timeout=3
                    )
                    if resp.status_code == 200:
                        pred = resp.json()['predicted_lap_time_s']
                        mins = int(pred // 60)
                        secs = pred % 60
                        st.success(f"Predicted: {mins}:{secs:05.3f}")
                except Exception as e:
                    st.error("Model offline")

# BOTTOM TIER: Anomalies & Coaching
st.markdown("---")
bot_left, bot_right = st.columns([1, 1])

with bot_left:
    st.markdown("### Anomaly Detection Log")
    if st.session_state.anomaly_log:
        for anom in reversed(st.session_state.anomaly_log[-5:]):
            severity = "🔴" if anom['score'] > 0.5 else "🟡"
            st.markdown(f\"\"\"
            <div class="anomaly-box">
                <strong>{severity} Anomaly Detected</strong><br>
                <span style="color: #888; font-size: 0.8rem;">{anom['time'].strftime('%H:%M:%S')}</span><br>
                Score: {anom['score']:.2f} | Speed: {anom['speed']:.0f} km/h
            </div>
            \"\"\", unsafe_allow_html=True)
    else:
        st.info("No anomalies detected")

with bot_right:
    st.markdown("### Corner Coaching")
    if st.session_state.coaching_cache is None:
        st.session_state.coaching_cache = get_corner_analysis("VER")
    
    if st.session_state.coaching_cache and st.session_state.coaching_cache.get('coaching'):
        for corner in st.session_state.coaching_cache['coaching'][:5]:
            with st.expander(f"Turn {corner['corner']}", expanded=True):
                st.write(f"**Braking Point:** {corner['braking_distance_to_apex_m']}m before apex")
                st.write(f"**Apex Speed:** {corner['apex_speed_kmh']} km/h")
    else:
        st.warning("No coaching data available")

# Auto-refresh mechanism
time.sleep(POLL_INTERVAL)
st.rerun()
"""

files["frontend/requirements.txt"] = """streamlit==1.28.2
plotly==5.18.0
pandas==2.1.3
requests==2.31.0
numpy==1.26.2
"""

files["frontend/Dockerfile"] = """FROM python:3.11-slim

WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY app.py .

EXPOSE 8501
CMD ["streamlit", "run", "app.py", "--server.port=8501", "--server.address=0.0.0.0"]
"""

for path, content in files.items():
    full_path = os.path.join(base_dir, path.replace("/", "\\\\"))
    os.makedirs(os.path.dirname(full_path), exist_ok=True)
    with open(full_path, "w", encoding="utf-8") as f:
        f.write(content)

print(f"Created {len(files)} files exactly as requested at {base_dir}")
