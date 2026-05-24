import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Flame, Clock, Dumbbell, Award, Sliders, ChevronRight, CheckSquare, Sparkles, X, ChevronLeft, MapPin } from 'lucide-react';
import { Program } from '../types';
import { PROGRAMS } from '../data';

export default function ProgramsView() {
  const [activeCategory, setActiveCategory] = useState<'all' | 'strength' | 'cardio' | 'mind-body' | 'specialized'>('all');
  const [selectedProgram, setSelectedProgram] = useState<Program | null>(null);
  const [bookedProgramId, setBookedProgramId] = useState<string | null>(null);

  const scrollContainerRef = useRef<HTMLDivElement | null>(null);

  // MANAGE GESTURE SCROLLING EVENT FALLBACK FOR HIGH-RESOLUTION TRACKPAD AND MOUSE WHEELS
  useEffect(() => {
    const el = scrollContainerRef.current;
    if (!el || !selectedProgram) return;

    const handleWheel = (e: WheelEvent) => {
      e.stopPropagation();

      const isScrollable = el.scrollHeight > el.clientHeight;
      if (!isScrollable) return;

      const delta = e.deltaY;
      el.scrollTop += delta;

      const isDown = delta > 0;
      const hasRoom = isDown 
        ? el.scrollTop < el.scrollHeight - el.clientHeight - 1
        : el.scrollTop > 1;

      if (hasRoom) {
        e.preventDefault();
      }
    };

    el.addEventListener('wheel', handleWheel, { passive: false });
    return () => {
      el.removeEventListener('wheel', handleWheel);
    };
  }, [selectedProgram]);

  useEffect(() => {
    if (!selectedProgram) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProgram(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    // Stop Lenis global smooth-scrolling if it exists
    const globalLenis = (window as any).lenis;
    if (globalLenis && typeof globalLenis.stop === 'function') {
      globalLenis.stop();
    }

    // Lock document body scroll
    const originalStyle = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = originalStyle;
      const currentLenis = (window as any).lenis;
      if (currentLenis && typeof currentLenis.start === 'function') {
        currentLenis.start();
      }
    };
  }, [selectedProgram]);

  // Filter logic
  const filteredPrograms = PROGRAMS.filter((p) => {
    if (activeCategory === 'all') return true;
    return p.category === activeCategory;
  });

  const handleBookingSubmit = (id: string) => {
    setBookedProgramId(id);
    setTimeout(() => {
      setBookedProgramId(null);
      setSelectedProgram(null);
      alert("Reservation Primed! Your biometric credentials have synced to the active studio rig.");
    }, 1200);
  };

  return (
    <div className="w-full relative overflow-hidden bg-luxury-black text-white py-32 px-4 md:px-8 selection:bg-electric-blue selection:text-black">
      {/* Background radial overlays */}
      <div className="absolute top-[10%] left-[-15%] h-[500px] w-[500px] rounded-full bg-electric-blue/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[-15%] h-[600px] w-[600px] rounded-full bg-neon-purple/5 blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto flex flex-col gap-12 relative z-10">
        
        {/* HEADER */}
        <div className="text-center flex flex-col items-center gap-1">
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-neon-purple/30 bg-neon-purple/5 text-xs text-neon-purple tracking-widest font-mono uppercase">
            <Sliders className="h-3.5 w-3.5" /> DYNAMIC SELECTION
          </div>
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold uppercase tracking-tight text-white leading-none mt-2">
            THE PERFORMANCE <span className="bg-gradient-to-r from-electric-blue via-neon-purple to-neon-pink bg-clip-text text-transparent">CATALOG</span>
          </h1>
          <p className="text-gray-400 text-sm max-w-lg mt-3 text-center">
            Deploy scientific progression matrices designed to break limits, optimize lipid burning, and structural volume.
          </p>
        </div>

        {/* CATEGORY FILTER SELECTOR */}
        <div className="flex flex-wrap items-center justify-center gap-2 border-b border-white/5 pb-6">
          {(['all', 'strength', 'cardio', 'mind-body', 'specialized'] as const).map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2.5 rounded-full font-display text-xs font-bold uppercase tracking-widest border transition-all cursor-pointer ${
                  isActive
                    ? 'border-electric-blue bg-electric-blue/10 text-white shadow-[0_0_15px_rgba(0,240,255,0.15)] font-extrabold'
                    : 'border-white/5 bg-white/3 text-gray-400 hover:border-white/10 hover:text-white'
                }`}
              >
                {cat === 'all' ? 'All Matrices' : cat}
              </button>
            );
          })}
        </div>

        {/* PROGRAMS CATALOG BOARDS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-left mt-4">
          <AnimatePresence mode="popLayout">
            {filteredPrograms.map((pm) => (
              <motion.div
                key={pm.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                whileHover={{ y: -6 }}
                className="group relative h-[420px] rounded-3xl overflow-hidden border border-white/5 flex flex-col justify-end p-6 bg-luxury-navy/40"
              >
                {/* Image overlay backdrop */}
                <div className="absolute inset-0 z-0">
                  <img
                    src={pm.image}
                    alt={pm.title}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.08] brightness-[0.4]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-luxury-black/60 to-transparent" />
                </div>

                {/* Tags inside card top */}
                <div className="absolute top-5 left-5 right-5 flex justify-between items-center z-10 pointer-events-none">
                  <span className="px-2.5 py-1 rounded bg-black/60 text-white border border-white/10 font-mono text-[9px] uppercase tracking-wider">
                    {pm.category}
                  </span>
                  <span className="font-mono text-[10px] text-gray-400 font-bold bg-white/5 p-1 rounded backdrop-blur-md">
                    {pm.duration}
                  </span>
                </div>

                {/* Layout Content */}
                <div className="relative z-10 flex flex-col gap-2 mt-auto">
                  <span className="font-mono text-[9px] text-[#00F0FF] tracking-widest uppercase">
                    PROTOCOL INTENSITY ● {pm.intensity}
                  </span>
                  <h3 className="font-display text-2xl font-bold uppercase tracking-normal text-white group-hover:text-glow-blue transition-colors">
                    {pm.title}
                  </h3>
                  <p className="text-gray-400 text-xs line-clamp-2 mt-1 leading-relaxed">
                    {pm.description}
                  </p>

                  <div className="grid grid-cols-2 gap-2 mt-4 pt-4 border-t border-white/5">
                    <div>
                      <span className="text-gray-500 font-mono text-[9px] uppercase block">ENERGY CONSUMED</span>
                      <span className="text-white font-bold font-mono text-sm">{pm.caloriesBurn}</span>
                    </div>
                    <div>
                      <span className="text-gray-500 font-mono text-[9px] uppercase block block text-right">METRIC LEVEL</span>
                      <span className="text-neon-pink font-bold font-mono text-sm block text-right">Active</span>
                    </div>
                  </div>

                  <button
                    onClick={() => setSelectedProgram(pm)}
                    className="w-full pb-0.5 pt-3 text-center border-t border-white/5 group-hover:border-[#BD00FF] cursor-pointer"
                  >
                    <span className="font-display text-[10px] uppercase font-bold tracking-widest text-[#BD00FF] group-hover:text-[#FF007A] transition-colors inline-flex items-center gap-1.5 justify-center">
                      Examine Bio-Protocol <ChevronRight className="h-3 w-3 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* MOUNTED DYNAMIC DETAIL POPUP MODAL */}
        <AnimatePresence>
          {selectedProgram && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
              {/* Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedProgram(null)}
                className="absolute inset-0 bg-black/80 backdrop-blur-md"
              />

              {/* Box frame */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 30 }}
                className="relative w-full max-w-2xl max-h-[85vh] md:max-h-[90vh] rounded-3xl glassmorphism border border-cyan-400/35 bg-luxury-navy/95 shadow-[0_0_50px_rgba(0,240,255,0.25)] z-10 flex flex-col overflow-hidden text-left"
                data-lenis-prevent="true"
              >
                {/* Close button */}
                <button
                  onClick={() => setSelectedProgram(null)}
                  className="absolute top-5 right-5 flex h-10 w-10 items-center justify-center rounded-full border border-white/10 hover:border-electric-blue/50 text-gray-400 hover:text-white transition-all bg-white/5 cursor-pointer z-20"
                >
                  <X className="h-5 w-5" />
                </button>

                {/* Scrollable Container */}
                <div 
                  ref={scrollContainerRef}
                  className="overflow-y-auto premium-scrollbar p-6 md:p-8 flex-1"
                  data-lenis-prevent="true"
                  style={{
                    overscrollBehavior: 'contain',
                    WebkitOverflowScrolling: 'touch'
                  }}
                >
                  {/* Sub-header index */}
                <div className="flex items-center gap-1.5 mb-2 text-glow-blue">
                  <Flame className="h-4.5 w-4.5 text-electric-blue animate-pulse" />
                  <span className="font-mono text-xs uppercase tracking-widest text-electric-blue">HOLOGRAPHIC DIAGNOSTICS CODE</span>
                </div>

                <h3 className="font-display text-2xl md:text-3xl font-extrabold uppercase text-white leading-tight">
                  {selectedProgram.title}
                </h3>
                
                <p className="text-gray-400 text-sm mt-3 leading-relaxed">
                  {selectedProgram.longDescription}
                </p>

                {/* Meta details */}
                <div className="grid grid-cols-3 gap-4 my-6 py-4 border-y border-white/5 font-mono text-xs">
                  <div>
                    <span className="text-gray-500 uppercase block tracking-wider text-[9px]">DIAGNOSTIC TIME</span>
                    <span className="text-white font-bold tracking-tight text-sm mt-0.5 block">{selectedProgram.duration}</span>
                  </div>
                  <div>
                    <span className="text-gray-500 uppercase block tracking-wider text-[9px]">LIPIDS CLEARANCE</span>
                    <span className="text-electric-blue font-bold tracking-tight text-sm mt-0.5 block">{selectedProgram.caloriesBurn}</span>
                  </div>
                  <div>
                    <span className="text-gray-500 uppercase block tracking-wider text-[9px]">STIMULATION INTENSITY</span>
                    <span className="text-neon-pink font-bold tracking-tight text-sm mt-0.5 block">{selectedProgram.intensity}</span>
                  </div>
                </div>

                {/* Features List checklist */}
                <div className="flex flex-col gap-2.5">
                  <span className="font-mono text-[9px] text-[#39FF14] uppercase tracking-widest font-bold">METRIC REGISTRATION INCLUSIONS:</span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mt-1">
                    {selectedProgram.features.map((fea, i) => (
                      <div key={i} className="flex gap-2 items-center text-xs text-gray-300">
                        <span className="h-2 w-2 rounded-full bg-emerald-400 inline-block shadow-[0_0_5px_#34D399]" />
                        <span>{fea}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Actions Reservation */}
                <div className="mt-8 flex flex-col sm:flex-row gap-4 items-center">
                  <button
                    onClick={() => handleBookingSubmit(selectedProgram.id)}
                    disabled={!!bookedProgramId}
                    className="w-full sm:flex-1 py-4 rounded-xl font-display text-xs font-bold uppercase tracking-widest text-black bg-gradient-to-r from-electric-blue to-neon-purple hover:from-white hover:to-white hover:text-black transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-[0_0_15px_rgba(0,240,255,0.3)]"
                  >
                    {bookedProgramId ? (
                      <span className="flex items-center gap-2">Syncing Quantum Board...</span>
                    ) : (
                      <span className="flex items-center gap-1.5">Configure Capsule Slot <Sparkles className="h-4 w-4" /></span>
                    )}
                  </button>
                  <button
                    onClick={() => setSelectedProgram(null)}
                    className="w-full sm:w-fit py-4 px-6 rounded-xl border border-white/10 hover:border-white text-xs font-bold uppercase tracking-widest transition-all cursor-pointer bg-white/3"
                  >
                    Back to Catalog
                  </button>
                </div>
                </div>

              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}
