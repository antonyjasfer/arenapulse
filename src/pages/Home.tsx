import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'motion/react';
import gsap from 'gsap';
import { Trophy, Zap, Newspaper, ArrowRight, Play, Star, ChevronRight, Activity, Users } from 'lucide-react';
import { cn, formatDate, formatScore } from '../lib/utils/design';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { api } from '../lib/api';
import { useSocket } from '../context/SocketContext';
import { SEO } from '../components/seo';

const SPORTS = ["NBA LIVE", "NFL ZONE", "F1 PIT", "SOCCER CENTRAL"];

const MOCK_MATCHES = [
  { id: 1, home: 'Lakers', away: 'Warriors', score: '112-108', status: 'LIVE 4Q' },
  { id: 2, home: 'Man City', away: 'Arsenal', score: '2-1', status: 'LIVE 65\'' },
  { id: 3, home: 'Red Bull', away: 'Mercedes', score: 'P1-P3', status: 'FINAL' },
  { id: 4, home: 'Chiefs', away: 'Eagles', score: '24-21', status: 'FINAL' },
  { id: 5, home: 'Real Madrid', away: 'Barca', score: '0-0', status: '8:00 PM' },
];

const TEAMS = [
  { name: 'Lakers', logo: '🏀' },
  { name: 'Ferrari', logo: '🏎️' },
  { name: 'Man City', logo: '⚽' },
  { name: 'Chiefs', logo: '🏈' },
  { name: 'Yankees', logo: '⚾' },
  { name: 'Bruins', logo: '🏒' },
];

