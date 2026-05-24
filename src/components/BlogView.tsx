import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BookOpen, Calendar, Clock, Sliders, ArrowLeft, ChevronRight, Share2, Heart, Flame } from 'lucide-react';
import { BlogArticle } from '../types';
import { BLOGS } from '../data';

export default function BlogView() {
  const [activeCategory, setActiveCategory] = useState<'all' | 'nutrition' | 'training' | 'lifestyle' | 'technology'>('all');
  const [activeArticle, setActiveArticle] = useState<BlogArticle | null>(null);
  const [readingProgress, setReadingProgress] = useState(0);

  // Filter articles
  const filteredArticles = BLOGS.filter((art) => {
    if (activeCategory === 'all') return true;
    return art.category === activeCategory;
  });

  const featuredArticle = BLOGS[0];

  // Reading progress computation
  useEffect(() => {
    if (!activeArticle) {
      setReadingProgress(0);
      return;
    }

    const handleScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0) {
        const scrolled = (window.scrollY / docHeight) * 100;
        setReadingProgress(Math.min(100, Math.max(0, scrolled)));
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [activeArticle]);

  return (
    <div className="w-full relative overflow-hidden bg-luxury-black text-white py-32 px-4 md:px-8 selection:bg-electric-blue selection:text-black">
      {/* Background neon elements */}
      <div className="absolute top-[15%] left-[-15%] h-[400px] w-[400px] rounded-full bg-electric-blue/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[25%] right-[-15%] h-[500px] w-[500px] rounded-full bg-neon-purple/5 blur-[120px] pointer-events-none" />

      {/* TOP SCROLL NEON PROGRESS BAR (When reading active article) */}
      {activeArticle && (
        <div className="fixed top-0 left-0 right-0 h-1 bg-white/10 z-50">
          <motion.div
            className="h-full bg-gradient-to-r from-electric-blue via-neon-purple to-neon-pink shadow-[0_0_8px_#00F0FF]"
            style={{ width: `${readingProgress}%` }}
          />
        </div>
      )}

      <div className="max-w-6xl mx-auto flex flex-col gap-12 relative z-10 text-left">
        
        {/* BACK TO GRID BUTTON (When viewing single book) */}
        {activeArticle ? (
          <div>
            <button
              onClick={() => setActiveArticle(null)}
              className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/10 hover:border-electric-blue text-xs font-bold uppercase tracking-widest text-gray-400 hover:text-white transition-all bg-white/3 cursor-pointer mb-8"
            >
              <ArrowLeft className="h-4.5 w-4.5 group-hover:-translate-x-1 transition-transform text-electric-blue" />
              Back to Catalog Chronicles
            </button>

            {/* EXPANDED FULL BODY POST */}
            <article className="max-w-3xl mx-auto flex flex-col gap-6">
              <div className="flex items-center gap-1.5 text-[#FF007A]">
                <Flame className="h-4.5 w-4.5 text-glow" />
                <span className="font-mono text-xs uppercase tracking-widest font-bold">{activeArticle.category} PROTOCOLS</span>
              </div>

              <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold uppercase tracking-tight text-white leading-tight mt-1">
                {activeArticle.title}
              </h1>

              {/* Author header */}
              <div className="flex flex-wrap items-center gap-4 py-4 border-y border-white/5 text-xs text-gray-400 mt-2">
                <img
                  src={activeArticle.author.avatar}
                  alt={activeArticle.author.name}
                  className="h-9 w-9 rounded-full object-cover border border-[#00F0FF]/33"
                />
                <div>
                  <span className="text-white font-bold block uppercase">{activeArticle.author.name}</span>
                  <span className="text-[10px] block">{activeArticle.author.role}</span>
                </div>
                <div className="w-[1px] h-4 bg-white/10 hidden sm:block" />
                <div className="flex gap-4 items-center">
                  <span className="font-mono">{activeArticle.publishedAt}</span>
                  <span className="font-mono text-[10px] bg-white/5 py-1 px-3 rounded-full border border-white/10">{activeArticle.readTime}</span>
                </div>
              </div>

              {/* Cover Image */}
              <div className="h-96 w-full rounded-3xl overflow-hidden mt-4 border border-white/10">
                <img
                  src={activeArticle.image}
                  alt={activeArticle.title}
                  className="h-full w-full object-cover"
                />
              </div>

              {/* True Rich markdown text content block representation */}
              <div className="text-gray-350 text-sm md:text-base leading-relaxed mt-6 flex flex-col gap-6 whitespace-pre-line text-justify selection:bg-purple-900">
                {activeArticle.content}
              </div>

              {/* Action buttons */}
              <div className="flex gap-3 justify-start pt-8 border-t border-white/5 mt-8">
                <button
                  onClick={() => alert("Chronicle liked! Added to private molecular dashboard indexes.")}
                  className="inline-flex gap-2 items-center bg-white/5 border border-white/10 py-2.5 px-6 rounded-full text-xs font-bold uppercase tracking-wider text-gray-400 hover:text-white cursor-pointer"
                >
                  <Heart className="h-4 w-4 text-neon-pink fill-none" /> Like Protocol
                </button>
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(window.location.href);
                    alert("Coordinate link shared to clipboard.");
                  }}
                  className="inline-flex gap-2 items-center bg-white/5 border border-white/10 py-2.5 px-6 rounded-full text-xs font-bold uppercase tracking-wider text-gray-400 hover:text-white cursor-pointer"
                >
                  <Share2 className="h-4 w-4 text-electric-blue" /> Share Link
                </button>
              </div>

            </article>
          </div>
        ) : (
          /* NATIVE BLOG VIEW GRID BOARD */
          <div className="flex flex-col gap-12">
            {/* Header text */}
            <div className="text-center flex flex-col items-center gap-1">
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-electric-blue/30 bg-electric-blue/5 text-xs text-electric-blue tracking-widest font-mono uppercase">
                <BookOpen className="h-3.5 w-3.5" /> CHRONICLE REVIEWS
              </div>
              <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold uppercase tracking-tight text-white leading-none mt-2">
                THE PHYSICAL <span className="inline-block pr-3 pl-1 bg-gradient-to-r from-electric-blue via-neon-purple to-neon-pink bg-clip-text text-transparent italic">JOURNAL</span>
              </h1>
              <p className="text-gray-400 text-sm max-w-lg mt-3 text-center">
                Access expert peer-reviewed studies regarding joint acceleration physics, metabolic recovery, and molecular nutrition.
              </p>
            </div>

            {/* FEATURED ARTICLES HERO */}
            <div
              onClick={() => setActiveArticle(featuredArticle)}
              className="group bento-featured rounded-3xl overflow-hidden border border-white/10 bg-gradient-to-tr from-white/3 via-transparent to-transparent grid grid-cols-1 lg:grid-cols-12 cursor-pointer relative"
            >
              {/* Photo */}
              <div className="lg:col-span-7 h-72 lg:h-96 overflow-hidden relative">
                <img
                  src={featuredArticle.image}
                  alt={featuredArticle.title}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent to-luxury-navy/90 hidden lg:block" />
                <div className="absolute inset-0 bg-gradient-to-t from-luxury-navy via-transparent to-transparent lg:hidden" />
              </div>

              {/* Text content details inside hero */}
              <div className="lg:col-span-5 p-6 md:p-8 flex flex-col justify-between text-left relative z-10 bg-luxury-navy/40 lg:bg-transparent">
                <div>
                  <span className="font-mono text-[9px] uppercase tracking-widest text-[#00F0FF] block">FEATURE LAB SPECIFICATION</span>
                  
                  <h3 className="font-display text-xl md:text-2xl font-black text-white uppercase tracking-tight mt-2.5 leading-snug group-hover:text-glow-blue transition-colors">
                    {featuredArticle.title}
                  </h3>

                  <p className="text-gray-400 text-xs mt-3.5 leading-relaxed">
                    {featuredArticle.excerpt}
                  </p>
                </div>

                <div className="flex items-center justify-between border-t border-white/5 pt-4 mt-6">
                  <div className="flex gap-2 items-center">
                    <img
                      src={featuredArticle.author.avatar}
                      alt={featuredArticle.author.name}
                      className="h-8 w-8 rounded-full object-cover border border-electric-blue"
                    />
                    <div>
                      <span className="text-white font-mono text-[9px] uppercase font-bold block">{featuredArticle.author.name}</span>
                      <span className="text-gray-500 text-[8px] block">{featuredArticle.author.role}</span>
                    </div>
                  </div>
                  <span className="text-[#BD00FF] font-display text-[10px] uppercase font-bold tracking-widest flex items-center gap-1 group-hover:text-neon-pink transition-colors">Read Study <ChevronRight className="h-3.5 w-3.5" /></span>
                </div>
              </div>
            </div>

            {/* SEPARATOR FILTERS */}
            <div className="flex flex-wrap gap-2.5 justify-center mt-6 border-b border-white/5 pb-6">
              {(['all', 'training', 'lifestyle', 'nutrition', 'technology'] as const).map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4.5 py-2 rounded-full font-display text-xs font-bold uppercase tracking-wider border transition-all cursor-pointer ${
                    activeCategory === cat
                      ? 'border-[#00F0FF] bg-[#00F0FF]/15 text-white'
                      : 'border-white/5 bg-white/2 text-gray-400 hover:border-white/10 hover:text-white'
                  }`}
                >
                  {cat === 'all' ? 'All Channels' : cat}
                </button>
              ))}
            </div>

            {/* CHRONICLES LIST GRID */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
              {filteredArticles.map((art) => (
                <motion.div
                  key={art.id}
                  whileHover={{ y: -6 }}
                  onClick={() => setActiveArticle(art)}
                  className="group rounded-3xl glassmorphism bg-white/1.5 border border-white/5 overflow-hidden flex flex-col justify-between cursor-pointer"
                >
                  {/* Photo cover */}
                  <div className="h-48 overflow-hidden relative">
                    <img
                      src={art.image}
                      alt={art.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute top-4 left-4 inline-flex items-center p-1.5 bg-black/60 border border-white/10 text-[9px] font-mono tracking-widest text-white rounded uppercase font-bold">
                      {art.category}
                    </div>
                  </div>

                  {/* Body content */}
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <span className="font-mono text-[9px] text-gray-500 uppercase block tracking-wider">{art.publishedAt}</span>
                      <h4 className="font-display text-base font-bold text-white uppercase tracking-tight mt-1.5 leading-snug group-hover:text-glow-blue transition-colors">
                        {art.title}
                      </h4>
                      <p className="text-gray-400 text-xs mt-3 leading-relaxed line-clamp-3">
                        {art.excerpt}
                      </p>
                    </div>

                    <div className="flex items-center justify-between border-t border-white/5 pt-4 mt-6 text-xs text-gray-400 font-mono">
                      <span>{art.readTime}</span>
                      <span className="text-electric-blue text-[9px] uppercase font-bold tracking-widest flex items-center gap-1 group-hover:text-white transition-colors">Read Paper <ChevronRight className="h-3 w-3" /></span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

          </div>
        )}

      </div>
    </div>
  );
}
