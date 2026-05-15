import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Zap, Trophy, Shield, Calendar, Clock, Activity } from 'lucide-react';
import { formatDate, formatScore, convertMinutesToHours } from '../lib/utils/design';

export default function DesignSystem() {
  return (
    <div className="min-h-screen bg-midnight text-stadium-white p-8 md:p-16 font-sans">
      <header className="mb-16">
        <div className="flex items-center gap-4 mb-4">
           <div className="w-12 h-12 rounded-full bg-electric text-midnight flex items-center justify-center font-tech text-2xl font-bold">A</div>
           <div>
             <h1 className="font-heading text-6xl md:text-8xl italic uppercase tracking-tighter">Design System</h1>
             <p className="text-white/50 text-sm font-mono tracking-widest uppercase">Arena Premium v1.0</p>
           </div>
        </div>
      </header>

      {/* Colors */}
      <section className="mb-24">
        <h2 className="text-sm font-tech uppercase tracking-[0.3em] text-electric mb-10 border-b border-white/10 pb-4">01. Color Palette</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
          <ColorCard name="Midnight" hex="#0A0B0E" tw="bg-midnight" desc="Base Background" />
          <ColorCard name="Electric" hex="#00F0FF" tw="bg-electric" darkText desc="Primary Accent" />
          <ColorCard name="Orange" hex="#FF6B00" tw="bg-orange" desc="Secondary Accent" />
          <ColorCard name="Stadium White" hex="#F5F5F7" tw="bg-stadium-white" darkText desc="Base Typography" />
          <ColorCard name="Glass Base" hex="RGBA(255,255,255,0.03)" tw="glass" desc="Glassmorphism Base" />
        </div>
      </section>

      {/* Typography */}
      <section className="mb-24">
        <h2 className="text-sm font-tech uppercase tracking-[0.3em] text-electric mb-10 border-b border-white/10 pb-4">02. Typography</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div className="space-y-8">
            <div>
              <p className="text-white/30 text-[10px] font-mono mb-4 uppercase tracking-[0.2em]">Bebas Neue / Display Large</p>
              <h3 className="font-heading text-[8rem] md:text-[10rem] italic uppercase leading-[0.8] tracking-tighter">THE TURF</h3>
            </div>
            <div>
              <p className="text-white/30 text-[10px] font-mono mb-4 uppercase tracking-[0.2em]">Bebas Neue / Heading 1</p>
              <h3 className="font-heading text-6xl md:text-8xl italic uppercase leading-[0.9]">MATCH DAY READY</h3>
            </div>
          </div>
          <div className="space-y-8">
            <div>
              <p className="text-white/30 text-[10px] font-mono mb-4 uppercase tracking-[0.2em]">Inter / Body Text</p>
              <p className="font-sans text-xl text-white/80 leading-relaxed max-w-xl">
                Our pioneering shock-pad surface and breakthrough LED stadium lighting bring professional gameplay to your neighborhood. Experience the pitch in ways once unimaginable.
              </p>
            </div>
            <div>
              <p className="text-white/30 text-[10px] font-mono mb-4 uppercase tracking-[0.2em]">JetBrains Mono / Data Display</p>
              <div className="space-y-2">
                <p className="font-mono text-3xl text-electric">LIVESTREAM: 4K 120FPS</p>
                <p className="font-mono text-xl text-white/50">LATENCY: 12ms / UPTIME: 99.9%</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Elements */}
      <section className="mb-24">
        <h2 className="text-sm font-tech uppercase tracking-[0.3em] text-electric mb-10 border-b border-white/10 pb-4">03. Interactive Components</h2>
        <div className="flex flex-wrap gap-8 items-center glass p-12 rounded-[3rem]">
          <button className="bg-stadium-white text-midnight px-10 py-5 rounded-full font-bold uppercase tracking-widest text-[10px] hover:bg-electric transition-all duration-500 shadow-[0_0_30px_rgba(255,255,255,0.1)]">
            Primary Action
          </button>
          <button className="border border-white/20 text-white px-10 py-5 rounded-full font-bold uppercase tracking-widest text-[10px] hover:bg-white hover:text-black transition-all duration-500">
            Secondary Outline
          </button>
          <button className="glass-morphic px-10 py-5 rounded-full font-bold uppercase tracking-widest text-[10px] text-white hover:bg-white/10 transition-all duration-500">
            Glass Interaction
          </button>
          <button className="magnetic-btn bg-electric text-midnight px-10 py-5 rounded-full font-bold uppercase tracking-widest text-[10px] flex items-center gap-3 hover:shadow-[0_0_40px_rgba(0,240,255,0.4)]">
            Magnetic Pulse <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* Data Utilities & Real World Components */}
      <section className="mb-24">
        <h2 className="text-sm font-tech uppercase tracking-[0.3em] text-electric mb-10 border-b border-white/10 pb-4">04. Data Utilities & Real-World Use</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Match Card Example */}
          <div className="glass p-8 rounded-[2.5rem] relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
              <Trophy className="w-24 h-24 text-white" />
            </div>
            <div className="flex justify-between items-center mb-10">
              <div className="flex flex-col">
                <span className="text-[10px] font-mono text-electric uppercase tracking-widest mb-1">Live Match</span>
                <span className="font-heading italic text-3xl">LUXE CHAMPIONS LEAGUE</span>
              </div>
              <div className="flex items-center gap-2 bg-orange/20 text-orange px-3 py-1 rounded-full animate-pulse">
                <div className="w-2 h-2 bg-orange rounded-full" />
                <span className="text-[10px] font-bold uppercase tracking-tighter">74'</span>
              </div>
            </div>
            
            <div className="flex justify-between items-center mb-10">
              <TeamInfo name="Luxe FC" score={2} />
              <div className="flex flex-col items-center">
                <div className="font-mono text-white/20 text-sm">VS</div>
                <div className="h-12 w-[1px] bg-white/10 my-2" />
              </div>
              <TeamInfo name="Velocity" score={1} align="right" />
            </div>

            <div className="flex justify-between items-center border-t border-white/5 pt-6">
              <div className="flex items-center gap-2 text-white/40 text-xs font-sans">
                <Calendar className="w-4 h-4" /> {formatDate(new Date())}
              </div>
              <div className="flex items-center gap-2 text-white/40 text-xs font-sans">
                <Clock className="w-4 h-4" /> {convertMinutesToHours(90)}
              </div>
            </div>
          </div>

          {/* Helper Function Demos */}
          <div className="space-y-4">
             <div className="glass-morphic p-6 rounded-2xl flex justify-between items-center">
               <span className="text-white/40 font-mono text-xs uppercase">Helper: formatDate</span>
               <span className="font-sans font-bold text-white">{formatDate('2026-05-15')}</span>
             </div>
             <div className="glass-morphic p-6 rounded-2xl flex justify-between items-center">
               <span className="text-white/40 font-mono text-xs uppercase">Helper: formatScore</span>
               <span className="font-mono font-bold text-electric text-xl">{formatScore(12540)} pts</span>
             </div>
             <div className="glass-morphic p-6 rounded-2xl flex justify-between items-center">
               <span className="text-white/40 font-mono text-xs uppercase">Helper: convertTime</span>
               <span className="font-sans font-bold text-orange">{convertMinutesToHours(145)}</span>
             </div>
             <div className="gradient-stadium p-8 rounded-[2rem] border border-white/5 flex flex-col items-center justify-center text-center">
                <Activity className="w-12 h-12 text-electric mb-4 animate-scale-pulse" />
                <h4 className="font-heading italic text-2xl mb-2">System Analytics</h4>
                <p className="text-white/40 text-xs font-mono">ENFORCING DARK MODE PROTOCOL</p>
             </div>
          </div>
        </div>
      </section>

      {/* Animations Grid */}
      <section className="mb-24">
        <h2 className="text-sm font-tech uppercase tracking-[0.3em] text-electric mb-10 border-b border-white/10 pb-4">05. Custom Motion Tokens</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <AnimationBox name="fade-in-up" tw="animate-fade-in-up" />
          <AnimationBox name="slide-in-right" tw="animate-slide-in-right" />
          <AnimationBox name="scale-pulse" tw="animate-scale-pulse" />
          <AnimationBox name="orbit-spin" tw="animate-orbit-spin" isOrbit />
        </div>
      </section>
    </div>
  );
}

