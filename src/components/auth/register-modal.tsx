import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { motion, AnimatePresence } from 'motion/react';
import { X, Mail, Lock, User, UserPlus } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { cn } from '../../lib/utils/design';

const registerSchema = z.object({
  name: z.string().min(2, 'IDENTITY ERROR: Name too short'),
  email: z.string().email('INVALID INTEL: Email required'),
  password: z.string().min(8, 'SECURITY RISK: Min 8 chars'),
  confirmPassword: z.string()
}).refine((data) => data.password === data.confirmPassword, {
  message: "MISMATCH: Passwords must align",
  path: ["confirmPassword"],
});

type RegisterForm = z.infer<typeof registerSchema>;

interface RegisterModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSwitchToLogin: () => void;
}

export function RegisterModal({ isOpen, onClose, onSwitchToLogin }: RegisterModalProps) {
  const { login } = useAuth();
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<RegisterForm>({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = async (data: RegisterForm) => {
    // Simulate API call
    console.log('Registering Operative...', data);
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Mock successful registration
    login({
      id: 'u2',
      email: data.email,
      name: data.name,
      role: 'USER',
    });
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
                  <h2 className="font-heading italic text-4xl uppercase tracking-tighter">ENROLLMENT</h2>
                  <button onClick={onClose} className="p-2 hover:bg-white/5 rounded-full transition-colors">
                    <X className="w-6 h-6 text-white/20" />
                  </button>
               </div>

               <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                  <div className="space-y-2">
                     <label className="text-[10px] font-mono text-white/20 uppercase tracking-widest ml-4">Full Identity</label>
                     <div className="relative group">
                        <User className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20 group-focus-within:text-electric transition-colors" />
                        <input 
                          {...register('name')}
                          type="text" 
                          placeholder="OPERATIVE NAME"
                          className={cn(
                            "w-full bg-white/5 border rounded-full pl-14 pr-6 py-4 font-mono text-[10px] tracking-widest focus:outline-none transition-all",
                            errors.name ? "border-orange/50 focus:border-orange" : "border-white/10 focus:border-electric"
                          )}
                        />
                     </div>
                     {errors.name && <p className="text-[9px] font-mono text-orange uppercase tracking-tighter ml-4">{errors.name.message}</p>}
                  </div>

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
                    className="w-full bg-orange text-white py-5 rounded-full font-heading italic text-2xl uppercase hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-[0_0_30px_rgba(255,165,0,0.2)]"
                  >
                    {isSubmitting ? 'Registering...' : 'Enroll Operative'}
                  </button>
               </form>

               <p className="text-center mt-10 text-[10px] font-mono text-white/20 uppercase tracking-widest">
                  Existing Operative? <button onClick={onSwitchToLogin} className="text-electric hover:underline underline-offset-4">Access Account</button>
               </p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
