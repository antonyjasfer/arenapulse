import React from 'react';
import { motion } from 'motion/react';

interface StatsRadarProps {
  stats: {
    pace: number;
    shooting: number;
    passing: number;
    defense: number;
    physical: number;
    dribbling: number;
  };
}

export function StatsRadar({ stats }: StatsRadarProps) {
  const size = 300;
  const center = size / 2;
  const radius = center * 0.8;
  const categories = Object.keys(stats) as Array<keyof typeof stats>;
  const numCategories = categories.length;

  const getPoint = (value: number, index: number, total: number) => {
    const angle = (Math.PI * 2 * index) / total - Math.PI / 2;
    const x = center + radius * (value / 100) * Math.cos(angle);
    const y = center + radius * (value / 100) * Math.sin(angle);
    return `${x},${y}`;
  };

  const points = categories.map((cat, i) => getPoint(stats[cat], i, numCategories)).join(' ');

  // Grid levels (20, 40, 60, 80, 100)
  const grids = [20, 40, 60, 80, 100].map((level) => (
    <polygon
      key={level}
      points={categories.map((_, i) => getPoint(level, i, numCategories)).join(' ')}
      fill="none"
      stroke="rgba(255,255,255,0.05)"
      strokeWidth="1"
    />
  ));

  return (
    <div className="relative flex items-center justify-center">
      <svg width={size} height={size} className="overflow-visible">
        {/* Background Grids */}
        {grids}
        
        {/* Category Axes */}
        {categories.map((_, i) => {
          const angle = (Math.PI * 2 * i) / numCategories - Math.PI / 2;
          return (
            <line
              key={i}
              x1={center}
              y1={center}
              x2={center + radius * Math.cos(angle)}
              y2={center + radius * Math.sin(angle)}
              stroke="rgba(255,255,255,0.1)"
              strokeWidth="1"
            />
          );
        })}

        {/* Data Polygon */}
        <motion.polygon
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          points={points}
          fill="rgba(0, 240, 255, 0.2)"
          stroke="rgba(0, 240, 255, 0.8)"
          strokeWidth="2"
        />

        {/* Category Labels */}
        {categories.map((cat, i) => {
          const angle = (Math.PI * 2 * i) / numCategories - Math.PI / 2;
          const x = center + (radius + 25) * Math.cos(angle);
          const y = center + (radius + 20) * Math.sin(angle);
          return (
            <text
              key={cat}
              x={x}
              y={y}
              textAnchor="middle"
              fill="rgba(255,255,255,0.4)"
              className="text-[9px] font-mono uppercase tracking-widest"
            >
              {cat}
            </text>
          );
        })}
      </svg>
      
      {/* Center Rating */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
         <span className="block text-4xl font-heading italic text-electric leading-none">
           {Math.round(Object.values(stats).reduce((a, b) => a + b, 0) / categories.length)}
         </span>
         <span className="text-[8px] font-mono text-white/20 uppercase tracking-widest">OVR</span>
      </div>
    </div>
  );
}
