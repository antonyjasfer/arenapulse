import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '../lib/api';
import { useAuth } from '../context/AuthContext';
import { cn } from '../lib/utils/design';
import { 
  Heart, Bell, Calendar, History, Settings, User, 
  ChevronRight, Star, Shield, LayoutDashboard, Clock, Activity 
} from 'lucide-react';

export default function Dashboard() {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const [activeTab, setActiveTab] = useState('overview');

  const { data: favorites = [], isLoading: favsLoading } = useQuery({
    queryKey: ['favorites'],
    queryFn: () => api.user.getFavorites(),
  });

  const { data: matches = [] } = useQuery({
    queryKey: ['matches'],
    queryFn: () => api.matches.list(),
  });

  const personalizedMatches = matches.filter((m: any) => 
    favorites.some((f: any) => f.teamId === m.homeTeamId || f.teamId === m.awayTeamId)
  );

  if (!user) return <AccessDenied />;

  return (
    <div className="min-h-screen bg-[#050608] text-stadium-white pt-12 pb-32 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Dashboard Header */}
        <header className="mb-16 flex flex-col md:flex-row justify-between items-start md:items-end gap-8">
           <div>
              <div className="flex items-center gap-3 mb-4">
                 <div className="w-10 h-10 rounded-xl bg-electric/10 flex items-center justify-center border border-electric/20">
                    <LayoutDashboard className="w-6 h-6 text-electric" />
                 </div>
                 <h1 className="text-[10px] font-tech text-electric uppercase tracking-[0.4em]">Personal Command</h1>
              </div>
              <h2 className="font-heading italic text-6xl md:text-8xl uppercase tracking-tighter leading-none">OPERATIVE HUB</h2>
           </div>
           
           <div className="flex items-center gap-6 glass p-4 rounded-[2rem] border border-white/5">
              <div className="text-right">
                 <span className="block text-[9px] font-mono text-white/20 uppercase tracking-widest">{user.role}</span>
                 <span className="block font-heading italic text-xl uppercase tracking-tight">{user.name}</span>
              </div>
              <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center overflow-hidden">
                 <img src={`https://i.pravatar.cc/150?u=${user.email}`} alt="Profile" className="w-full h-full object-cover" />
              </div>
           </div>
        </header>

        {/* Dashboard Navigation */}
        <div className="flex gap-4 mb-12 overflow-x-auto pb-4 scrollbar-hide">
           <TabButton active={activeTab === 'overview'} onClick={() => setActiveTab('overview')} label="Overview" icon={<Activity className="w-3 h-3" />} />
           <TabButton active={activeTab === 'favorites'} onClick={() => setActiveTab('favorites')} label="Intelligence" icon={<Heart className="w-3 h-3" />} />
           <TabButton active={activeTab === 'calendar'} onClick={() => setActiveTab('calendar')} label="Watchlist" icon={<Calendar className="w-3 h-3" />} />
           <TabButton active={activeTab === 'settings'} onClick={() => setActiveTab('settings')} label="Settings" icon={<Settings className="w-3 h-3" />} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
           {/* Main Content Area */}
           <div className="lg:col-span-8 space-y-8">
              {activeTab === 'overview' && (
                 <>
                    {/* Personalized Feed */}
                    <div className="glass p-10 rounded-[3rem] border border-white/5">
                       <h3 className="font-heading italic text-3xl mb-8 uppercase tracking-tighter">PERSONALIZED FEED</h3>
                       {personalizedMatches.length > 0 ? (
                          <div className="space-y-4">
                             {personalizedMatches.map((match: any) => (
                                <div key={match.id} className="flex items-center justify-between p-6 bg-white/5 rounded-2xl border border-white/5 hover:border-electric/30 transition-all">
                                   <div className="flex items-center gap-8">
                                      <span className="font-mono text-electric text-xs font-bold">{match.scoreHome} - {match.scoreAway}</span>
                                      <div className="flex items-center gap-4">
                                         <span className="font-heading italic text-xl uppercase">{match.homeTeam?.name}</span>
                                         <span className="text-white/20 text-[10px] font-mono">VS</span>
                                         <span className="font-heading italic text-xl uppercase">{match.awayTeam?.name}</span>
                                      </div>
                                   </div>
                                   <span className={cn(
                                     "px-3 py-1 rounded-full font-mono text-[8px] uppercase font-bold",
                                     match.status === 'LIVE' ? "bg-orange/10 text-orange animate-pulse" : "bg-white/5 text-white/40"
                                   )}>{match.status}</span>
                                </div>
                             ))}
                          </div>
                       ) : (
                          <div className="py-20 text-center border-2 border-dashed border-white/5 rounded-[2rem]">
                             <p className="font-mono text-[10px] text-white/20 uppercase tracking-widest">No tactical engagements scheduled for your favorites today.</p>
                             <button onClick={() => setActiveTab('favorites')} className="mt-6 text-electric font-mono text-[9px] uppercase tracking-widest border-b border-electric/30 hover:border-electric transition-all">Enroll Teams in Intelligence</button>
                          </div>
                       )}
                    </div>

                    {/* Reading History */}
                    <div className="glass p-10 rounded-[3rem] border border-white/5">
                       <h3 className="font-heading italic text-3xl mb-8 uppercase tracking-tighter">RECENT INTEL LOGS</h3>
                       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {[1, 2].map((i) => (
                             <div key={i} className="flex gap-4 p-4 bg-white/5 rounded-2xl border border-white/5">
                                <div className="w-16 h-16 rounded-xl bg-midnight border border-white/10" />
                                <div>
                                   <span className="block text-[8px] font-mono text-white/20 uppercase tracking-widest mb-1">2 hours ago</span>
                                   <span className="block font-heading italic text-lg uppercase leading-none hover:text-electric transition-colors cursor-pointer line-clamp-2">Tactical breakdown of Champions League Final</span>
                                </div>
                             </div>
                          ))}
                       </div>
                    </div>
                 </>
              )}

              {activeTab === 'favorites' && (
                 <div className="glass p-10 rounded-[3rem] border border-white/5">
                    <h3 className="font-heading italic text-3xl mb-8 uppercase tracking-tighter">FAVORITE CHANNELS</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                       {favorites.map((fav: any) => (
                          <div key={fav.id} className="p-6 bg-white/5 rounded-2xl border border-white/5 flex items-center justify-between group">
                             <div className="flex items-center gap-4">
                                <span className="text-3xl">{fav.team?.logo || fav.player?.photo || '⚽'}</span>
                                <div>
                                   <span className="block font-heading italic text-xl uppercase">{fav.team?.name || fav.player?.name}</span>
                                   <span className="block text-[9px] font-mono text-white/20 uppercase tracking-widest">{fav.team ? 'TEAM' : 'PLAYER'}</span>
                                </div>
                             </div>
                             <button className="text-white/20 hover:text-orange transition-colors">
                                <Heart className="w-5 h-5 fill-current" />
                             </button>
                          </div>
                       ))}
                    </div>
                 </div>
              )}

              {activeTab === 'calendar' && (
                 <div className="glass p-10 rounded-[3rem] border border-white/5">
                    <h3 className="font-heading italic text-3xl mb-8 uppercase tracking-tighter">WATCHLIST CALENDAR</h3>
                    <div className="grid grid-cols-7 gap-2 mb-8 text-center">
                       {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map(d => (
                          <span key={d} className="text-[10px] font-mono text-white/20 uppercase font-bold">{d}</span>
                       ))}
                       {Array.from({ length: 31 }).map((_, i) => (
                          <div key={i} className={cn(
                            "aspect-square rounded-xl flex items-center justify-center font-mono text-[10px] transition-all cursor-pointer",
                            i === 15 ? "bg-electric text-midnight font-bold shadow-[0_0_20px_rgba(0,240,255,0.4)]" : "hover:bg-white/5 text-white/40"
                          )}>
                             {i + 1}
                             {i % 7 === 3 && <div className="absolute w-1 h-1 bg-orange rounded-full mt-4" />}
                          </div>
                       ))}
                    </div>
                 </div>
              )}

              {activeTab === 'settings' && (
                 <div className="glass p-10 rounded-[3rem] border border-white/5">
                    <h3 className="font-heading italic text-3xl mb-8 uppercase tracking-tighter">TACTICAL PREFERENCES</h3>
                    <div className="space-y-8">
                       <div className="space-y-4">
                          <label className="text-[10px] font-mono text-white/40 uppercase tracking-widest">Newsletter Frequency</label>
                          <div className="flex gap-4">
                             {['Daily', 'Weekly', 'Critical Only'].map(opt => (
                                <button key={opt} className="flex-1 bg-white/5 border border-white/10 rounded-xl py-3 text-[9px] font-mono uppercase tracking-widest hover:border-electric transition-all">
                                   {opt}
                                </button>
                             ))}
                          </div>
                       </div>
                       <div className="space-y-4">
                          <label className="text-[10px] font-mono text-white/40 uppercase tracking-widest">Push Notifications</label>
                          <div className="space-y-3">
                             <Toggle label="Match Start" active />
                             <Toggle label="Score Updates" active />
                             <Toggle label="Final Results" />
                          </div>
                       </div>
                    </div>
                 </div>
              )}
           </div>

           {/* Sidebar Stats */}
           <div className="lg:col-span-4 space-y-8">
              <div className="glass p-10 rounded-[3rem] border border-white/5">
                 <h3 className="font-heading italic text-2xl mb-8 uppercase">SYNC STATUS</h3>
                 <div className="space-y-6">
                    <StatRow label="Active Favorites" value={favorites.length.toString()} />
                    <StatRow label="Watched Today" value="04" />
                    <StatRow label="Account Age" value="12 Days" />
                 </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}

function AccessDenied() {
  return (
    <div className="min-h-screen bg-midnight flex items-center justify-center text-center px-6">
       <div>
          <h2 className="font-heading italic text-8xl mb-4">ACCESS DENIED</h2>
          <p className="font-mono text-white/20 uppercase tracking-widest mb-12">Unauthorised intelligence access detected in the secure sector.</p>
          <button onClick={() => window.location.href = '/'} className="bg-electric text-midnight px-12 py-4 rounded-full font-heading italic text-2xl uppercase shadow-[0_0_30px_rgba(0,240,255,0.2)]">Retreat to Safety</button>
       </div>
    </div>
  );
}

function TabButton({ active, onClick, label, icon }: { active: boolean, onClick: () => void, label: string, icon: React.ReactNode }) {
  return (
    <button 
      onClick={onClick}
      className={cn(
        "flex items-center gap-3 px-8 py-3 rounded-2xl font-mono text-[10px] uppercase tracking-widest transition-all border whitespace-nowrap",
        active ? "bg-white text-midnight border-white shadow-[0_0_30px_rgba(255,255,255,0.1)]" : "bg-white/5 text-white/40 border-white/10 hover:border-white/20"
      )}
    >
       {icon} {label}
    </button>
  );
}

function StatRow({ label, value }: { label: string, value: string }) {
  return (
    <div className="flex justify-between items-center border-b border-white/5 pb-4">
       <span className="text-[9px] font-mono uppercase tracking-widest text-white/20">{label}</span>
       <span className="font-heading italic text-xl uppercase">{value}</span>
    </div>
  );
}

function Toggle({ label, active = false }: { label: string, active?: boolean }) {
  return (
    <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/5">
       <span className="text-[9px] font-mono text-white/60 uppercase tracking-widest">{label}</span>
       <div className={cn("w-10 h-5 rounded-full relative p-1 transition-colors", active ? "bg-electric" : "bg-white/10")}>
          <div className={cn("w-3 h-3 bg-white rounded-full transition-all", active ? "ml-5" : "ml-0")} />
       </div>
    </div>
  );
}
