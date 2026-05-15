import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Send, Twitter, Instagram, Youtube, Github, ArrowRight } from 'lucide-react';

const newsletterSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
});

type NewsletterValues = z.infer<typeof newsletterSchema>;

export function Footer() {
  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm<NewsletterValues>({
    resolver: zodResolver(newsletterSchema),
  });

  const onSubmit = async (data: NewsletterValues) => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    console.log('Newsletter signup:', data);
    reset();
    alert('Subscribed successfully!');
  };

  return (
    <footer className="bg-[#050608] border-t border-white/5 pt-24 pb-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-24">
          
          {/* Brand & Newsletter */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-xl bg-electric flex items-center justify-center font-tech font-bold text-midnight text-xl">A</div>
              <span className="font-heading italic text-4xl tracking-tighter">ARENAPULSE</span>
            </div>
            <p className="text-white/50 text-sm leading-relaxed max-w-sm mb-10 font-sans">
              Experience the future of sports media. Real-time performance metrics, elite journalism, and global community access.
            </p>
            
            <form onSubmit={handleSubmit(onSubmit)} className="relative max-w-md group">
              <div className="flex flex-col gap-2">
                <div className="relative">
                  <input 
                    {...register('email')}
                    type="text" 
                    placeholder="ENTER YOUR EMAIL"
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 font-mono text-[10px] tracking-widest focus:outline-none focus:border-electric/50 transition-all placeholder:text-white/20"
                  />
                  <button 
                    disabled={isSubmitting}
                    className="absolute right-2 top-2 bottom-2 bg-electric text-midnight px-4 rounded-xl flex items-center justify-center hover:scale-105 active:scale-95 transition-all disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <div className="w-5 h-5 border-2 border-midnight/30 border-t-midnight rounded-full animate-spin" />
                    ) : (
                      <Send className="w-4 h-4" />
                    )}
                  </button>
                </div>
                {errors.email && (
                  <p className="text-red-500 font-mono text-[9px] uppercase tracking-widest ml-2">{errors.email.message}</p>
                )}
              </div>
            </form>
          </div>

          {/* Links Grid */}
          <div className="lg:col-span-7 grid grid-cols-2 md:grid-cols-3 gap-12">
            <FooterLinkGroup title="PLATFORM" links={[
              { name: 'Live Matches', href: '/matches' },
              { name: 'News Feed', href: '/news' },
              { name: 'Team Rankings', href: '/teams' },
              { name: 'Player Stats', href: '/stats' },
            ]} />
            <FooterLinkGroup title="COMPANY" links={[
              { name: 'About Us', href: '/about' },
              { name: 'Editorial Board', href: '/editorial' },
              { name: 'Brand Assets', href: '/brand' },
              { name: 'Contact', href: '/contact' },
            ]} />
            <FooterLinkGroup title="LEGAL" links={[
              { name: 'Privacy Policy', href: '/privacy' },
              { name: 'Terms of Service', href: '/terms' },
              { name: 'Cookie Policy', href: '/cookies' },
              { name: 'Copyright', href: '/copyright' },
            ]} />
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center pt-12 border-t border-white/5 gap-8">
          <div className="flex items-center gap-6">
            <SocialLink icon={<Twitter className="w-5 h-5" />} />
            <SocialLink icon={<Instagram className="w-5 h-5" />} />
            <SocialLink icon={<Youtube className="w-5 h-5" />} />
            <SocialLink icon={<Github className="w-5 h-5" />} />
          </div>
          <div className="flex items-center gap-2 text-[10px] font-mono text-white/20 uppercase tracking-[0.2em]">
            <span>© 2026 ARENAPULSE INC.</span>
            <span className="hidden sm:block">•</span>
            <span className="hidden sm:block">DESIGNED FOR ELITE PERFORMANCE</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterLinkGroup({ title, links }: { title: string; links: { name: string; href: string }[] }) {
  return (
    <div className="flex flex-col gap-6">
      <h4 className="text-[10px] font-tech text-white/30 uppercase tracking-[0.4em]">{title}</h4>
      <div className="flex flex-col gap-4">
        {links.map((link) => (
          <a 
            key={link.name} 
            href={link.href}
            className="text-white/50 hover:text-electric text-sm transition-colors flex items-center justify-between group"
          >
            {link.name}
            <ArrowRight className="w-3 h-3 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-electric" />
          </a>
        ))}
      </div>
    </div>
  );
}

function SocialLink({ icon }: { icon: React.ReactNode }) {
  return (
    <a href="#" className="p-3 bg-white/5 border border-white/10 rounded-xl text-white/40 hover:text-electric hover:bg-white/10 hover:border-electric/30 transition-all">
      {icon}
    </a>
  );
}
