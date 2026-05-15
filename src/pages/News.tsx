import React, { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils/design';
import { useQuery } from '@tanstack/react-query';
import { api } from '../lib/api';
import { Newspaper, TrendingUp, Search, Calendar, Clock, ChevronRight, Filter } from 'lucide-react';
import { ArticleCard } from '../components/article-card';

export default function News() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const { data: articles = [], isLoading } = useQuery({
    queryKey: ['articles'],
    queryFn: () => api.articles.list(),
  });

  const filteredArticles = useMemo(() => {
    return articles.filter((article: any) => {
      const matchesCategory = selectedCategory === 'All' || article.category === selectedCategory;
      const matchesSearch = article.title.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [articles, selectedCategory, searchQuery]);

  const featuredArticle = filteredArticles[0];
  const trendingArticles = filteredArticles.slice(1, 4);
  const restArticles = filteredArticles.slice(4);

  return (
    <div className="min-h-screen bg-midnight text-stadium-white pt-12 pb-32 px-6">
      <div className="max-w-7xl mx-auto">
        {/* News Header */}
        <header className="mb-20 text-center flex flex-col items-center">
           <div className="flex items-center gap-3 mb-6 bg-white/5 px-6 py-2 rounded-full border border-white/10">
             <TrendingUp className="w-4 h-4 text-electric animate-pulse" />
             <span className="text-[10px] font-mono text-white/60 uppercase tracking-[0.4em]">Elite Journalism Hub</span>
           </div>
           <h1 className="font-heading italic text-7xl md:text-9xl uppercase tracking-tighter leading-none mb-8">
             THE <span className="text-electric">ARENAPULSE</span> <br /> PERSPECTIVE
           </h1>
           <div className="max-w-md w-full relative group">
              <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20 group-focus-within:text-electric transition-colors" />
              <input 
                type="text" 
                placeholder="SEARCH ANALYSIS & REPORTS" 
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-full pl-14 pr-6 py-4 font-mono text-[10px] tracking-widest focus:outline-none focus:border-electric transition-all"
              />
           </div>
        </header>

        {/* Featured Section */}
        {isLoading ? (
          <div className="mb-24 h-[500px] w-full rounded-[2.5rem] bg-white/5 animate-pulse" />
        ) : featuredArticle ? (
          <section className="mb-24">
             <div className="flex items-center gap-3 mb-10">
               <div className="w-1.5 h-1.5 bg-electric rounded-full" />
               <h2 className="text-[10px] font-tech text-white/40 uppercase tracking-[0.4em]">Feature Presentation</h2>
             </div>
             <ArticleCard article={featuredArticle} isFeatured />
          </section>
        ) : null}

        {/* Magazine Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
           {/* Trending Stack */}
           <div className="lg:col-span-1 flex flex-col gap-8">
              <div className="flex items-center gap-3 mb-2">
                <TrendingUp className="w-4 h-4 text-orange" />
                <h3 className="text-[10px] font-tech text-white/40 uppercase tracking-[0.4em]">Trending Now</h3>
              </div>
              
              {trendingArticles.map((article: any) => (
                <div key={article.id} className="group cursor-pointer">
                   <div className="flex gap-4 mb-4 items-center">
                      <span className="text-electric font-heading italic text-2xl">0{article.id}</span>
                      <div className="h-[1px] flex-1 bg-white/5 group-hover:bg-electric/20 transition-colors" />
                   </div>
                   <a href={`/news/${article.slug}`} className="font-heading italic text-xl uppercase leading-none group-hover:text-electric transition-colors block mb-2">
                     {article.title}
                   </a>
                   <div className="flex items-center gap-4 text-[9px] font-mono text-white/20 uppercase">
                     <span>{article.category}</span>
                     <span>•</span>
                     <span>{article.readTime}</span>
                   </div>
                </div>
              ))}
              
              <div className="mt-10 p-8 gradient-stadium rounded-[2rem] border border-white/5">
                 <h4 className="font-heading italic text-2xl mb-4">INSIDER REPORTS</h4>
                 <p className="text-white/40 text-xs mb-6">Get premium analysis delivered to your digital wallet weekly.</p>
                 <button className="w-full bg-white text-midnight py-3 rounded-full font-mono text-[9px] font-bold uppercase tracking-widest hover:bg-electric transition-colors">
                    Subscribe
                 </button>
              </div>
           </div>

           {/* Remaining Articles */}
           <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-8">
             {restArticles.map((article: any) => (
               <ArticleCard key={article.id} article={article} />
             ))}
           </div>
        </div>
      </div>
    </div>
  );
}
