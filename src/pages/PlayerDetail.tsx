import React from 'react';
import { motion } from 'motion/react';
import { useQuery } from '@tanstack/react-query';
import { api } from '../lib/api';
import { cn } from '../lib/utils/design';
import { Activity, Trophy, Calendar, MapPin, TrendingUp, Shield, Zap, Target } from 'lucide-react';
import { StatsRadar } from '../components/stats-radar';
import { CareerTimeline } from '../components/career-timeline';
import { SEO } from '../components/seo';

export default function PlayerDetail() {
  const slug = window.location.pathname.split('/').pop() || '';
  
  const { data: player, isLoading } = useQuery({
    queryKey: ['player', slug],
    queryFn: () => api.players.get(slug),
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-midnight flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-electric border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!player) return null;

  const stats = player.attributes;

  const playerSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": player.name,
    "jobTitle": player.position,
    "memberOf": {
      "@type": "SportsTeam",
      "name": player.team
    },
    "image": player.photo
  };

  return (
    <div className="min-h-screen bg-midnight text-stadium-white">
      <SEO 
        title={`${player.name} | ArenaPulse Athlete`}
        description={`Elite performance stats, career timeline, and tactical radar for ${player.name}. Position: ${player.position}.`}
        schema={playerSchema}
      />
      
      {/* Player Header */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-electric/5 to-transparent pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
           <div className="flex flex-col md:flex-row items-center gap-12">
              <motion.div 
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                className="w-64 h-64 md:w-80 md:h-80 rounded-[3rem] overflow-hidden relative group"
              >
                 <div className="absolute inset-0 bg-gradient-to-t from-midnight to-transparent z-10" />
                 <div className="absolute inset-0 flex items-center justify-center text-9xl bg-white/5">
                    {player.photo || '👤'}
                 </div>
                 <div className="absolute bottom-8 left-8 z-20">
                    <span className="bg-electric text-midnight px-4 py-1 rounded-full font-mono text-[10px] font-bold uppercase tracking-widest">
                       {player.position}
                    </span>
                 </div>
              </motion.div>

              <div className="flex-1 text-center md:text-left">
                 <motion.div 
                   initial={{ opacity: 0, y: 20 }}
                   animate={{ opacity: 1, y: 0 }}
                   className="flex items-center gap-4 justify-center md:justify-start mb-6"
                 >
                    <span className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-sm">
                       {player.teamLogo || '⚽'}
                    </span>
                    <span className="font-mono text-xs text-white/40 uppercase tracking-widest">{player.team}</span>
                 </motion.div>
                 <motion.h1 
                   initial={{ opacity: 0, y: 20 }}
                   animate={{ opacity: 1, y: 0 }}
                   transition={{ delay: 0.1 }}
                   className="font-heading italic text-7xl md:text-9xl uppercase tracking-tighter leading-none mb-8"
                 >
                   {player.name}
                 </motion.h1>
                 <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <QuickStat label="Pace" value={stats.pace || 80} icon={<Zap className="w-3 h-3" />} />
                    <QuickStat label="Shoot" value={stats.shooting || 80} icon={<Target className="w-3 h-3" />} />
                    <QuickStat label="Pass" value={stats.passing || 80} icon={<Activity className="w-3 h-3" />} />
                    <QuickStat label="Def" value={stats.defense || 80} icon={<Shield className="w-3 h-3" />} />
                 </div>
              </div>
           </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 pb-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
           {/* Tactical Analysis */}
           <div className="lg:col-span-4 glass p-10 rounded-[3rem] border border-white/5 h-fit">
              <h3 className="font-heading italic text-3xl mb-10 uppercase tracking-tighter">ANALYTICS RADAR</h3>
              <StatsRadar stats={stats} />
           </div>

           {/* Career History */}
           <div className="lg:col-span-8 space-y-8">
              <div className="glass p-10 rounded-[3rem] border border-white/5">
                 <h3 className="font-heading italic text-3xl mb-10 uppercase tracking-tighter">CAREER LOG</h3>
                 <CareerTimeline items={player.timeline} />
              </div>

              <div className="glass p-10 rounded-[3rem] border border-white/5">
                 <h3 className="font-heading italic text-3xl mb-10 uppercase tracking-tighter">PERFORMANCE TRENDS</h3>
                 <div className="h-64 flex items-center justify-center text-white/10 border-2 border-dashed border-white/5 rounded-2xl">
                    <TrendingUp className="w-12 h-12" />
                    <span className="ml-4 font-mono text-xs uppercase tracking-widest">Live Data Stream Pending</span>
                 </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}

function QuickStat({ label, value, icon }: { label: string, value: number, icon: React.ReactNode }) {
  return (
    <div className="bg-white/5 p-4 rounded-2xl border border-white/5 hover:border-electric/30 transition-all">
       <div className="flex items-center gap-2 mb-2 text-white/20">
          {icon}
          <span className="text-[9px] font-mono uppercase tracking-widest">{label}</span>
       </div>
       <span className="font-heading italic text-3xl text-electric">{value}</span>
    </div>
  );
}
