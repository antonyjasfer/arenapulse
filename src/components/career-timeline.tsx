import React from 'react';
import { motion } from 'motion/react';
import { Trophy, ArrowRight, Star, Milestone } from 'lucide-react';
import { cn } from '../lib/utils/design';

interface TimelineItem {
  year: string;
  event: string;
  description: string;
  type: 'transfer' | 'achievement' | 'milestone';
}

interface CareerTimelineProps {
  items: TimelineItem[];
}

export function CareerTimeline({ items }: CareerTimelineProps) {
  return (
    <div className="relative pl-8 border-l border-white/10 space-y-12 py-4">
      {items.map((item, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ delay: index * 0.1 }}
          viewport={{ once: true }}
          className="relative"
        >
          {/* Dot */}
          <div className={cn(
            "absolute -left-[41px] top-0 w-4 h-4 rounded-full border-4 border-midnight",
            item.type === 'achievement' ? 'bg-orange' : 
            item.type === 'transfer' ? 'bg-electric' : 'bg-white'
          )} />

          <div className="flex flex-col md:flex-row md:items-center gap-4 mb-2">
             <span className="font-heading italic text-2xl text-white/40">{item.year}</span>
             <div className={cn(
               "px-4 py-1 rounded-full text-[9px] font-bold uppercase tracking-widest inline-flex items-center gap-2",
               item.type === 'achievement' ? 'bg-orange/20 text-orange' : 
               item.type === 'transfer' ? 'bg-electric/20 text-electric' : 'bg-white/10 text-white'
             )}>
               {item.type === 'achievement' ? <Trophy className="w-3 h-3" /> : 
                item.type === 'transfer' ? <ArrowRight className="w-3 h-3" /> : <Milestone className="w-3 h-3" />}
               {item.type}
             </div>
          </div>

          <h4 className="font-heading italic text-3xl uppercase tracking-tighter mb-2">{item.event}</h4>
          <p className="text-white/40 text-sm max-w-xl leading-relaxed">{item.description}</p>
        </motion.div>
      ))}
    </div>
  );
}
