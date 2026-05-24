import { useState, useEffect } from 'react';
import { Menu, X, Flame, ShieldAlert, Award } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Page } from '../types';

interface NavbarProps {
  currentPage: Page;
  setCurrentPage: (page: Page) => void;
  onJoinClick: () => void;
}

const NAV_ITEMS: { id: Page; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'programs', label: 'Programs' },
  { id: 'trainers', label: 'Trainers' },
  { id: 'membership', label: 'Membership' },
  { id: 'transformations', label: 'Transformations' },
  { id: 'blog', label: 'Blog' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar({ currentPage, setCurrentPage, onJoinClick }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 z-40 w-full transition-all duration-500 py-6 px-4 md:px-8">
      {/* Running gradient glow container */}
      <motion.div
        animate={{
          y: isScrolled ? -4 : 0,
          maxWidth: isScrolled ? '1100px' : '1400px',
        }}
        transition={{ type: 'spring', stiffness: 120, damping: 20 }}
        className="mx-auto flex h-16 items-center justify-between rounded-full px-6 glassmorphism transition-all md:px-10 relative overflow-hidden"
        style={{
          boxShadow: isScrolled
            ? '0 10px 30px -10px rgba(0, 240, 255, 0.25), inset 0 1px 1px rgba(255,255,255,0.1)'
            : '0 4px 20px -5px rgba(0,0,0,0.5)',
          border: '1px solid rgba(255, 255, 255, 0.08)',
        }}
      >
        {/* Apple Vision Pro Ambient Subtle Reflection Sweep */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-full">
          {/* Subtle slow horizontal shimmer */}
          <div className="absolute top-0 -left-[100%] w-[50%] h-full bg-gradient-to-r from-transparent via-white/[0.04] to-transparent"
               style={{
                 animation: 'nav-sheen 8s cubic-bezier(0.25, 1, 0.5, 1) infinite',
               }}
          />
          {/* A soft, luxurious top-edge border light trail */}
          <div className="absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#00F0FF]/25 to-transparent opacity-80" />
        </div>

        {/* Global Keyframes for expensive premium aesthetic */}
        <style dangerouslySetInnerHTML={{ __html: `
          @keyframes nav-sheen {
            0% { left: -150%; }
            40% { left: 150%; }
            100% { left: 150%; }
          }
        `}} />

        {/* LOGO */}
        <div 
          onClick={() => setCurrentPage('home')} 
          className="flex items-center gap-2 cursor-pointer group select-none relative z-10"
        >
          <div className="relative flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-electric-blue to-neon-purple p-0.5 transition-transform duration-300 group-hover:scale-110">
            <div className="flex h-full w-full items-center justify-center rounded-[6px] bg-luxury-black">
              <Flame className="h-5 w-5 text-electric-blue animate-pulse group-hover:text-neon-pink transition-colors duration-300" />
            </div>
            {/* Logo shadow pulse */}
            <div className="absolute -inset-1 blur-md bg-electric-blue/30 rounded-lg -z-10 group-hover:bg-electric-blue/50 transition-all duration-300" />
          </div>
          <span className="font-display text-xl font-bold tracking-wider text-white uppercase sm:block">
            Iron<span className="bg-gradient-to-r from-electric-blue to-neon-purple bg-clip-text text-transparent">Pulse</span>
          </span>
        </div>

        {/* DESKTOP NAV ITEMS */}
        <nav className="hidden lg:flex items-center gap-1.5 relative z-10">
          {NAV_ITEMS.map((item, index) => {
            const isActive = currentPage === item.id;
            return (
              <div
                key={item.id}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                className="relative"
              >
                <button
                  onClick={() => {
                    setCurrentPage(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`relative px-4 py-2 font-display text-xs font-semibold tracking-wide uppercase transition-all duration-300 hover:text-white ${
                    isActive
                      ? 'text-electric-blue text-glow-blue'
                      : 'text-gray-400'
                  }`}
                >
                  <span className="relative z-10">{item.label}</span>
                  
                  {/* Active bar glow bottom */}
                  {isActive && (
                    <motion.div
                      layoutId="activeTabUnderline"
                      className="absolute bottom-0 left-4 right-4 h-0.5 bg-gradient-to-r from-electric-blue to-neon-purple shadow-[0_0_8px_#00F0FF]"
                    />
                  )}
                </button>

                {/* Hover Slider Glow Background */}
                <AnimatePresence>
                  {hoveredIndex === index && !isActive && (
                    <motion.div
                      layoutId="hoverNavHighlight"
                      className="absolute inset-0 rounded-full bg-white/5 -z-10"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.15 }}
                    />
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </nav>

        {/* CTA JOIN NOW BUTTON - Desktop */}
        <div className="hidden lg:flex items-center gap-4 relative z-10">
          <button
            onClick={onJoinClick}
            className="group relative flex h-10 items-center justify-center overflow-hidden rounded-full px-6 font-display text-xs font-semibold uppercase tracking-wider text-white bg-gradient-to-r from-electric-blue via-neon-purple to-neon-pink shadow-[0_0_20px_rgba(0,240,255,0.4)] transition-all duration-300 hover:scale-105 active:scale-95"
          >
            {/* Sliding lighting sheen */}
            <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-1000 group-hover:translate-x-full" />
            <span className="relative flex items-center gap-1">
              Join Now <Flame className="h-3.5 w-3.5" />
            </span>
            {/* Radial pulsing aura behind */}
            <span className="absolute -inset-1 -z-10 rounded-full bg-gradient-to-r from-electric-blue to-neon-purple opacity-30 blur-md group-hover:opacity-75 transition-opacity" />
          </button>
        </div>

        {/* MOBILE TOGGLE */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 hover:border-electric-blue/50 text-white lg:hidden cursor-pointer bg-white/5 backdrop-blur-md relative z-20"
        >
          {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </motion.div>

      {/* MOBILE DRAWER */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-x-4 top-24 z-30 lg:hidden p-6 rounded-3xl glassmorphism border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.8)]"
          >
            <div className="flex flex-col gap-3">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setCurrentPage(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full py-2.5 rounded-xl text-left font-display text-sm font-semibold tracking-wider uppercase transition-colors px-4 ${
                    currentPage === item.id
                      ? 'bg-gradient-to-r from-electric-blue/20 to-neon-purple/20 border-l-2 border-electric-blue text-white shadow-[0_0_15px_rgba(0,240,255,0.1)]'
                      : 'text-gray-400 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              ))}

              <hr className="border-white/10 my-2" />

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onJoinClick();
                }}
                className="w-full py-3.5 rounded-full font-display text-sm font-semibold tracking-wider uppercase text-white bg-gradient-to-r from-electric-blue to-neon-purple hover:from-neon-purple hover:to-neon-pink shadow-[0_4px_15px_rgba(0,240,255,0.3)] transition-all flex items-center justify-center gap-2"
              >
                Join Membership <Flame className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
