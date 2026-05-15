import React from 'react';
import { motion } from 'motion/react';
import { Trophy, Clock, MapPin, Activity } from 'lucide-react';
import { cn } from '../lib/utils/design';
import { Match } from '../lib/data/mock-matches';

interface MatchCardProps {
  key?: React.Key;
  match: Match;
  onClick: (match: Match) => void;
}

export function MatchCard({ match, onClick }: MatchCardProps) {
  const isLive = match.status === 'LIVE';

  return (
    <motion.div
      whileHover={{ y: -8 }}
      onClick={() => onClick(match)}
      className="glass p-8 rounded-[2.5rem] border border-white/5 relative overflow-hidden group cursor-pointer transition-all hover:shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
    >
      {/* Header */}
      <div className="flex justify-between items-center mb-10">
        <div className="flex items-center gap-2">
           <Trophy className="w-4 h-4 text-electric" />
           <span className="text-[10px] font-mono text-white/40 uppercase tracking-widest">{match.league}</span>
        </div>
        
        <div className={cn(
          "flex items-center gap-2 px-3 py-1 rounded-full",
          isLive ? "bg-electric/10 text-electric animate-pulse" : 
          match.status === 'FINISHED' ? "bg-white/5 text-white/40" : "bg-orange/10 text-orange"
        )}>
           {isLive && <div className="w-1.5 h-1.5 bg-electric rounded-full" />}
           <span className="text-[10px] font-bold uppercase tracking-tighter">
             {isLive ? match.time : match.status}
           </span>
        </div>
      </div>

      {/* Teams & Score */}
      <div className="flex justify-between items-center gap-4 relative z-10">
        <TeamDisplay name={match.homeTeam.name} logo={match.homeTeam.logo} />
        
        <div className="flex flex-col items-center">
          {match.status === 'UPCOMING' ? (
            <div className="font-heading italic text-3xl text-white/20">VS</div>
          ) : (
            <div className="font-mono text-5xl font-black italic text-electric">
              {match.homeTeam.score} - {match.awayTeam.score}
            </div>
          )}
          {isLive && <span className="text-[9px] font-mono text-electric/40 uppercase tracking-widest mt-2">Live Now</span>}
        </div>

        <TeamDisplay name={match.awayTeam.name} logo={match.awayTeam.logo} align="right" />
      </div>

      {/* Footer Info */}
      <div className="mt-10 pt-6 border-t border-white/5 flex justify-between items-center">
         <div className="flex items-center gap-2 text-white/20 text-[9px] font-mono uppercase">
           <MapPin className="w-3 h-3" /> {match.venue}
         </div>
         <div className="flex items-center gap-2 text-white/20 text-[9px] font-mono uppercase">
           <Clock className="w-3 h-3" /> {match.date}
         </div>
      </div>

      {/* Hover Reveal Action */}
      <div className="absolute inset-x-0 bottom-0 py-2 bg-electric translate-y-full group-hover:translate-y-0 transition-transform flex justify-center">
        <span className="text-[9px] font-mono text-midnight font-bold uppercase tracking-[0.2em]">Open Match Center</span>
      </div>
    </motion.div>
  );
}

function TeamDisplay({ name, logo, align = 'left' }: { name: string; logo: string; align?: 'left' | 'right' }) {
  return (
    <div className={cn("flex flex-col items-center flex-1", align === 'right' ? 'order-last' : '')}>
      <div className="text-4xl mb-3 group-hover:scale-110 transition-transform duration-500">{logo}</div>
      <span className="font-heading italic text-xl uppercase tracking-tighter text-center">{name}</span>
    </div>
  );
}
