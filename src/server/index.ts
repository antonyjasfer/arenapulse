import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import { PrismaClient } from '@prisma/client';
import { z } from 'zod';
import jwt from 'jsonwebtoken';
import xss from 'xss-filters';

const prisma = new PrismaClient();
const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: { origin: "*", methods: ["GET", "POST"] }
});

const PORT = process.env.PORT || 3001;
const JWT_SECRET = process.env.JWT_SECRET || 'tactical_secret_key';

// Standard Response Helper
const sendResponse = (res: any, status: number, success: boolean, data: any, message?: string) => {
  return res.status(status).json({ success, data, message });
};

// --- Security Middleware ---

// Helmet for CSP and secure headers
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: ["'self'", "'unsafe-inline'", "https://vercel.live"],
      styleSrc: ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
      imgSrc: ["'self'", "data:", "https://i.pravatar.cc"],
      connectSrc: ["'self'", "ws://localhost:3001", "http://localhost:3001"],
      fontSrc: ["'self'", "https://fonts.gstatic.com"],
      objectSrc: ["'none'"],
      upgradeInsecureRequests: [],
    },
  },
}));

// Rate Limiting Verification: 100 reqs per 15 mins
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: { success: false, message: 'Tactical threshold exceeded. Rate limit active.' }
});
app.use(limiter);

app.use(cors());
app.use(express.json());

// XSS Sanitization Middleware
const sanitizeInput = (req: any, res: any, next: any) => {
  if (req.body) {
    for (const key in req.body) {
      if (typeof req.body[key] === 'string') {
        req.body[key] = xss.inHTMLData(req.body[key]);
      }
    }
  }
  next();
};
app.use(sanitizeInput);

// Auth Middleware
const authenticate = (req: any, res: any, next: any) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return sendResponse(res, 401, false, null, 'Unauthorised access');
  
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch {
    return sendResponse(res, 403, false, null, 'Invalid intelligence token');
  }
};

// --- User API Routes (SQL Injection Protected by Prisma Parameterization) ---

app.get('/api/user/favorites', authenticate, async (req: any, res: any) => {
  const favorites = await prisma.favorite.findMany({
    where: { userId: req.user.id },
    include: { team: true, player: true }
  });
  sendResponse(res, 200, true, favorites);
});

app.post('/api/user/favorites', authenticate, async (req: any, res: any) => {
  const { teamId, playerId } = req.body;
  try {
    const favorite = await prisma.favorite.create({
      data: {
        userId: req.user.id,
        teamId: teamId || null,
        playerId: playerId || null,
      }
    });
    sendResponse(res, 201, true, favorite);
  } catch (error: any) {
    sendResponse(res, 400, false, null, 'Already in favorites');
  }
});

app.delete('/api/user/favorites/:id', authenticate, async (req: any, res: any) => {
  try {
    const id = parseInt(req.params.id);
    const favorite = await prisma.favorite.findUnique({ where: { id } });
    
    if (!favorite || favorite.userId !== req.user.id) {
      return sendResponse(res, 403, false, null, 'Forbidden action');
    }

    await prisma.favorite.delete({ where: { id } });
    sendResponse(res, 200, true, null, 'Intelligence removed');
  } catch (error: any) {
    sendResponse(res, 500, false, null, error.message);
  }
});

// --- Public Routes ---
app.get('/api/matches', async (req, res) => {
  const matches = await prisma.match.findMany({ include: { homeTeam: true, awayTeam: true } });
  sendResponse(res, 200, true, matches);
});

app.get('/api/live-scores', async (req, res) => {
  const liveMatches = await prisma.match.findMany({
    where: { status: 'LIVE' },
    include: { homeTeam: true, awayTeam: true }
  });
  sendResponse(res, 200, true, liveMatches);
});

// Simulation & Socket logic...
io.on('connection', (socket) => {
  console.log('Operative linked:', socket.id);
});

if (process.env.NODE_ENV !== 'test') {
  httpServer.listen(PORT, () => {
    console.log(`ArenaPulse Secure Tactical API at http://localhost:${PORT}`);
  });
}

export default app;
