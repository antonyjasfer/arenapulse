import React from 'react';
import { motion } from 'motion/react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '../lib/api';
import { useAuth } from '../context/AuthContext';
import { SEO } from '../components/seo';
import { cn } from '../lib/utils/design';
import { Trophy, Users, Calendar, MapPin, ChevronRight, Activity, TrendingUp, Info, Heart } from 'lucide-react';

export default function TeamDetail() {
  const slug = window.location.pathname.split('/').pop() || '';
  const queryClient = useQueryClient();
  const { user } = useAuth();
  
  const { data: team, isLoading } = useQuery({
    queryKey: ['team', slug],
    queryFn: () => api.teams.get(slug),
  });

  const { data: favorites = [] } = useQuery({
    queryKey: ['favorites'],
    queryFn: () => api.user.getFavorites(),
    enabled: !!user
  });

  const isFavorite = favorites.find((f: any) => f.teamId === team?.id);

  const toggleFavorite = useMutation({
    mutationFn: () => isFavorite ? api.user.removeFavorite(isFavorite.id) : api.user.addFavorite({ teamId: team?.id }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['favorites'] })
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-midnight flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-electric border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!team) return null;

  const teamSchema = {
    "@context": "https://schema.org",
    "@type": "SportsTeam",
    "name": team.name,
    "sport": team.sport,
    "address": {
      "@type": "PostalAddress",
      "addressCountry": team.country
    }
  };

  return (
    <div className="min-h-screen bg-midnight text-stadium-white">
      <SEO 
        title={`${team.name} | ArenaPulse Tactical`}
        description={`Comprehensive tactical breakdown and performance data for ${team.name}. Current league: Champions League.`}
        schema={teamSchema}
      />
      
      {/* Hero Banner */}
      <section className="relative h-[60vh] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-midnight z-10" />
        <div className="absolute inset-0 bg-electric/10 mix-blend-overlay" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center z-20 text-center w-full px-6">
           <motion.div 
             initial={{ scale: 0.8, opacity: 0 }}
             animate={{ scale: 1, opacity: 1 }}
             className="w-32 h-32 md:w-48 md:h-48 rounded-full glass border-4 border-white/10 flex items-center justify-center mb-8 shadow-[0_0_50px_rgba(0,240,255,0.2)]"
           >
              <span className="text-6xl md:text-8xl">{team.logo}</span>
           </motion.div>
           <motion.h1 
             initial={{ y: 20, opacity: 0 }}
             animate={{ y: 0, opacity: 1 }}
             className="font-heading italic text-7xl md:text-9xl uppercase tracking-tighter leading-none mb-4"
           >
             {team.name}
           </motion.h1>
           
           <div className="flex items-center gap-6 mb-8">
              <div className="flex items-center gap-6 font-mono text-[10px] uppercase tracking-widest text-white/60">
                 <span className="flex items-center gap-2"><MapPin className="w-3 h-3 text-electric" /> {team.country}</span>
                 <span className="w-1 h-1 bg-white/20 rounded-full" />
                 <span className="flex items-center gap-2"><Trophy className="w-3 h-3 text-orange" /> {team.sport}</span>
              </div>
              {user && (
                 <button 
                   onClick={() => toggleFavorite.mutate()}
                   className={cn(
                     "w-10 h-10 rounded-full border flex items-center justify-center transition-all",
                     isFavorite ? "bg-orange/10 border-orange/50 text-orange" : "bg-white/5 border-white/10 text-white/20 hover:text-white"
                   )}
                 >
                    <Heart className={cn("w-5 h-5", isFavorite && "fill-current")} />
                 </button>
              )}
           </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 -mt-20 relative z-30 pb-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
           {/* Main Content */}
           <div className="lg:col-span-8 space-y-8">
              <div className="glass p-10 rounded-[3rem] border border-white/5">
                 <div className="flex items-center justify-between mb-10">
                    <h3 className="font-heading italic text-3xl uppercase tracking-tighter">TACTICAL ROSTER</h3>
                    <div className="flex items-center gap-2 bg-white/5 px-4 py-1.5 rounded-full border border-white/10">
                       <Users className="w-3 h-3 text-electric" />
                       <span className="text-[9px] font-mono uppercase tracking-widest">Active Squad</span>
                    </div>
                 </div>
                 
                 <div className="space-y-4">
                    {team.roster?.map((player: any) => (
                       <a 
                         key={player.id}
                         href={`/player/${player.slug}`}
                         className="flex items-center justify-between p-6 bg-white/5 rounded-2xl border border-white/5 hover:border-electric/30 transition-all group"
                       >
                          <div className="flex items-center gap-6">
                             <div className="w-12 h-12 rounded-xl bg-midnight flex items-center justify-center border border-white/10 group-hover:border-electric/50 transition-colors">
                                <span className="text-xl">👤</span>
                             </div>
                             <div>
                                <span className="block font-heading italic text-xl uppercase group-hover:text-electric transition-colors">{player.name}</span>
                                <span className="block text-[9px] font-mono text-white/20 uppercase tracking-widest">{player.position}</span>
                             </div>
                          </div>
                          <ChevronRight className="w-5 h-5 text-white/10 group-hover:text-electric group-hover:translate-x-1 transition-all" />
                       </a>
                    ))}
                 </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                 <div className="glass p-8 rounded-[2.5rem] border border-white/5">
                    <h4 className="font-heading italic text-2xl mb-6 uppercase">RECENT FORM</h4>
                    <div className="flex gap-2">
                       {['W', 'W', 'D', 'L', 'W'].map((res, i) => (
                          <div key={i} className={cn(
                            "w-10 h-10 rounded-lg flex items-center justify-center font-mono text-xs font-bold",
                            res === 'W' ? "bg-electric/20 text-electric border border-electric/30" :
                            res === 'L' ? "bg-orange/20 text-orange border border-orange/30" :
                            "bg-white/10 text-white/40 border border-white/20"
                          )}>
                             {res}
                          </div>
                       ))}
                    </div>
                 </div>
                 <div className="glass p-8 rounded-[2.5rem] border border-white/5">
                    <h4 className="font-heading italic text-2xl mb-6 uppercase">MATCH DOMINANCE</h4>
                    <div className="space-y-4">
                       <StatBar label="Possession" value={58} color="bg-electric" />
                       <StatBar label="Win Rate" value={72} color="bg-orange" />
                    </div>
                 </div>
              </div>
           </div>

           {/* Sidebar */}
           <div className="lg:col-span-4 space-y-8">
              <div className="glass p-10 rounded-[3rem] border border-white/5">
                 <h3 className="font-heading italic text-2xl mb-8 uppercase">TEAM INTEL</h3>
                 <div className="space-y-6">
                    <IntelItem label="Founded" value="1904" />
                    <IntelItem label="Stadium" value="Arena Stadium" />
                    <IntelItem label="Manager" value="Tactical Lead" />
                    <IntelItem label="League" value="Premier Tier" />
                 </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}

function StatBar({ label, value, color }: { label: string, value: number, color: string }) {
  return (
    <div className="space-y-2">
       <div className="flex justify-between text-[9px] font-mono uppercase tracking-widest text-white/40">
          <span>{label}</span>
          <span>{value}%</span>
       </div>
       <div className="h-1 bg-white/5 rounded-full overflow-hidden">
          <motion.div 
            initial={{ width: 0 }}
            whileInView={{ width: `${value}%` }}
            className={cn("h-full", color)} 
          />
       </div>
    </div>
  );
}

function IntelItem({ label, value }: { label: string, value: string }) {
  return (
    <div className="flex justify-between items-center border-b border-white/5 pb-4">
       <span className="text-[9px] font-mono uppercase tracking-widest text-white/20">{label}</span>
       <span className="font-heading italic text-xl uppercase">{value}</span>
    </div>
  );
}
