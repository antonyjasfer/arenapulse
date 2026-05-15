import React, { useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { useParams, useNavigate } from 'react-router-dom';
import { Share2, Twitter, Facebook, Link as LinkIcon, ArrowLeft, Clock, Calendar, ChevronRight } from 'lucide-react';
import { MOCK_ARTICLES, Article } from '../lib/data/mock-articles';
import { cn } from '../lib/utils/design';
import { ArticleCard } from '../components/article-card';

export default function ArticleDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [article, setArticle] = useState<Article | null>(null);
  const { scrollY } = useScroll();

  useEffect(() => {
    const found = MOCK_ARTICLES.find(a => a.slug === slug);
    if (found) {
      setArticle(found);
      window.scrollTo(0, 0);
    }
  }, [slug]);

  const y = useTransform(scrollY, [0, 500], [0, 200]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  if (!article) return null;

  const relatedArticles = MOCK_ARTICLES
    .filter(a => a.category === article.category && a.id !== article.id)
    .slice(0, 3);

  return (
    <div className="min-h-screen bg-midnight text-stadium-white overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative h-[70vh] md:h-[80vh] w-full overflow-hidden">
        <motion.div style={{ y }} className="absolute inset-0 w-full h-full">
           <img src={article.coverImage} className="w-full h-full object-cover" alt={article.title} />
           <div className="absolute inset-0 bg-gradient-to-t from-midnight via-midnight/40 to-transparent" />
        </motion.div>

        <div className="absolute inset-0 z-10 flex items-end pb-20 px-6">
          <div className="max-w-7xl mx-auto w-full">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col items-start"
            >
              <button 
                onClick={() => navigate('/news')}
                className="flex items-center gap-2 text-electric font-mono text-[10px] uppercase tracking-[0.4em] mb-8 group"
              >
                <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" /> Back to Intelligence
              </button>
              
              <span className="bg-electric text-midnight px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest mb-8">
                {article.category}
              </span>
              
              <h1 className="font-heading italic text-5xl md:text-8xl uppercase tracking-tighter leading-[0.9] max-w-4xl mb-8">
                {article.title}
              </h1>

              <div className="flex flex-wrap items-center gap-8 text-white/40 text-[10px] font-mono uppercase tracking-widest">
                 <div className="flex items-center gap-2">
                   <img src={article.author.avatar} className="w-8 h-8 rounded-full border border-white/10" />
                   <span className="text-white">BY {article.author.name}</span>
                 </div>
                 <div className="flex items-center gap-2">
                   <Calendar className="w-4 h-4" /> {article.date}
                 </div>
                 <div className="flex items-center gap-2">
                   <Clock className="w-4 h-4" /> {article.readTime} READ
                 </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-24 px-6 relative z-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16">
          
          {/* Article Body */}
          <div className="lg:col-span-8">
             <div 
               className="prose prose-invert prose-electric max-w-none 
                          prose-p:text-white/70 prose-p:text-lg prose-p:leading-relaxed prose-p:mb-8
                          prose-headings:font-heading prose-headings:italic prose-headings:uppercase prose-headings:tracking-tight
                          prose-blockquote:border-l-4 prose-blockquote:border-electric prose-blockquote:bg-white/5 prose-blockquote:p-8 prose-blockquote:rounded-r-3xl prose-blockquote:italic prose-blockquote:text-xl
                          "
               dangerouslySetInnerHTML={{ __html: article.content }}
             />

             {/* Author Card */}
             <div className="mt-20 glass p-10 rounded-[3rem] flex flex-col md:flex-row gap-10 border border-white/5">
                <img src={article.author.avatar} className="w-24 h-24 rounded-2xl object-cover border border-white/10" />
                <div>
                   <h4 className="font-heading italic text-3xl mb-2 uppercase">{article.author.name}</h4>
                   <p className="text-electric text-[10px] font-mono uppercase tracking-widest mb-4">{article.author.role}</p>
                   <p className="text-white/50 text-sm leading-relaxed mb-6">{article.author.bio}</p>
                   <div className="flex gap-4">
                      <button className="p-3 bg-white/5 rounded-xl hover:bg-electric hover:text-midnight transition-all"><Twitter className="w-4 h-4" /></button>
                      <button className="p-3 bg-white/5 rounded-xl hover:bg-electric hover:text-midnight transition-all"><Facebook className="w-4 h-4" /></button>
                      <button className="p-3 bg-white/5 rounded-xl hover:bg-electric hover:text-midnight transition-all"><LinkIcon className="w-4 h-4" /></button>
                   </div>
                </div>
             </div>
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-4 space-y-12">
             {/* Share Box */}
             <div className="glass p-8 rounded-[2rem] border border-white/5">
                <h5 className="font-tech text-white/40 text-[10px] uppercase tracking-[0.4em] mb-6 flex items-center gap-2">
                  <Share2 className="w-4 h-4" /> Spread Perspective
                </h5>
                <div className="grid grid-cols-2 gap-4">
                   <button className="flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 py-4 rounded-xl transition-all border border-white/5">
                      <Twitter className="w-4 h-4" /> <span className="font-mono text-[9px] uppercase tracking-widest">X / Twitter</span>
                   </button>
                   <button className="flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 py-4 rounded-xl transition-all border border-white/5">
                      <Facebook className="w-4 h-4" /> <span className="font-mono text-[9px] uppercase tracking-widest">Facebook</span>
                   </button>
                </div>
             </div>

             {/* Related Articles */}
             <div>
                <h5 className="font-tech text-white/40 text-[10px] uppercase tracking-[0.4em] mb-8">Related Intelligence</h5>
                <div className="space-y-8">
                   {relatedArticles.map(a => (
                     <div key={a.id} className="group cursor-pointer">
                        <div className="aspect-video rounded-2xl overflow-hidden mb-4">
                           <img src={a.coverImage} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                        </div>
                        <h6 className="font-heading italic text-xl uppercase leading-none group-hover:text-electric transition-colors mb-2">{a.title}</h6>
                        <span className="text-[9px] font-mono text-white/20 uppercase tracking-widest">{a.date}</span>
                     </div>
                   ))}
                </div>
             </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