function ColorCard({ name, hex, tw, darkText = false, desc }: { name: string; hex: string; tw: string; darkText?: boolean; desc?: string }) {
  return (
    <div className="flex flex-col gap-3 group">
      <div className={`h-32 w-full rounded-3xl ${tw} flex items-end p-5 border border-white/5 shadow-2xl transition-transform duration-500 group-hover:-translate-y-2`}>
        <span className={`text-[10px] font-mono font-bold uppercase tracking-[0.2em] ${darkText ? 'text-black' : 'text-white'}`}>{hex}</span>
      </div>
      <div>
        <p className="text-xs font-bold text-white mb-0.5">{name}</p>
        <p className="text-[10px] font-mono text-white/30 uppercase tracking-tighter">{desc}</p>
      </div>
    </div>
  );
}

function TeamInfo({ name, score, align = 'left' }: { name: string; score: number; align?: 'left' | 'right' }) {
  return (
    <div className={`flex flex-col ${align === 'right' ? 'items-end' : 'items-start'}`}>
      <span className="font-heading italic text-4xl mb-1">{name}</span>
      <span className="font-mono text-5xl font-black text-white">{score}</span>
    </div>
  );
}

function AnimationBox({ name, tw, isOrbit = false }: { name: string; tw: string; isOrbit?: boolean }) {
  return (
    <div className="flex flex-col gap-4">
      <div className="glass p-10 rounded-[2.5rem] aspect-square flex items-center justify-center overflow-hidden">
        {isOrbit ? (
          <div className={`w-16 h-16 border border-dashed border-white/20 rounded-full flex items-center justify-center ${tw}`}>
             <div className="w-4 h-4 bg-electric rounded-full translate-x-8" />
          </div>
        ) : (
          <div className={`w-16 h-16 bg-gradient-to-br from-electric to-blue-600 rounded-2xl ${tw}`} />
        )}
      </div>
      <p className="text-center text-[10px] font-mono text-white/40 uppercase tracking-widest">{name}</p>
    </div>
  );
}
