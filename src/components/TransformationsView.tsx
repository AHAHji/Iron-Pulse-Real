import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Sliders, Play, ChevronRight, Eye, Flame, Trash } from 'lucide-react';
import { Transformation } from '../types';
import { TRANSFORMATIONS } from '../data';

export default function TransformationsView() {
  const [sliderIndex, setSliderIndex] = useState(0);
  const [sliderPosition, setSliderPosition] = useState(50); // 0-100 percentage
  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);

  const activeCase = TRANSFORMATIONS[sliderIndex];

  // Drag logic for before/after comparison
  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDragging.current) return;
    handleMove(e.clientX);
  };

  const handleTouchMove = (e: TouchEvent) => {
    if (!isDragging.current) return;
    if (e.touches.length > 0) {
      handleMove(e.touches[0].clientX);
    }
  };

  const handleMouseUp = () => {
    isDragging.current = false;
  };

  useEffect(() => {
    window.addEventListener('mouseup', handleMouseUp);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('touchend', handleMouseUp);
    window.addEventListener('touchmove', handleTouchMove);

    return () => {
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchend', handleMouseUp);
      window.removeEventListener('touchmove', handleTouchMove);
    };
  }, []);

  return (
    <div className="w-full relative overflow-hidden bg-luxury-black text-white py-32 px-4 md:px-8 selection:bg-electric-blue selection:text-black">
      {/* Background orbs */}
      <div className="absolute top-[20%] left-[-15%] h-[500px] w-[500px] rounded-full bg-electric-blue/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[-15%] h-[500px] w-[500px] rounded-full bg-neon-purple/5 blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto flex flex-col gap-16 relative z-10 text-left">
        
        {/* HEADER */}
        <div className="text-center flex flex-col items-center gap-1.5">
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-neon-purple/30 bg-neon-purple/5 text-xs text-neon-purple tracking-widest font-mono uppercase">
            <Sparkles className="h-3.5 w-3.5" /> VERIFIED HISTORIES
          </div>
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold uppercase tracking-tight text-white leading-none mt-2">
            PHYSICAL <span className="inline-block pr-3 pl-1 bg-gradient-to-r from-electric-blue via-neon-purple to-neon-pink bg-clip-text text-transparent italic">TRANSFORMATIONS</span>
          </h1>
          <p className="text-gray-400 text-sm max-w-lg mt-3 text-center">
            View authentic, raw physical changes tracked and monitored by clinical wellness diagnostics. Drag to compare.
          </p>
        </div>

        {/* 1. SLIDER COMPARISON MAIN HOIST BOARD */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* LEFT: SLIDER SELECTION DETAILS CAROUSEL AND BIO-COUNTERS */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="flex gap-2">
              {TRANSFORMATIONS.map((tr, idx) => (
                <button
                  key={tr.id}
                  onClick={() => {
                    setSliderIndex(idx);
                    setSliderPosition(50);
                  }}
                  className={`px-4 py-2 rounded-xl text-xs font-mono border uppercase tracking-wider transition-all cursor-pointer ${
                    sliderIndex === idx
                      ? 'border-electric-blue bg-electric-blue/10 text-white'
                      : 'border-white/5 bg-white/2 text-gray-400 hover:border-white/10 hover:text-white'
                  }`}
                >
                  CASE STUDY 0{idx + 1}
                </button>
              ))}
            </div>

            <div>
              <span className="font-mono text-[9px] uppercase tracking-widest text-gray-500 block">CLIENT IDENTIFICATION</span>
              <h2 className="font-display text-2xl md:text-3xl font-bold uppercase text-white mt-1.5">
                {activeCase.clientName} <span className="text-gray-500 font-normal">({activeCase.age} yrs)</span>
              </h2>

              <span className="inline-flex gap-1.5 items-center bg-[#39FF14]/10 border border-[#39FF14]/20 px-3.5 py-1 rounded-full text-[9px] text-[#39FF14] font-mono tracking-wider mt-3 uppercase font-bold">
                DIAGNOSIS ● {activeCase.achievement}
              </span>

              <p className="text-gray-400 text-xs leading-relaxed mt-4 leading-relaxed italic">
                "{activeCase.story}"
              </p>
            </div>

            {/* PROGRESS COUNTERS STATS */}
            <div className="grid grid-cols-2 gap-4 pt-6 border-t border-white/5 mt-2">
              {activeCase.weightLoss && (
                <div className="bg-white/3 border border-white/5 rounded-2xl p-4">
                  <span className="text-gray-500 font-mono text-[9px] uppercase block tracking-wider">LIPIDS DISCHARGED</span>
                  <span className="text-neon-pink font-display text-lg font-black block mt-1">{activeCase.weightLoss}</span>
                </div>
              )}
              {activeCase.muscleGained && (
                <div className="bg-white/3 border border-white/5 rounded-2xl p-4">
                  <span className="text-gray-500 font-mono text-[9px] uppercase block tracking-wider">MYOFASCIAL GAINED</span>
                  <span className="text-[#39FF14] font-display text-lg font-black block mt-1">{activeCase.muscleGained}</span>
                </div>
              )}
              <div className="bg-white/3 border border-white/5 rounded-2xl p-4 col-span-2 flex items-center justify-between">
                <div>
                  <span className="text-gray-500 font-mono text-[9px] uppercase block">DIAGNOSTIC TIME FRAME</span>
                  <span className="text-white font-display text-sm font-bold block mt-0.5">{activeCase.duration}</span>
                </div>
                <span className="text-xs text-gray-500 font-mono leading-none">SECURE ARCHIVE</span>
              </div>
            </div>
          </div>

          {/* RIGHT: THE INTERACTIVE DRAG DIVIDER COMPARER SLIDER BOARD */}
          <div className="lg:col-span-7 flex justify-center">
            <div
              ref={containerRef}
              onMouseDown={() => {
                isDragging.current = true;
              }}
              onTouchStart={() => {
                isDragging.current = true;
              }}
              className="relative w-full max-w-[480px] h-[480px] rounded-3xl overflow-hidden border border-white/10 select-none cursor-ew-resize shadow-[0_0_30px_rgba(0,0,0,0.8),0_0_20px_rgba(0,240,255,0.1)] group"
            >
              
              {/* BEFORE PHOTO (Always full container as backdrop) */}
              <div className="absolute inset-0 z-0">
                <img
                  src={activeCase.beforeImg}
                  alt="Before conditioning state"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover grayscale brightness-[0.7]"
                />
                {/* Before Label tag */}
                <span className="absolute bottom-5 left-5 bg-black/70 border border-white/10 text-white font-mono text-[10px] uppercase font-bold py-1.5 px-4 rounded-xl backdrop-blur-md">
                  BEFORE CAPSULE STAT
                </span>
              </div>

              {/* AFTER PHOTO (Clipped absolute container on top of before) */}
              <div
                className="absolute inset-y-0 left-0 overflow-hidden z-10 transition-shadow"
                style={{ width: `${sliderPosition}%` }}
              >
                {/* We multiply the width again to align absolute content nicely */}
                <div className="absolute inset-y-0 left-0 w-[480px] h-[480px]">
                  <img
                    src={activeCase.afterImg}
                    alt="After conditioning state"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover brightness-[0.9]"
                  />
                  {/* After Label tag */}
                  <span className="absolute bottom-5 left-5 bg-[#00F0FF]/15 border border-[#00F0FF]/30 text-white font-mono text-[10px] uppercase font-bold py-1.5 px-4 rounded-xl backdrop-blur-md">
                    AFTER SYSTEM ACTIVE
                  </span>
                </div>
              </div>

              {/* THE MECHANICAL DIVISION DIVIDER ELEMENT */}
              <div
                className="absolute inset-y-0 w-1 bg-gradient-to-b from-electric-blue via-neon-purple to-neon-pink z-20"
                style={{ left: `${sliderPosition}%` }}
              >
                {/* Glowing target circle controller */}
                <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 h-10 w-10 rounded-full bg-luxury-black border-2 border-white flex items-center justify-center text-white shadow-[0_0_15px_rgba(0,240,255,0.4)] hover:scale-110 active:scale-95 transition-transform">
                  <Sliders className="h-4 w-4 text-electric-blue" />
                </div>
              </div>

              {/* Hover guide indicator */}
              <div className="absolute top-4 inset-x-4 pointer-events-none opacity-50 group-hover:opacity-100 transition-opacity z-20 flex justify-between items-center text-[10px] font-mono text-gray-400 bg-black/40 p-2.5 rounded-lg border border-white/5">
                <span>◀ DRAG BAR LEFT OR RIGHT</span>
                <span>COMPARE DIAGNOSTICS ▶</span>
              </div>

            </div>
          </div>

        </div>

        {/* 2. VIDEO TESTIMONY GRID INTERVIEW PREVIEWS */}
        <div className="mt-12 text-left flex flex-col gap-6">
          <span className="font-mono text-xs text-neon-pink uppercase font-bold block tracking-widest">RECORDED INTERMEDIARY CAPTURES</span>
          <h2 className="font-display text-2xl font-bold uppercase text-white leading-none">
            VIDEO SUCCESS <span className="italic font-light">STATEMENTS</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-2">
            {[
              {
                title: 'Rebuilding metabolic engine dynamics',
                cl: 'Julian Wright',
                th: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=400',
              },
              {
                title: 'Subcutaneous fat reduction & CNS primer',
                cl: 'Gabriella Thorne',
                th: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=400',
              },
            ].map((v, i) => (
              <div
                key={i}
                className="group relative h-56 rounded-3xl overflow-hidden border border-white/5 cursor-pointer flex flex-col justify-end p-6 bg-luxury-navy"
              >
                <img
                  src={v.th}
                  alt={v.title}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 brightness-[0.4]"
                />
                
                {/* Play circle overlay icon */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-14 w-14 rounded-full bg-white/10 hover:bg-white/20 border border-white/30 flex items-center justify-center text-white backdrop-blur-md group-hover:scale-110 transition-transform">
                  <Play className="h-5 w-5 fill-white text-white ml-0.5" />
                </div>

                <div className="relative z-10 text-left">
                  <span className="font-mono text-[9px] text-[#00F0FF] uppercase block tracking-wider">INTERVIEWED ● {v.cl}</span>
                  <h3 className="font-display text-sm font-bold text-white uppercase mt-0.5 group-hover:text-glow-blue transition-colors">{v.title}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
