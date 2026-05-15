import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'framer-motion';
import { Search, LayoutDashboard, LogOut, Menu, X, ChevronRight, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useSocket } from '../context/SocketContext';
import { useQuery } from '@tanstack/react-query';
import { api } from '../lib/api';
import { LoginModal } from './auth/login-modal';
import { RegisterModal } from './auth/register-modal';
import { SearchModal } from './search-modal';

const NAV_LINKS = [
  { name: 'Home', href: '/' },
  { name: 'Matches', href: '/matches' },
  { name: 'News', href: '/news' },
  { name: 'Teams', href: '/teams' },
];

export function Navbar() {
  const [isHidden, setIsHidden] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [showRegister, setShowRegister] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  
  const { scrollY } = useScroll();
  const { user, logout } = useAuth();
  const { socket } = useSocket();

  const { data: liveMatches = [] } = useQuery({
    queryKey: ['live-matches-count'],
    queryFn: () => api.matches.live(),
    refetchInterval: 60000,
  });

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setShowSearch(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    if (!socket) return;

    socket.on('match-event', (event: any) => {
      if (Notification.permission === 'granted') {
        new Notification(`GOAL: ${event.team}!`, {
          body: `Match Update: ${event.score}`,
          icon: '/favicon.ico'
        });
      }
    });

    return () => {
      socket.off('match-event');
    };
  }, [socket]);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() || 0;
    if (latest > previous && latest > 150) {
      setIsHidden(true);
    } else {
      setIsHidden(false);
    }
  });

  return (
    <>
      <motion.nav
        variants={{
          visible: { y: 0 },
          hidden: { y: "-100%" },
        }}
        animate={isHidden ? "hidden" : "visible"}
        transition={{ duration: 0.35, ease: "easeInOut" }}
        className="fixed top-0 left-0 right-0 z-40 px-6 py-4"
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between glass px-8 py-4 rounded-full border border-white/10 shadow-2xl">
          {/* Logo */}
          <a href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg bg-electric flex items-center justify-center font-tech font-bold text-midnight group-hover:scale-110 transition-transform">A</div>
            <span className="font-heading italic text-2xl tracking-tighter hidden sm:block">ARENAPULSE</span>
          </a>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-[10px] font-mono uppercase tracking-[0.2em] text-white/60 hover:text-electric transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setShowSearch(true)}
              className="p-2 text-white/60 hover:text-white transition-colors hidden sm:block"
            >
              <Search className="w-5 h-5" />
            </button>
            
            <div className="hidden md:flex items-center gap-6">
              {liveMatches.length > 0 && (
                <div className="flex items-center gap-2 px-3 py-1 bg-orange/10 border border-orange/20 rounded-full">
                   <div className="w-1.5 h-1.5 bg-orange rounded-full animate-pulse" />
                   <span className="text-[9px] font-mono text-orange uppercase tracking-widest font-bold">{liveMatches.length} LIVE</span>
                </div>
              )}
              {user ? (
                <div className="flex items-center gap-4">
                  <a 
                    href="/dashboard"
                    className="flex items-center gap-2 px-6 py-2 rounded-full glass border border-white/10 hover:border-electric/40 transition-all text-[10px] font-mono uppercase tracking-widest"
                  >
                    <LayoutDashboard className="w-3 h-3 text-electric" /> Dashboard
                  </a>
                  <button 
                    onClick={logout}
                    className="flex items-center gap-2 text-white/40 hover:text-orange transition-colors text-[10px] font-mono uppercase tracking-widest"
                  >
                    <LogOut className="w-3 h-3" />
                  </button>
                </div>
              ) : (
                <>
                  <button 
                    onClick={() => setShowLogin(true)}
                    className="text-white/60 hover:text-white text-[10px] font-mono uppercase tracking-[0.2em] transition-colors"
                  >
                    Sign In
                  </button>
                  <button 
                    onClick={() => setShowRegister(true)}
                    className="bg-electric text-midnight px-6 py-2 rounded-full font-heading italic text-sm uppercase tracking-tight hover:scale-105 active:scale-95 transition-all"
                  >
                    Join Arena
                  </button>
                </>
              )}
            </div>
            
            {/* Mobile Toggle */}
            <button 
              className="md:hidden p-2 text-white"
              onClick={() => setIsMobileMenuOpen(true)}
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60] md:hidden"
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 w-[80%] max-w-sm bg-midnight border-l border-white/10 z-[70] p-10 md:hidden flex flex-col"
            >
              <div className="flex justify-between items-center mb-16">
                <span className="font-heading italic text-3xl">MENU</span>
                <button onClick={() => setIsMobileMenuOpen(false)}>
                  <X className="w-8 h-8 text-white/40" />
                </button>
              </div>

              <div className="flex flex-col gap-8">
                {NAV_LINKS.map((link, i) => (
                  <motion.a
                    initial={{ x: 20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: i * 0.1 }}
                    key={link.name}
                    href={link.href}
                    className="flex justify-between items-center group"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <span className="font-heading italic text-4xl uppercase group-hover:text-electric transition-colors">{link.name}</span>
                    <ChevronRight className="w-6 h-6 text-white/10 group-hover:text-electric group-hover:translate-x-2 transition-all" />
                  </motion.a>
                ))}
              </div>

              <div className="mt-auto pt-10 border-t border-white/5">
                <button className="w-full bg-electric text-midnight font-heading italic text-xl py-4 rounded-xl flex items-center justify-center gap-3">
                  <User className="w-5 h-5" /> ACCOUNT ACCESS
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
