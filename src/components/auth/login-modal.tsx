import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { motion, AnimatePresence } from 'motion/react';
import { X, Mail, Lock, LogIn, Github, Chrome } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { cn } from '../../lib/utils/design';

const loginSchema = z.object({
  email: z.string().email('INVALID INTEL: Email required'),
  password: z.string().min(8, 'SECURITY RISK: Min 8 chars'),
});

type LoginForm = z.infer<typeof loginSchema>;

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSwitchToRegister: () => void;
}

export function LoginModal({ isOpen, onClose, onSwitchToRegister }: LoginModalProps) {
  const { login } = useAuth();
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginForm) => {
    // Simulate API call
    console.log('Authenticating...', data);
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Check for admin credentials (mocking server-side check)
    if (data.email === 'admin@arenapulse.com' && data.password === 'Admin123!') {
      login({
        id: 'admin-1',
        email: data.email,
        name: 'Arena Admin',
        role: 'ADMIN',
        token: 'mock-token',
      });
    } else {
      // Mock successful regular user login
      login({
        id: 'u1',
        email: data.email,
        name: 'Arena User',
        role: 'USER',
        token: 'mock-token',
      });
    }
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-midnight/80 backdrop-blur-xl z-[200]"
          />
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md bg-[#0a0b0e] border border-white/10 rounded-[3rem] z-[210] overflow-hidden shadow-[0_50px_100px_rgba(0,0,0,0.8)]"
          >
            <div className="p-12">
               <div className="flex justify-between items-center mb-10">
                  <h2 className="font-heading italic text-4xl uppercase tracking-tighter">ACCESS POINT</h2>
                  <button onClick={onClose} className="p-2 hover:bg-white/5 rounded-full transition-colors">
                    <X className="w-6 h-6 text-white/20" />
                  </button>
               </div>

               <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                  <div className="space-y-2">
                     <label className="text-[10px] font-mono text-white/20 uppercase tracking-widest ml-4">Credentials Identifier</label>
                     <div className="relative group">
                        <Mail className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20 group-focus-within:text-electric transition-colors" />
                        <input 
                          {...register('email')}
                          type="email" 
                          placeholder="EMAIL@ARENAPULSE.COM"
                          className={cn(
                            "w-full bg-white/5 border rounded-full pl-14 pr-6 py-4 font-mono text-[10px] tracking-widest focus:outline-none transition-all",
                            errors.email ? "border-orange/50 focus:border-orange" : "border-white/10 focus:border-electric"
                          )}
                        />
                     </div>
                     {errors.email && <p className="text-[9px] font-mono text-orange uppercase tracking-tighter ml-4">{errors.email.message}</p>}
                  </div>

                  <div className="space-y-2">
                     <label className="text-[10px] font-mono text-white/20 uppercase tracking-widest ml-4">Security Key</label>
                     <div className="relative group">
                        <Lock className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20 group-focus-within:text-electric transition-colors" />
                        <input 
                          {...register('password')}
                          type="password" 
                          placeholder="••••••••"
                          className={cn(
                            "w-full bg-white/5 border rounded-full pl-14 pr-6 py-4 font-mono text-[10px] tracking-widest focus:outline-none transition-all",
                            errors.password ? "border-orange/50 focus:border-orange" : "border-white/10 focus:border-electric"
                          )}
                        />
                     </div>
                     {errors.password && <p className="text-[9px] font-mono text-orange uppercase tracking-tighter ml-4">{errors.password.message}</p>}
                  </div>

                  <button 
                    disabled={isSubmitting}
                    className="w-full bg-electric text-midnight py-5 rounded-full font-heading italic text-2xl uppercase hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-[0_0_30px_rgba(0,240,255,0.2)]"
                  >
                    {isSubmitting ? 'Verifying...' : 'Initiate Session'}
                  </button>
               </form>

               <div className="relative my-10">
                  <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-white/5"></div></div>
                  <div className="relative flex justify-center text-[9px] font-mono uppercase tracking-widest"><span className="bg-[#0a0b0e] px-4 text-white/20">or connect via</span></div>
               </div>

               <div className="grid grid-cols-2 gap-4">
                  <button className="flex items-center justify-center gap-3 bg-white/5 border border-white/10 py-4 rounded-2xl hover:bg-white/10 transition-all group">
                     <Chrome className="w-4 h-4 group-hover:text-electric transition-colors" />
                     <span className="font-mono text-[9px] uppercase tracking-widest">Google</span>
                  </button>
                  <button className="flex items-center justify-center gap-3 bg-white/5 border border-white/10 py-4 rounded-2xl hover:bg-white/10 transition-all group">
                     <Github className="w-4 h-4 group-hover:text-electric transition-colors" />
                     <span className="font-mono text-[9px] uppercase tracking-widest">GitHub</span>
                  </button>
               </div>

               <p className="text-center mt-10 text-[10px] font-mono text-white/20 uppercase tracking-widest">
                  New Operative? <button onClick={onSwitchToRegister} className="text-electric hover:underline underline-offset-4">Register Intel</button>
               </p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
