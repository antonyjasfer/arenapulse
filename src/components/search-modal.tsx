import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, X, Trophy, Users, Newspaper, History, Command, Loader2 } from 'lucide-react';
import Fuse from 'fuse.js';
import { api } from '../lib/api';
import { cn } from '../lib/utils/design';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [recentSearches, setRecentSearches] = useState<string[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const saved = localStorage.getItem('recent_searches');
    if (saved) setRecentSearches(JSON.parse(saved));
  }, []);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    } else {
      setQuery('');
      setResults([]);
    }
  }, [isOpen]);

  // Fuzzy Search Setup
  const handleSearch = async (val: string) => {
    setQuery(val);
    if (val.length < 2) {
      setResults([]);
      return;
    }

    setIsLoading(true);
    try {
      const [teams, players, articles] = await Promise.all([
        api.teams.list(),
        api.players.list(),
        api.articles.list()
      ]);

      const data = [
        ...teams.map(t => ({ ...t, type: 'TEAM' })),
        ...players.map(p => ({ ...p, type: 'PLAYER' })),
        ...articles.map(a => ({ ...a, type: 'ARTICLE' }))
      ];

      const fuse = new Fuse(data, {
        keys: ['name', 'title', 'slug'],
        threshold: 0.3
      });

      const searchResults = fuse.search(val).map(r => r.item);
      setResults(searchResults.slice(0, 8));
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      setSelectedIndex(prev => (prev < results.length - 1 ? prev + 1 : prev));
    } else if (e.key === 'ArrowUp') {
      setSelectedIndex(prev => (prev > 0 ? prev - 1 : prev));
    } else if (e.key === 'Enter') {
      const selected = results[selectedIndex];
      if (selected) navigateTo(selected);
    } else if (e.key === 'Escape') {
      onClose();
    }
  };

  const navigateTo = (item: any) => {
    const path = item.type === 'TEAM' ? `/team/${item.slug}` :
                 item.type === 'PLAYER' ? `/player/${item.slug}` :
                 `/news/${item.slug}`;
    
    // Save to recent
    const updated = [query, ...recentSearches.filter(s => s !== query)].slice(0, 5);
    localStorage.setItem('recent_searches', JSON.stringify(updated));
    
    window.location.href = path;
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[500] flex items-start justify-center pt-24 px-6">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-midnight/90 backdrop-blur-md"
          />
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            className="w-full max-w-2xl bg-[#0a0b0e] border border-white/10 rounded-[2.5rem] shadow-[0_50px_100px_rgba(0,0,0,0.8)] overflow-hidden relative z-10"
          >
            <div className="p-4 border-b border-white/5 flex items-center gap-4">
               <Search className={cn("w-5 h-5 ml-4 transition-colors", isLoading ? "text-electric animate-spin" : "text-white/20")} />
               <input 
                 ref={inputRef}
                 type="text" 
                 value={query}
                 onChange={(e) => handleSearch(e.target.value)}
                 onKeyDown={handleKeyDown}
                 placeholder="Search teams, players, articles..."
                 className="flex-1 bg-transparent border-none focus:outline-none text-white font-mono text-xs uppercase tracking-widest py-4"
               />
               <div className="flex items-center gap-2 px-3 py-1 bg-white/5 rounded-lg border border-white/10 mr-4">
                  <Command className="w-3 h-3 text-white/20" />
                  <span className="text-[10px] font-mono text-white/20">K</span>
               </div>
            </div>

            <div className="max-h-[60vh] overflow-y-auto custom-scrollbar">
               {results.length > 0 ? (
                  <div className="p-4">
                     <p className="text-[9px] font-mono text-white/20 uppercase tracking-[0.3em] mb-4 ml-2">Tactical Matches</p>
                     <div className="space-y-2">
                        {results.map((item, idx) => (
                           <button 
                             key={idx}
                             onClick={() => navigateTo(item)}
                             onMouseEnter={() => setSelectedIndex(idx)}
                             className={cn(
                               "w-full flex items-center justify-between p-4 rounded-2xl transition-all",
                               selectedIndex === idx ? "bg-white/5 border border-white/10" : "bg-transparent border border-transparent"
                             )}
                           >
                              <div className="flex items-center gap-4 text-left">
                                 <div className="w-10 h-10 rounded-xl bg-midnight flex items-center justify-center border border-white/10">
                                    {item.type === 'TEAM' ? <Trophy className="w-4 h-4 text-orange" /> :
                                     item.type === 'PLAYER' ? <Users className="w-4 h-4 text-electric" /> :
                                     <Newspaper className="w-4 h-4 text-white/40" />}
                                 </div>
                                 <div>
                                    <span className="block font-heading italic text-lg uppercase leading-none mb-1">
                                       {item.name || item.title}
                                    </span>
                                    <span className="block text-[9px] font-mono text-white/20 uppercase tracking-widest">{item.type}</span>
                                 </div>
                              </div>
                              {selectedIndex === idx && (
                                 <span className="text-[9px] font-mono text-electric uppercase tracking-widest font-bold">Select</span>
                              )}
                           </button>
                        ))}
                     </div>
                  </div>
               ) : query.length > 1 && !isLoading ? (
                  <div className="p-12 text-center">
                     <p className="font-mono text-[10px] text-white/20 uppercase tracking-widest">No matching tactical signatures detected.</p>
                  </div>
               ) : (
                  <div className="p-8">
                     {recentSearches.length > 0 && (
                        <div className="mb-8">
                           <p className="text-[9px] font-mono text-white/20 uppercase tracking-[0.3em] mb-4 ml-2">Recent Intel</p>
                           <div className="flex flex-wrap gap-2">
                              {recentSearches.map((s, i) => (
                                 <button key={i} onClick={() => handleSearch(s)} className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-full hover:bg-white/10 transition-all text-[9px] font-mono text-white/60 uppercase">
                                    <History className="w-3 h-3" /> {s}
                                 </button>
                              ))}
                           </div>
                        </div>
                     )}
                     <div className="grid grid-cols-2 gap-4">
                        <div className="p-6 bg-white/5 rounded-2xl border border-white/5">
                           <p className="text-[9px] font-mono text-white/20 uppercase tracking-widest mb-4">Quick Filters</p>
                           <div className="space-y-3">
                              <button className="flex items-center gap-3 text-[10px] font-mono text-white/40 hover:text-electric transition-colors uppercase">
                                 <Trophy className="w-4 h-4" /> Top Teams
                              </button>
                              <button className="flex items-center gap-3 text-[10px] font-mono text-white/40 hover:text-electric transition-colors uppercase">
                                 <Users className="w-4 h-4" /> Elite Players
                              </button>
                           </div>
                        </div>
                     </div>
                  </div>
               )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
