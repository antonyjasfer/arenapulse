import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import gsap from 'gsap';

interface LoadingScreenProps {
  onComplete: () => void;
}

export function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(true);
  const ballRef = useRef<HTMLDivElement>(null);
  const orbitRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    // Skip if visited within 24 hours
    const lastVisit = localStorage.getItem('lastArenaVisit');
    if (lastVisit) {
      const now = new Date().getTime();
      const twentyFourHours = 24 * 60 * 60 * 1000;
      if (now - parseInt(lastVisit) < twentyFourHours) {
        onComplete();
        return;
      }
    }

    // GSAP animations for the basketball and orbit
    if (!shouldReduceMotion) {
      if (ballRef.current) {
        gsap.to(ballRef.current, {
          y: -25,
          repeat: -1,
          yoyo: true,
          ease: "power1.inOut",
          duration: 0.8
        });
      }

      if (orbitRef.current) {
        gsap.to(orbitRef.current, {
          rotateX: 65,
          rotateZ: 360,
          repeat: -1,
          duration: 4,
          ease: "none"
        });
      }
    }

    // Progress bar simulation (0-100% over 2.5s)
    const startTime = Date.now();
    const duration = 2500;

    const updateProgress = () => {
      const elapsed = Date.now() - startTime;
      const nextProgress = Math.min(100, (elapsed / duration) * 100);
      
      setProgress(nextProgress);

      if (nextProgress < 100) {
        requestAnimationFrame(updateProgress);
      } else {
        // Hold at 100% briefly before exit
        setTimeout(() => {
          setIsVisible(false);
          localStorage.setItem('lastArenaVisit', Date.now().toString());
          // Wait for exit animations to finish
          setTimeout(onComplete, 1000);
        }, 400);
      }
    };

    requestAnimationFrame(updateProgress);
  }, [onComplete, shouldReduceMotion]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          id="loading-screen"
          className="fixed inset-0 z-50 flex items-center justify-center bg-midnight overflow-hidden"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          {/* Split Exit Panels */}
          <motion.div 
            className="absolute top-0 left-0 w-full h-1/2 bg-midnight z-10 border-b border-white/5"
            exit={{ y: "-100%" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          />
          <motion.div 
            className="absolute bottom-0 left-0 w-full h-1/2 bg-midnight z-10 border-t border-white/5"
            exit={{ y: "100%" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          />

          {/* Loader Content */}
          <div className="relative z-20 flex flex-col items-center">
            {/* 3D Orbit & Basketball */}
            <div className="relative w-40 h-40 mb-12 flex items-center justify-center">
              <div 
                ref={orbitRef} 
                className="absolute w-full h-full border border-electric/30 rounded-full" 
                style={{ transformStyle: 'preserve-3d' }}
              />
              <div 
                ref={ballRef}
                className="w-16 h-16 bg-gradient-to-br from-orange to-[#cc5500] rounded-full shadow-[0_0_40px_rgba(255,107,0,0.4)] flex items-center justify-center relative overflow-hidden"
              >
                {/* Basketball Lines */}
                <div className="absolute w-full h-[1px] bg-black/20 top-1/2 -translate-y-1/2" />
                <div className="absolute h-full w-[1px] bg-black/20 left-1/2 -translate-x-1/2" />
                <div className="absolute inset-2 border border-black/10 rounded-full" />
              </div>

              {/* Particle Burst (Framer Motion) */}
              {!shouldReduceMotion && progress > 90 && (
                <div className="absolute inset-0 flex items-center justify-center">
                  {[...Array(16)].map((_, i) => (
                    <motion.div
                      key={i}
                      className="absolute w-1 h-1 bg-electric rounded-full"
                      initial={{ scale: 0, x: 0, y: 0 }}
                      animate={{ 
                        scale: [0, 1, 0],
                        x: (Math.cos((i * 360) / 16) * 120),
                        y: (Math.sin((i * 360) / 16) * 120)
                      }}
                      transition={{ duration: 0.8, repeat: Infinity, ease: "easeOut" }}
                    />
                  ))}
                </div>
              )}
            </div>

            {/* Brand Identity */}
            <div className="text-center mb-8">
              <h2 className="font-heading text-6xl md:text-7xl italic text-stadium-white tracking-tighter relative inline-block">
                ARENAPULSE
                <motion.div 
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-electric/40 to-transparent skew-x-12"
                  animate={{ x: ["-150%", "150%"] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                />
              </h2>
              <p className="font-mono text-[10px] text-white/30 uppercase tracking-[0.5em] mt-2">Engineered Performance</p>
            </div>

            {/* Progress Container */}
            <div className="w-64">
              <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden relative mb-3">
                <motion.div 
                  className="absolute top-0 left-0 h-full bg-electric shadow-[0_0_15px_rgba(0,240,255,0.6)]"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <div className="flex justify-between items-center font-mono text-[9px] text-white/40 uppercase tracking-widest">
                <span>Initializing System</span>
                <span>{Math.round(progress)}%</span>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
