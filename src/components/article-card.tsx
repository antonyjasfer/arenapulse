import React from 'react';
import { motion } from 'motion/react';
import { Clock, Calendar, ArrowRight } from 'lucide-react';
import { Article } from '../lib/data/mock-articles';
import { cn } from '../lib/utils/design';

interface ArticleCardProps {
  key?: React.Key;
  article: Article;
  isFeatured?: boolean;
}

export function ArticleCard({ article, isFeatured = false }: ArticleCardProps) {
  return (
    <motion.div
      whileHover={{ y: -10 }}
      className={cn(
        "group relative flex flex-col glass rounded-[2.5rem] overflow-hidden border border-white/5 transition-all duration-500 hover:shadow-[0_30px_60px_rgba(0,0,0,0.5)] hover:border-electric/20",
        isFeatured ? "md:flex-row h-[400px]" : "h-full"
      )}
    >
      {/* Image Section */}
      <div className={cn(
        "relative overflow-hidden",
        isFeatured ? "md:w-1/2 h-full" : "aspect-video"
      )}>
        <img 
          src={article.coverImage} 
          alt={article.title}
          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-midnight/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        
        {/* Category Tag */}
        <div className="absolute top-6 left-6 z-20">
          <span className="bg-electric text-midnight px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest shadow-xl">
            {article.category}
          </span>
        </div>
      </div>

      {/* Content Section */}
      <div className={cn(
        "flex flex-col p-8 md:p-10",
        isFeatured ? "md:w-1/2 justify-center" : "flex-1"
      )}>
        <div className="flex items-center gap-4 mb-4 text-white/40 text-[9px] font-mono uppercase tracking-widest">
           <div className="flex items-center gap-1.5">
             <Calendar className="w-3 h-3" /> {article.date}
           </div>
           <div className="flex items-center gap-1.5">
             <Clock className="w-3 h-3" /> {article.readTime}
           </div>
        </div>

        <h3 className={cn(
          "font-heading italic uppercase tracking-tighter mb-4 group-hover:text-electric transition-colors",
          isFeatured ? "text-4xl md:text-5xl lg:text-6xl leading-none" : "text-2xl md:text-3xl leading-tight"
        )}>
          {article.title}
        </h3>

        <p className="text-white/40 text-sm leading-relaxed mb-8 line-clamp-3 font-sans">
          {article.excerpt}
        </p>

        <div className="mt-auto">
          <a 
            href={`/news/${article.slug}`}
            className="inline-flex items-center gap-2 text-electric font-mono text-[10px] uppercase tracking-[0.2em] group/link"
          >
            Read Perspective 
            <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
          </a>
        </div>
      </div>
    </motion.div>
  );
}
