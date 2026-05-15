import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useQuery } from '@tanstack/react-query';
import { Filter, Search, X, Trophy, MapPin, Clock, Calendar, Activity } from 'lucide-react';
import { cn } from '../lib/utils/design';
import { api } from '../lib/api';
import { MatchCard } from '../components/match-card';

const SPORTS = ['All', 'Soccer', 'Basketball', 'F1', 'Football'];
const STATUSES = ['All', 'LIVE', 'SCHEDULED', 'FINISHED'];

export default function Matches() {
  const [selectedSport, setSelectedSport] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMatch, setSelectedMatch] = useState<any>(null);

  const { data: matches = [], isLoading } = useQuery({
    queryKey: ['matches'],
    queryFn: () => api.matches.list(),
  });

  const filteredMatches = useMemo(() => {
    return matches.filter((match: any) => {
      const matchesSport = selectedSport === 'All' || match.sport === selectedSport;
      const matchesStatus = selectedStatus === 'All' || match.status === selectedStatus;
      const matchesSearch = match.homeTeam?.name?.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          match.awayTeam?.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          match.league?.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesSport && matchesStatus && matchesSearch;
    });
  }, [matches, selectedSport, selectedStatus, searchQuery]);

  return (
    <div className="min-h-screen bg-midnight text-stadium-white pt-12 pb-32 px-6">
      <div className="max-w-7xl mx-auto">
        <header className="mb-20">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-1.5 h-1.5 bg-electric rounded-full" />
            <h2 className="text-[10px] font-tech text-white/40 uppercase tracking-[0.4em]">Tactical Engagements</h2>
          </div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <h1 className="font-heading italic text-7xl md:text-9xl uppercase tracking-tighter leading-none">
              MATCH <span className="text-electric">CENTER</span>
            </h1>
            <p className="max-w-xs text-white/40 font-mono text-[10px] uppercase tracking-widest leading-relaxed">
              Global synchronization of active and scheduled performance data across all elite tiers.
            </p>
          </div>
        </header>

        {/* Tactical Filters */}
        <div className="mb-12 flex flex-col gap-8">
           <div className="flex flex-wrap items-center justify-between gap-6">
              <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide">
                 {SPORTS.map((sport) => (
                    <button 
                      key={sport}
                      onClick={() => setSelectedSport(sport)}
                      className={cn(
                        "px-6 py-2.5 rounded-full font-mono text-[9px] uppercase tracking-widest whitespace-nowrap transition-all border",
                        selectedSport === sport ? "bg-electric text-midnight border-electric shadow-[0_0_20px_rgba(0,240,255,0.3)]" : "bg-white/5 text-white/40 border-white/10 hover:border-white/20"
                      )}
                    >
                       {sport}
                    </button>
                 ))}
              </div>

              <div className="flex items-center gap-4">
                 <div className="relative group">
                    <Filter className="absolute left-4 top-1/2 -translate-y-1/2 w-3 h-3 text-white/20" />
                    <select 
                      value={selectedStatus}
                      onChange={(e) => setSelectedStatus(e.target.value)}
                      className="bg-white/5 border border-white/10 rounded-full pl-10 pr-10 py-2.5 font-mono text-[9px] uppercase tracking-widest text-white/60 focus:outline-none focus:border-electric transition-all appearance-none cursor-pointer"
                    >
                       {STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                 </div>
              </div>
           </div>

           <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="glass p-6 rounded-3xl border border-white/5 flex items-center gap-4">
                 <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-white/20">
                    <Calendar className="w-4 h-4" />
                 </div>
                 <div className="flex-1">
                    <span className="block text-[8px] font-mono text-white/20 uppercase tracking-widest mb-1">Date Window</span>
                    <input type="date" className="bg-transparent text-white font-mono text-[10px] w-full focus:outline-none uppercase" />
                 </div>
              </div>
              <div className="glass p-6 rounded-3xl border border-white/5 flex items-center gap-4">
                 <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-white/20">
                    <Trophy className="w-4 h-4" />
                 </div>
                 <div className="flex-1">
                    <span className="block text-[8px] font-mono text-white/20 uppercase tracking-widest mb-1">League Tier</span>
                    <select className="bg-transparent text-white font-mono text-[10px] w-full focus:outline-none uppercase appearance-none cursor-pointer">
                       <option>All Tiers</option>
                       <option>Champions League</option>
                       <option>Premier League</option>
                       <option>NBA Playoffs</option>
                    </select>
                 </div>
              </div>
              <div className="glass p-6 rounded-3xl border border-white/5 flex items-center gap-4">
                 <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-white/20">
                    <Activity className="w-4 h-4" />
                 </div>
                 <div className="flex-1 relative group">
                    <Search className="absolute left-0 top-1/2 -translate-y-1/2 w-3 h-3 text-white/20 group-focus-within:text-electric transition-colors" />
                    <input 
                      type="text" 
                      placeholder="SEARCH TEAM OR MATCH" 
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full bg-transparent border-none pl-6 font-mono text-[10px] tracking-widest focus:outline-none placeholder:text-white/10 uppercase"
                    />
                 </div>
              </div>
           </div>
        </div>

        {/* Matches Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <div key={n} className="h-[280px] rounded-[2.5rem] bg-white/5 animate-pulse" />
            ))}
          </div>
        ) : filteredMatches.length > 0 ? (
          <motion.div 
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            <AnimatePresence mode='popLayout'>
              {filteredMatches.map((match: any) => (
                <MatchCard key={match.id} match={match} onClick={() => setSelectedMatch(match)} />
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <div className="text-center py-32 glass rounded-[3rem] border border-white/5">
             <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-6">
                <Search className="w-8 h-8 text-white/20" />
             </div>
             <h3 className="font-heading italic text-3xl mb-2 uppercase tracking-tighter">SIGNAL LOST</h3>
             <p className="font-mono text-[10px] text-white/20 uppercase tracking-widest">No matching tactical engagements found in the current sector.</p>
          </div>
        )}
      </div>

      {/* Match Details Modal (Placeholder) */}
      <AnimatePresence>
         {selectedMatch && (
            <div className="fixed inset-0 z-[600] flex items-center justify-center p-6">
               <motion.div 
                 initial={{ opacity: 0 }}
                 animate={{ opacity: 1 }}
                 exit={{ opacity: 0 }}
                 onClick={() => setSelectedMatch(null)}
                 className="absolute inset-0 bg-midnight/80 backdrop-blur-xl"
               />
               <motion.div 
                 initial={{ opacity: 0, scale: 0.9 }}
                 animate={{ opacity: 1, scale: 1 }}
                 exit={{ opacity: 0, scale: 0.9 }}
                 className="relative w-full max-w-4xl bg-[#0a0b0e] border border-white/10 rounded-[3rem] overflow-hidden shadow-[0_50px_100px_rgba(0,0,0,0.8)]"
               >
                  <div className="p-12">
                     <div className="flex justify-between items-center mb-12">
                        <span className="text-[10px] font-mono text-white/20 uppercase tracking-widest">{selectedMatch.league}</span>
                        <button onClick={() => setSelectedMatch(null)} className="p-2 hover:bg-white/5 rounded-full transition-colors">
                           <X className="w-6 h-6 text-white/20" />
                        </button>
                     </div>
                     <div className="flex items-center justify-around text-center">
                        <div className="flex flex-col items-center">
                           <span className="text-6xl mb-6">{selectedMatch.homeTeam?.logo || '⚽'}</span>
                           <h4 className="font-heading italic text-4xl uppercase tracking-tighter">{selectedMatch.homeTeam?.name}</h4>
                        </div>
                        <div className="flex flex-col items-center">
                           <span className="font-mono text-electric text-6xl font-bold mb-4">{selectedMatch.scoreHome} - {selectedMatch.scoreAway}</span>
                           <span className="bg-orange/10 text-orange px-4 py-1 rounded-full font-mono text-[10px] uppercase font-bold tracking-widest animate-pulse">{selectedMatch.status}</span>
                        </div>
                        <div className="flex flex-col items-center">
                           <span className="text-6xl mb-6">{selectedMatch.awayTeam?.logo || '⚽'}</span>
                           <h4 className="font-heading italic text-4xl uppercase tracking-tighter">{selectedMatch.awayTeam?.name}</h4>
                        </div>
                     </div>
                  </div>
               </motion.div>
            </div>
         )}
      </AnimatePresence>
    </div>
  );
}