export default function Home() {
  const [sportIndex, setSportIndex] = useState(0);
  const headlineRef = useRef(null);
  const queryClient = useQueryClient();
  const { socket } = useSocket();

  const { data: liveMatches = [] } = useQuery({
    queryKey: ['live-matches'],
    queryFn: () => api.matches.live(),
    refetchInterval: 30000, // 30 seconds
  });

  useEffect(() => {
    if (!socket) return;

    socket.on('score-update', (updatedMatch: any) => {
      queryClient.setQueryData(['live-matches'], (old: any) => {
        if (!old) return [updatedMatch];
        return old.map((m: any) => m.id === updatedMatch.id ? updatedMatch : m);
      });
    });

    return () => {
      socket.off('score-update');
    };
  }, [socket, queryClient]);

  useEffect(() => {
    const timer = setInterval(() => {
      setSportIndex((prev) => (prev + 1) % SPORTS.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  const homeSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "ArenaPulse",
    "url": "https://arenapulse.com",
    "potentialAction": {
      "@type": "SearchAction",
      "target": "https://arenapulse.com/search?q={search_term_string}",
      "query-input": "required name=search_term_string"
    }
  };

  return (
    <div className="bg-midnight overflow-x-hidden">
      <SEO 
        title="ArenaPulse | Live Sports Intelligence" 
        description="Global synchronization of active and scheduled performance data across all elite tiers. Real-time scores, news, and tactical insights."
        schema={homeSchema}
      />
      {/* Live Match Ticker */}
      <div className="w-full bg-electric/10 border-y border-electric/20 backdrop-blur-md overflow-hidden py-3">
        <motion.div 
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="flex gap-12 whitespace-nowrap px-6"
        >
          {[...liveMatches, ...liveMatches].map((match: any, i: number) => (
            <div key={i} className="flex items-center gap-4 group cursor-pointer">
              <span className="text-[10px] font-mono text-white/40 uppercase tracking-widest">{match.status} {match.time}</span>
              <div className="flex items-center gap-2">
                <span className="font-heading italic text-sm">{match.homeTeam?.name || match.home}</span>
                <span className="font-mono text-electric text-xs font-bold">{match.score || `${match.homeTeam?.score}-${match.awayTeam?.score}`}</span>
                <span className="font-heading italic text-sm">{match.awayTeam?.name || match.away}</span>
              </div>
              <div className="w-1.5 h-1.5 bg-electric/20 rounded-full group-hover:bg-electric transition-colors" />
            </div>
          ))}
        </motion.div>
      </div>

      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex flex-col items-center justify-center px-6 text-center overflow-hidden">
        {/* Animated Background Gradients */}
        <div className="absolute inset-0 z-0">
          <motion.div 
            animate={{ 
              scale: [1, 1.2, 1],
              rotate: [0, 90, 0],
              opacity: [0.3, 0.5, 0.3]
            }}
            transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-[20%] -left-[10%] w-[60%] h-[60%] bg-electric/20 blur-[120px] rounded-full" 
          />
          <motion.div 
            animate={{ 
              scale: [1.2, 1, 1.2],
              rotate: [0, -90, 0],
              opacity: [0.2, 0.4, 0.2]
            }}
            transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-[20%] -right-[10%] w-[60%] h-[60%] bg-orange/20 blur-[120px] rounded-full" 
          />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(10,11,14,0.8)_100%)]" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-3 glass px-6 py-2 rounded-full border border-white/10 mb-8"
          >
            <Activity className="w-4 h-4 text-electric animate-pulse" />
            <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-white/60">Global Sports Network Live</span>
          </motion.div>

          <h1 className="font-heading text-7xl md:text-9xl lg:text-[12rem] italic uppercase tracking-tighter leading-[0.8] mb-12">
            UNLEASH <br />
            <AnimatePresence mode="wait">
              <motion.span
                key={sportIndex}
                initial={{ opacity: 0, filter: 'blur(10px)', y: 20 }}
                animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
                exit={{ opacity: 0, filter: 'blur(10px)', y: -20 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="text-electric block"
              >
                {SPORTS[sportIndex]}
              </motion.span>
            </AnimatePresence>
          </h1>

          <p className="font-sans text-xl md:text-2xl text-white/40 max-w-2xl mb-12 leading-relaxed">
            The world's most immersive sports media experience. Real-time metrics, elite analysis, and global community access.
          </p>

          <div className="flex flex-col sm:flex-row gap-6">
            <button className="bg-stadium-white text-midnight px-12 py-5 rounded-full font-heading italic text-2xl uppercase tracking-tight hover:bg-electric transition-all hover:scale-105 active:scale-95 shadow-[0_0_40px_rgba(255,255,255,0.1)]">
              Get Started Now
            </button>
            <button className="glass px-12 py-5 rounded-full font-heading italic text-2xl uppercase tracking-tight text-white hover:bg-white/10 transition-all flex items-center gap-3">
              <Play className="w-6 h-6 fill-current" /> Watch Live
            </button>
          </div>
        </div>
      </section>

      {/* Featured Matches */}
      <section className="py-32 px-6 bg-gradient-to-b from-midnight to-[#050608]">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-16">
            <div>
              <h2 className="text-sm font-tech text-electric uppercase tracking-[0.4em] mb-4">Live Performance</h2>
              <h3 className="font-heading italic text-5xl md:text-7xl">FEATURED MATCHES</h3>
            </div>
            <a href="/matches" className="flex items-center gap-2 text-white/40 hover:text-electric transition-colors group">
              <span className="font-mono text-xs uppercase tracking-widest">View All</span>
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <MatchCard teamA="Luxe FC" teamB="Velocity" score="2 - 1" time="74'" status="LIVE" />
            <MatchCard teamA="Apex Titans" teamB="Gravity" score="112 - 105" time="4Q" status="LIVE" isBasketball />
            <MatchCard teamA="Red Bull" teamB="Ferrari" score="P1 - P2" time="LAP 42" status="LIVE" isF1 />
          </div>
        </div>
      </section>

      {/* Trending News */}
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16">
            <h2 className="text-sm font-tech text-electric uppercase tracking-[0.4em] mb-4">World Coverage</h2>
            <h3 className="font-heading italic text-5xl md:text-7xl">TRENDING NEWS</h3>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Featured Big News */}
            <div className="lg:col-span-8 group relative overflow-hidden rounded-[3rem] aspect-video lg:aspect-auto h-[500px]">
              <div className="absolute inset-0 bg-gradient-to-t from-midnight via-midnight/20 to-transparent z-10" />
              <img src="https://images.unsplash.com/photo-1504450758481-7338eba7524a?auto=format&fit=crop&q=80&w=1200" className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" />
              <div className="absolute bottom-0 left-0 p-12 z-20">
                <div className="flex gap-4 mb-6">
                  <span className="bg-electric text-midnight px-4 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest">Breaking</span>
                  <span className="text-white/60 text-[10px] font-mono uppercase tracking-widest py-1">5 MIN READ</span>
                </div>
                <h4 className="font-heading italic text-4xl md:text-6xl uppercase tracking-tighter mb-4 max-w-2xl leading-none">The Future of Formula 1: Carbon Neutrality by 2030</h4>
                <p className="text-white/50 text-sm max-w-xl line-clamp-2">How the pinnacle of motorsport is redefining sustainability without losing its legendary performance edge.</p>
              </div>
            </div>

            {/* Stacked Side News */}
            <div className="lg:col-span-4 flex flex-col gap-8">
              <SideNewsCard 
                title="NBA Draft Analysis: The Next Big Star" 
                image="https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&q=80&w=600"
              />
              <SideNewsCard 
                title="Champions League: Semi-Final Predictions" 
                image="https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&q=80&w=600"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Team Marquee */}
      <section className="py-32 overflow-hidden bg-white/5">
        <div className="flex flex-col gap-12">
          <div className="px-6 max-w-7xl mx-auto w-full">
            <h3 className="font-heading italic text-3xl uppercase tracking-tight text-center">ELITE PARTNERSHIPS</h3>
          </div>
          <div className="flex w-full">
            <motion.div 
              animate={{ x: ["0%", "-50%"] }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="flex gap-20 items-center whitespace-nowrap"
            >
              {[...TEAMS, ...TEAMS, ...TEAMS, ...TEAMS].map((team, i) => (
                <div key={i} className="flex items-center gap-6 group cursor-pointer grayscale hover:grayscale-0 transition-all">
                  <span className="text-6xl">{team.logo}</span>
                  <span className="font-heading italic text-6xl text-white/20 group-hover:text-white transition-colors">{team.name}</span>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-40 px-6 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-electric/5 blur-[150px] rounded-full pointer-events-none" />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="font-heading italic text-6xl md:text-8xl uppercase tracking-tighter mb-8 leading-none">JOIN THE <span className="text-electric">ARENAPULSE</span> INNER CIRCLE</h2>
          <p className="text-white/40 text-lg md:text-xl mb-12 max-w-2xl mx-auto">Get exclusive insider reports, early ticket access, and premium statistical breakdowns delivered to your inbox.</p>
          
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input 
              type="email" 
              placeholder="YOUR ELITE EMAIL" 
              className="flex-1 bg-white/5 border border-white/10 rounded-full px-8 py-5 font-mono text-[10px] tracking-widest focus:outline-none focus:border-electric transition-colors"
            />
            <button className="bg-electric text-midnight px-10 py-5 rounded-full font-heading italic text-xl uppercase hover:scale-105 active:scale-95 transition-transform shadow-[0_0_30px_rgba(0,240,255,0.3)]">
              Subscribe
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

function MatchCard({ teamA, teamB, score, time, status, isBasketball = false, isF1 = false }: any) {
  return (
    <motion.div 
      whileHover={{ y: -10 }}
      className="glass p-8 rounded-[2.5rem] border border-white/5 relative overflow-hidden group cursor-pointer transition-shadow hover:shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
    >
      <div className="flex justify-between items-center mb-10">
        <div className="flex items-center gap-2">
           <Trophy className="w-4 h-4 text-electric" />
           <span className="text-[10px] font-mono text-white/40 uppercase tracking-widest">Premiere League</span>
        </div>
        <div className="flex items-center gap-2 bg-orange/20 text-orange px-3 py-1 rounded-full animate-pulse">
           <div className="w-1.5 h-1.5 bg-orange rounded-full" />
           <span className="text-[10px] font-bold uppercase tracking-tighter">{time}</span>
        </div>
      </div>

      <div className="flex justify-between items-center gap-4">
        <div className="flex flex-col items-center flex-1">
          <div className="text-4xl mb-3">{isBasketball ? '🏀' : isF1 ? '🏎️' : '⚽'}</div>
          <span className="font-heading italic text-2xl uppercase tracking-tighter">{teamA}</span>
        </div>
        <div className="font-mono text-5xl font-black italic text-electric">{score}</div>
        <div className="flex flex-col items-center flex-1">
          <div className="text-4xl mb-3">{isBasketball ? '🏀' : isF1 ? '🏁' : '⚽'}</div>
          <span className="font-heading italic text-2xl uppercase tracking-tighter">{teamB}</span>
        </div>
      </div>

      <div className="mt-10 pt-6 border-t border-white/5 flex justify-center">
         <span className="text-[10px] font-mono text-white/20 uppercase tracking-[0.3em] group-hover:text-white transition-colors">Enter Match Arena</span>
      </div>
    </motion.div>
  );
}

function SideNewsCard({ title, image }: any) {
  return (
    <div className="glass p-6 rounded-[2rem] flex gap-6 group cursor-pointer hover:bg-white/5 transition-all">
      <div className="w-32 h-32 rounded-2xl overflow-hidden flex-shrink-0">
        <img src={image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
      </div>
      <div className="flex flex-col justify-center">
        <span className="text-electric text-[9px] font-mono uppercase tracking-widest mb-2">Category</span>
        <h5 className="font-heading italic text-xl uppercase tracking-tight leading-none group-hover:text-electric transition-colors">{title}</h5>
        <div className="mt-4 flex items-center gap-2 text-white/20 text-[9px] font-mono uppercase">
          <span>2 hours ago</span>
          <span>•</span>
          <span>By Arena Staff</span>
        </div>
      </div>
    </div>
  );
}
