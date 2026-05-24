import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Flame,
  ChevronRight,
  TrendingUp,
  Cpu,
  Heart,
  Activity,
  Award,
  ChevronLeft,
  Sparkles,
  Dumbbell,
  Users,
  Target,
  Navigation,
  Smartphone,
  Eye,
  Volume2,
  Calendar,
  Zap,
  Shield,
  Clock,
  ArrowRight,
  MousePointerClick
} from 'lucide-react';
import { Page, Program } from '../types';
import { BRANDS, BENEFITS, MEMBERSHIPS, PROGRAMS, TRAINERS } from '../data';
import FuturisticPerformanceInterface from './FuturisticPerformanceInterface';

interface HomeViewProps {
  setCurrentPage: (page: Page) => void;
  onJoinClick: () => void;
  setSelectedTierId: (tierId: string) => void;
}

export default function HomeView({ setCurrentPage, onJoinClick, setSelectedTierId }: HomeViewProps) {
  // BMI States
  const [weight, setWeight] = useState<number>(75);
  const [height, setHeight] = useState<number>(180);
  const [bmiValue, setBmiValue] = useState<number | null>(null);
  const [bmiCategory, setBmiCategory] = useState<string>('');
  const [bmiAdvice, setBmiAdvice] = useState<string>('');
  const [isBmiScanning, setIsBmiScanning] = useState(false);

  // Testimonial States
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  // Holographic display counters
  const [stats, setStats] = useState({ locations: 0, members: 0, oxygenCapsules: 0 });

  // Custom Card Mouse Hover Coordinate Hooks for 3D Border Light Trails
  const benefitRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    // Elegant stats counting animation
    const interval = setInterval(() => {
      setStats((prev) => {
        const nextLocations = prev.locations < 18 ? prev.locations + 1 : 18;
        const nextMembers = prev.members < 12500 ? prev.members + 250 : 12500;
        const nextCapsules = prev.oxygenCapsules < 45 ? prev.oxygenCapsules + 1 : 45;

        if (nextLocations === 18 && nextMembers === 12500 && nextCapsules === 45) {
          clearInterval(interval);
        }
        return {
          locations: nextLocations,
          members: nextMembers,
          oxygenCapsules: nextCapsules,
        };
      });
    }, 20);

    return () => clearInterval(interval);
  }, []);

  // Compute BMI with a cinematic scanner lag effect
  const calculateBMI = () => {
    if (weight > 0 && height > 0) {
      setIsBmiScanning(true);
      setBmiValue(null);

      setTimeout(() => {
        const heightInMeters = height / 100;
        const bmi = parseFloat((weight / (heightInMeters * heightInMeters)).toFixed(1));
        setBmiValue(bmi);

        if (bmi < 18.5) {
          setBmiCategory('Sub-Optimal Density');
          setBmiAdvice('Requires high-growth progressive resistance loading of 5-8 reps and positive caloric macros of +400kcal.');
        } else if (bmi >= 18.5 && bmi < 24.9) {
          setBmiCategory('Gold Ratio Target');
          setBmiAdvice('Excellent balance. Recommended maintenance regimen with high-protein dynamic conditioning sessions.');
        } else if (bmi >= 24.9 && bmi < 29.9) {
          setBmiCategory('Hyper-Stressed Reserves');
          setBmiAdvice('Induces slight system strain. Recommended metabolic interval sprints 3x per week to mobilize lipids.');
        } else {
          setBmiCategory('Cellular Congestion');
          setBmiAdvice('Requires strict high-velocity oxygenation cycles and structural bio-hacking diet protocols.');
        }
        setIsBmiScanning(false);
      }, 1200);
    }
  };

  const handleMembershipPreviewClick = (tierId: string) => {
    setSelectedTierId(tierId);
    setCurrentPage('membership');
  };

  // Custom Mouse reactive positioning within cards
  const handleCardMouseMove = (e: React.MouseEvent<HTMLDivElement>, index: number) => {
    const card = benefitRefs.current[index];
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    card.style.setProperty('--mouse-x', `${x}px`);
    card.style.setProperty('--mouse-y', `${y}px`);
  };

  return (
    <div className="w-full relative overflow-hidden text-white selection:bg-[#00F0FF] selection:text-black">
      
      {/* CINEMATIC CHROMATIC VIGNETTE OVERLAY */}
      <div className="absolute inset-0 pointer-events-none z-10 border-[16px] border-black/20 mix-blend-overlay opacity-60" />
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-black/40 via-transparent to-black/50 z-10" />

      {/* 1. HERO SECTION */}
      <section className="relative min-h-screen flex items-center justify-center pt-32 pb-20 px-4 md:px-8">
        {/* Subtle Cyber Grid in section */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none opacity-40 z-0" />
        
        {/* Glowing floating linear light sweep beam */}
        <div className="absolute top-1/4 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent animate-[shimmer_8s_infinite] pointer-events-none" />

        <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10 select-none">
          
          {/* HERO LEFT TEXT: PRESTIGE HUD CONTROLS */}
          <div className="lg:col-span-7 flex flex-col gap-8 text-left">
            
            {/* Pulsing micro tag */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 text-[10px] text-[#00F0FF] tracking-[0.15em] font-mono uppercase w-fit select-none"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#00F0FF]" />
              THE FUTURE OF HIGH_END FITNESS LAB
            </motion.div>

            {/* Elite Typography structure */}
            <div className="space-y-4">
              <motion.h1
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="font-display text-4xl sm:text-5xl md:text-6xl xl:text-7xl font-extrabold tracking-tight text-white uppercase leading-[1.02]"
              >
                Transform <br /> Your Body <br />
                <span className="relative inline-block text-transparent bg-clip-text bg-gradient-to-r from-[#00F0FF] to-[#BD00FF] font-black drop-shadow-[0_0_12px_rgba(0,240,255,0.15)]">
                  Into Art
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.8 }}
                className="text-gray-400 text-sm md:text-base leading-relaxed max-w-xl font-sans"
              >
                Where elite bio-hacking science meets ultra-luxury physical training. Our dynamic high-intensity environments, robotic resistance loops, and molecular diagnostics will reconstruct your raw potential.
              </motion.p>
            </div>

            {/* Luxurious CTA layout */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="flex flex-wrap gap-5 mt-2"
            >
              {/* Premium outer solid white to cyan button */}
              <button
                onClick={onJoinClick}
                className="h-14 truncate px-8 rounded-full bg-white hover:bg-[#00F0FF] hover:shadow-[0_0_25px_rgba(0,240,255,0.35)] text-black transition-all duration-300 font-display text-xs font-bold uppercase tracking-widest cursor-pointer flex items-center justify-center gap-2 active:scale-95"
              >
                <span>Access Biometric Priming</span>
                <Zap className="h-4 w-4 fill-current text-black" />
              </button>

              <button
                onClick={() => setCurrentPage('membership')}
                className="h-14 truncate px-8 rounded-full border border-white/10 hover:border-white/30 bg-white/5 hover:bg-white/10 text-white transition-all duration-300 font-display text-xs font-bold uppercase tracking-widest cursor-pointer flex items-center justify-center gap-2 overflow-hidden group active:scale-95"
              >
                <span>Check Memberships</span>
                <ChevronRight className="h-4 w-4 text-gray-400 group-hover:translate-x-1 transition-transform" />
              </button>
            </motion.div>

            {/* Diagnostic systems grid under typography */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="grid grid-cols-3 gap-6 pt-8 border-t border-white/5 mt-4 text-left max-w-md font-mono text-xs"
            >
              <div className="relative group p-2 rounded-lg hover:bg-white/2 transition-colors">
                <span className="text-gray-500 uppercase block text-[9px] tracking-wider">CRYO SUITE</span>
                <span className="text-[#00F0FF] font-bold text-sm tracking-tight block mt-0.5 animate-pulse">-140°CP_ACT</span>
              </div>
              <div className="relative group p-2 rounded-lg hover:bg-white/2 transition-colors">
                <span className="text-gray-500 uppercase block text-[9px] tracking-wider">BIOMETRIC_LOCK</span>
                <span className="text-white font-bold text-sm tracking-tight block mt-0.5">FULL RE_SYNC</span>
              </div>
              <div className="relative group p-2 rounded-lg hover:bg-white/2 transition-colors">
                <span className="text-gray-500 uppercase block text-[9px] tracking-wider">MOLECULAR LAB</span>
                <span className="text-[#BD00FF] font-bold text-sm tracking-tight block mt-0.5">SEC_SECURED</span>
              </div>
            </motion.div>
          </div>

          {/* HERO RIGHT: FLOATING 3D PERFORMANCE HUD Canvas */}
          <div className="lg:col-span-5 relative flex items-center justify-center min-h-[460px] z-10">
            {/* Absolute radial background light fields */}
            <div className="absolute inset-0 h-[380px] w-[380px] mx-auto rounded-full bg-gradient-to-r from-[#00F0FF]/15 to-[#BD00FF]/15 blur-[80px] animate-pulse pointer-events-none" />
            
            {/* Interlaced particle vectors inside our custom interactive HUD */}
            <FuturisticPerformanceInterface />
          </div>

        </div>
      </section>

      {/* 2. PARTNERS INFINITE TICKER ROW - REDESIGNED SEAMLESS */}
      <section className="py-14 border-y border-white/5 bg-luxury-navy/40 relative overflow-hidden">
        <div className="absolute inset-0 bg-radial from-[#00F0FF]/10 via-transparent to-transparent pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 overflow-hidden relative">
          <p className="text-center font-mono text-[9px] uppercase tracking-widest text-gray-500 mb-8 font-semibold">
            PIONEERING TECHNOLOGICAL INTEGRATION PARTNERS
          </p>
          
          {/* Truly infinite CSS carousel row */}
          <div className="flex w-full overflow-hidden relative z-10 select-none">
            <div className="flex gap-20 items-center animate-[marquee_25s_linear_infinite] whitespace-nowrap will-change-transform">
              {BRANDS.map((b, i) => (
                <span
                  key={i}
                  className="font-display font-medium tracking-wider text-sm md:text-base text-gray-500 hover:text-white transition-all duration-300 relative cursor-default group uppercase"
                >
                  {b.logo}
                  <span className="absolute -bottom-1.5 inset-x-0 h-[1.5px] bg-[#00F0FF] scale-x-0 group-hover:scale-x-100 transition-transform shadow-[0_0_10px_#00F0FF] duration-300" />
                </span>
              ))}
              {/* Duplicate for infinite loop */}
              {BRANDS.map((b, i) => (
                <span
                  key={`dup-${i}`}
                  className="font-display font-medium tracking-wider text-sm md:text-base text-gray-500 hover:text-white transition-all duration-300 relative cursor-default group uppercase"
                >
                  {b.logo}
                  <span className="absolute -bottom-1.5 inset-x-0 h-[1.5px] bg-[#00F0FF] scale-x-0 group-hover:scale-x-100 transition-transform shadow-[0_0_10px_#00F0FF] duration-300" />
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. BENTO GRID BENEFITS (WHY CHOOSE US) */}
      <section className="py-28 px-4 md:px-8 relative max-w-7xl mx-auto">
        <div className="text-center flex flex-col items-center gap-2 mb-20 relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-cyan-400/25 bg-cyan-400/5 text-[10px] text-[#00F0FF] tracking-widest font-mono uppercase shadow-[0_0_12px_rgba(0,240,255,0.08)]">
            <Award className="h-4 w-4" /> RECODE THE PHYSIOLOGY
          </div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold uppercase tracking-tight max-w-3xl text-center leading-[1.1] mt-3">
            WE RE-ENGINEERED <br /> PHYSICAL <span className="bg-gradient-to-r from-[#00F0FF] to-white bg-clip-text text-transparent drop-shadow-[0_0_8px_rgba(0,240,255,0.1)]">POTENTIAL</span>
          </h2>
          <p className="text-gray-400 text-xs sm:text-sm max-w-xl mt-4 leading-relaxed font-sans">
            Standard gyms rely on physical weight alone. We pair deep molecular biochemistry, cellular optimization routines, and dynamic mechanical loop curves.
          </p>
        </div>

        {/* Bento Board Layout with reactive premium lighting */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 relative z-10">
          {BENEFITS.map((b, index) => (
            <div
              key={index}
              ref={(el) => { benefitRefs.current[index] = el; }}
              onMouseMove={(e) => handleCardMouseMove(e, index)}
              className="group relative overflow-hidden rounded-[32px] border border-white/5 bg-gradient-to-b from-white/3 to-transparent p-7 md:p-9 transition-all duration-500 hover:-translate-y-1 cursor-default select-none shadow-[2px_10px_30px_rgba(0,0,0,0.55)]"
              style={{
                boxShadow: '0 4px 40px rgba(0, 0, 0, 0.65)',
                transformStyle: 'preserve-3d',
                perspective: '1000px'
              }}
            >
              {/* Luxury Flashlight Spot - subtle and soft white/cyan cursor shine */}
              <div 
                className="pointer-events-none absolute -inset-px opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-[32px]"
                style={{
                  background: 'radial-gradient(150px circle at var(--mouse-x) var(--mouse-y), rgba(0, 240, 255, 0.08), transparent 80%)'
                }}
              />

              {/* Dynamic Category Icon Container */}
              <div className="h-14 w-14 rounded-2xl bg-white/3 border border-white/10 flex items-center justify-center text-[#00F0FF] group-hover:text-white group-hover:border-white/20 transition-all duration-300 mb-8 shadow-inner">
                {b.iconName === 'Cpu' && <Cpu className="h-6 w-6" />}
                {b.iconName === 'ThermometerSnowflake' && <Flame className="h-6 w-6 text-sky-400" />}
                {b.iconName === 'Fingerprint' && <Target className="h-6 w-6 text-indigo-400" />}
                {b.iconName === 'Wind' && <Sparkles className="h-6 w-6 text-purple-400" />}
                {b.iconName === 'Dumbbell' && <Dumbbell className="h-6 w-6 text-amber-400" />}
              </div>

              <h3 className="font-display text-xl font-bold text-white tracking-wide uppercase transition-colors duration-300 group-hover:text-[#00F0FF]">
                {b.title}
              </h3>
              <p className="text-gray-400 text-xs sm:text-sm mt-4 leading-relaxed font-sans">
                {b.description}
              </p>
              
              <div className="mt-8 flex items-center gap-2 opacity-60 group-hover:opacity-100 transition-opacity duration-300">
                <span className="font-mono text-[9px] uppercase tracking-widest text-gray-500 font-semibold">Active Molecular Link</span>
                <ChevronRight className="h-3.5 w-3.5 text-gray-500 group-hover:text-white group-hover:translate-x-1 transition-all" />
              </div>

              {/* Light corner aura */}
              <div className="absolute -bottom-8 -right-8 h-24 w-24 rounded-full bg-gradient-to-tr from-[#00F0FF]/2 to-transparent blur-xl group-hover:from-[#00F0FF]/10 transition-all duration-300" />
            </div>
          ))}
        </div>
      </section>

      {/* 4. FITNESS PROGRAM PREVIEW redone as Premium Interactive Portals */}
      <section className="py-28 px-4 md:px-8 border-t border-white/5 bg-luxury-navy/15 relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-1/2 left-0 w-[400px] h-[400px] rounded-full bg-[#BD00FF]/5 blur-[120px] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-20 gap-6">
            <div className="text-left flex flex-col gap-2">
              <span className="font-mono text-xs text-[#00F0FF] tracking-widest uppercase font-semibold">CATALOG RESISTANCE PROTOCOLS</span>
              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold uppercase tracking-tight text-white leading-none">
                ELITE TRAINING <span className="bg-gradient-to-r from-[#00F0FF] to-[#BD00FF] bg-clip-text text-transparent text-glow-blue">MODULES</span>
              </h2>
            </div>
            <button
              onClick={() => setCurrentPage('programs')}
              className="px-7 py-3.5 rounded-full border border-white/10 text-[10px] font-bold uppercase tracking-widest hover:border-[#00F0FF] hover:text-[#00F0FF] hover:shadow-[0_0_15px_rgba(0,240,255,0.2)] transition-all duration-300 cursor-pointer bg-white/5 relative overflow-hidden group"
            >
              <span className="absolute inset-0 w-full h-full bg-[#00F0FF]/5 scale-y-0 group-hover:scale-y-100 transition-transform duration-300 origin-bottom" />
              <span className="relative z-10">Examine All 8 Programs</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {PROGRAMS.slice(0, 3).map((item) => (
              <div
                key={item.id}
                onClick={() => setCurrentPage('programs')}
                className="group relative h-[420px] rounded-[36px] overflow-hidden border border-white/5 flex flex-col justify-end p-7 md:p-9 cursor-pointer shadow-[0_15px_30px_rgba(0,0,0,0.6)] hover:scale-[1.015] hover:border-[#00F0FF]/30 transition-all duration-500"
              >
                {/* Background Image with Zoom and High-contrast Tint */}
                <div className="absolute inset-0 z-0">
                  <img
                    src={item.image}
                    alt={item.title}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-110 brightness-[0.4]"
                  />
                  {/* Glowing custom shade overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-luxury-black/60 to-transparent transition-opacity duration-300 group-hover:opacity-90" />
                  <div className="absolute inset-0 bg-gradient-to-b from-[#BD00FF]/5 via-transparent to-[#00F0FF]/10 z-1 pointer-events-none" />
                </div>

                {/* Corner light reflection */}
                <div className="absolute inset-x-0 bottom-0 h-1.5 bg-gradient-to-r from-[#00F0FF] via-[#BD00FF] to-[#FF007A] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />

                {/* Sub-category tag on top */}
                <span className="relative z-10 px-3 py-1.5 rounded-lg bg-[#00F0FF]/15 text-[#00F0FF] border border-[#00F0FF]/30 font-mono text-[9px] uppercase tracking-wider w-fit mb-4 shadow-[0_0_10px_rgba(0,240,255,0.2)]">
                  {item.category}
                </span>

                <h3 className="relative z-10 font-display text-2xl font-bold text-white uppercase group-hover:text-[#00F0FF] transition-colors duration-300 leading-tight">
                  {item.title}
                </h3>
                
                <p className="relative z-10 text-gray-400 text-xs sm:text-sm line-clamp-2 mt-3 leading-relaxed font-sans">
                  {item.description}
                </p>

                {/* System specs on hover */}
                <div className="relative z-10 grid grid-cols-2 gap-4 pt-5 mt-5 border-t border-white/10 text-left font-mono">
                  <div>
                    <span className="text-gray-500 text-[8px] uppercase block tracking-wider">FORCE LEVEL</span>
                    <span className="text-white font-bold text-xs mt-0.5 block">{item.intensity}</span>
                  </div>
                  <div>
                    <span className="text-gray-500 text-[8px] uppercase block tracking-wider">BURN TARGET</span>
                    <span className="text-[#00F0FF] font-bold text-xs mt-0.5 block text-glow-blue">{item.caloriesBurn}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. INTERACTIVE BMI CALCULATOR (LUXURY DIGITAL HEALTH MODULE) */}
      <section className="py-28 px-4 md:px-8 border-y border-white/5 bg-gradient-to-r from-luxury-black via-[#080d26] to-luxury-black relative overflow-hidden">
        {/* Pulsing visual scope target overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,#050816_80%)] pointer-events-none z-0" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-80 w-80 rounded-full border border-cyan-400/5 animate-[spin_60s_linear_infinite] pointer-events-none" />

        <div className="max-w-5xl mx-auto glassmorphism p-8 md:p-14 rounded-[40px] border border-cyan-400/20 shadow-[0_0_40px_rgba(0,240,255,0.18)] relative z-10 select-none">
          
          {/* Laser linear style line */}
          <span className="absolute top-0 inset-x-16 h-[2px] bg-gradient-to-r from-transparent via-[#00F0FF] to-transparent shadow-[0_0_15px_#00F0FF] animate-pulse" />

          <div className="text-center flex flex-col items-center gap-2 mb-12">
            <span className="font-mono text-xs text-[#FF007A] tracking-widest uppercase font-semibold">BIOMETRIC DIAGNOSTICS DECK</span>
            <h3 className="font-display text-2xl sm:text-3xl md:text-4xl font-extrabold uppercase text-white tracking-tight mt-2">
              Body Composition Indicator
            </h3>
            <p className="text-gray-400 text-xs sm:text-sm max-w-md mt-3 leading-relaxed font-sans">
              Calibrate weight and height parameters below to analyze real-time body mass ratios and molecular prescription guidelines.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            
            {/* INPUTS AREA */}
            <div className="flex flex-col gap-8 text-left relative z-10">
              {/* Weight Slider */}
              <div className="flex flex-col gap-3">
                <div className="flex justify-between items-baseline font-mono text-xs tracking-wider text-gray-300">
                  <span>OPTIMIZATION WEIGHT FIELD</span>
                  <span className="text-white text-lg font-bold font-mono text-glow-blue">{weight} <span className="text-xs text-gray-400">kg</span></span>
                </div>
                <div className="relative">
                  <input
                    type="range"
                    min="40"
                    max="150"
                    value={weight}
                    onChange={(e) => setWeight(Number(e.target.value))}
                    className="w-full h-1.5 rounded-lg bg-white/10 appearance-none cursor-ew-resize focus:outline-none accent-[#00F0FF]"
                  />
                  {/* Slider limits info */}
                  <div className="flex justify-between text-[8px] font-mono text-gray-600 mt-1">
                    <span>MIN 40KG</span>
                    <span>MAX 150KG</span>
                  </div>
                </div>
              </div>

              {/* Height Slider */}
              <div className="flex flex-col gap-3">
                <div className="flex justify-between items-baseline font-mono text-xs tracking-wider text-gray-300">
                  <span>SCALE HEIGHT VALUE</span>
                  <span className="text-white text-lg font-bold font-mono text-glow-blue">{height} <span className="text-xs text-gray-400">cm</span></span>
                </div>
                <div className="relative">
                  <input
                    type="range"
                    min="130"
                    max="220"
                    value={height}
                    onChange={(e) => setHeight(Number(e.target.value))}
                    className="w-full h-1.5 rounded-lg bg-white/10 appearance-none cursor-ew-resize focus:outline-none accent-[#00F0FF]"
                  />
                  <div className="flex justify-between text-[8px] font-mono text-gray-600 mt-1">
                    <span>MIN 130CM</span>
                    <span>MAX 220CM</span>
                  </div>
                </div>
              </div>

              {/* Button */}
              <button
                onClick={calculateBMI}
                disabled={isBmiScanning}
                className="group relative w-full py-4.5 rounded-[18px] font-display text-xs font-bold uppercase tracking-widest text-black bg-[#00F0FF] hover:bg-white shadow-[0_0_25px_rgba(0,240,255,0.4)] transition-all flex items-center justify-center gap-2 cursor-pointer mt-4 overflow-hidden"
              >
                <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-white/0 via-white/45 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                <span className="relative z-10 flex items-center gap-2">
                  {isBmiScanning ? 'ANALYSING BIOLOGICAL DENSITY...' : 'Compute Biometric Density'}
                  <Flame className="h-4.5 w-4.5 fill-black text-black group-hover:animate-bounce" />
                </span>
              </button>
            </div>

            {/* RESULTS ORB TELEMETRY */}
            <div className="relative flex flex-col items-center justify-center rounded-[28px] border border-white/5 bg-white/3 p-7 md:p-10 min-h-[300px] overflow-hidden shadow-inner">
              
              {/* Spinning bio-target backdrop */}
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,240,255,0.03)_1px,transparent_1px)] bg-[size:12px_12px] opacity-40" />

              {/* Scanning laser beam overlay inside orb box */}
              {isBmiScanning && (
                <motion.div
                  initial={{ top: '0%' }}
                  animate={{ top: '100%' }}
                  transition={{ duration: 1.2, repeat: Infinity, ease: 'linear' }}
                  className="absolute left-0 w-full h-0.5 bg-[#00F0FF]/80 shadow-[0_0_15px_#00F0FF] z-10"
                />
              )}

              <AnimatePresence mode="wait">
                {isBmiScanning ? (
                  <motion.div
                    key="scanning"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="text-center flex flex-col items-center gap-4 relative z-10"
                  >
                    <div className="relative h-14 w-14 rounded-full border border-cyan-400/40 flex items-center justify-center animate-spin">
                      <Cpu className="h-7 w-7 text-[#00F0FF]" />
                    </div>
                    <span className="font-mono text-xs text-[#00F0FF] tracking-widest uppercase animate-pulse">INITIATING MULTi_SPECTRAL MATRIX SCAN...</span>
                    <p className="text-[10px] text-gray-500 max-w-xs font-mono">
                      Evaluating adipose indexes, cellular fluid parameters, and metabolic energy rates...
                    </p>
                  </motion.div>
                ) : bmiValue ? (
                  <motion.div
                    key="results"
                    initial={{ scale: 0.95, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.95, opacity: 0 }}
                    className="text-center w-full relative z-10"
                  >
                    <span className="text-gray-500 font-mono text-[9px] uppercase block tracking-widest font-bold">CALCULATED METRIC RESULT</span>
                    <span className="font-mono text-5xl font-extrabold text-[#00F0FF] text-glow-blue block mt-3 select-all">
                      {bmiValue}
                    </span>

                    <span className="inline-flex gap-2 items-center px-4 py-1.5 rounded-full bg-white/5 border border-white/10 font-mono text-[10px] uppercase text-[#FF007A] tracking-wider mt-4 shadow-[0_0_10px_rgba(255,0,122,0.15)]">
                      STATUS ● {bmiCategory}
                    </span>

                    <div className="border-t border-white/5 pt-5 mt-5 text-[11px] text-gray-400 font-sans leading-relaxed text-left">
                      <span className="font-mono text-[9px] text-[#39FF14] uppercase font-bold block mb-2 tracking-widest">BIOLOGICAL PRESCRIPTION:</span>
                      {bmiAdvice}
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="empty"
                    className="text-center text-gray-500 flex flex-col items-center gap-4 relative z-10"
                  >
                    <div className="h-12 w-12 rounded-full border border-white/5 flex items-center justify-center bg-white/3 animate-pulse">
                      <Cpu className="h-6 w-6 text-white/35" />
                    </div>
                    <span className="font-mono text-xs uppercase tracking-wider text-gray-400 mt-2">Awaiting Cellular Diagnostics</span>
                    <p className="text-[11px] text-gray-500 max-w-xs leading-relaxed font-sans mt-1">
                      Trigger computational diagnostics to generate physiological reports and genetic scheduling parameters.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

          </div>
        </div>
      </section>

      {/* 6. HYPER-DETAILED LUXURY FITNESS APP SHOWCASE (Phone Mockup Section) */}
      <section className="py-28 px-4 md:px-8 border-b border-white/5 relative bg-luxury-black overflow-hidden">
        {/* Decorative ambient auras */}
        <div className="absolute top-1/2 right-0 w-[450px] h-[450px] rounded-full bg-indigo-500/5 blur-[120px] pointer-events-none" />
        
        <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left information */}
          <div className="lg:col-span-6 text-left flex flex-col gap-6 relative z-10">
            <span className="font-mono text-xs text-[#BD00FF] tracking-widest uppercase font-semibold">THE HYBRID CONTROL ARCHITECTURE</span>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold uppercase tracking-tight text-white leading-[1.05]">
              BIOLOGICAL STATUS, <br /> RIGHT IN YOUR <span className="bg-gradient-to-r from-[#BD00FF] to-[#FF007A] bg-clip-text text-transparent text-glow-purple">HAND</span>
            </h2>
            <p className="text-gray-400 text-xs sm:text-sm leading-relaxed max-w-xl font-sans mt-2">
              Our bespoke members-only application bridges physical output tracking with smart device integration. View cell hydration, analyze dynamic testosterone levels, track sleep metrics, and coordinate targeted supplemental drip reservations instantly.
            </p>

            {/* Core features columns */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-4">
              <div className="flex gap-4 items-start border border-white/5 bg-white/2 p-5 rounded-2xl hover:border-[#00F0FF]/30 hover:bg-white/3 transition-all duration-300">
                <Smartphone className="h-6 w-6 text-[#00F0FF] shrink-0 mt-0.5" />
                <div className="text-left font-sans">
                  <span className="text-white font-bold text-sm uppercase tracking-wide">Real-time Gear Synced</span>
                  <span className="text-gray-400 text-xs block mt-2 leading-relaxed">Access locker codes, smart rings, and Technogym rigs instantly.</span>
                </div>
              </div>
              <div className="flex gap-4 items-start border border-white/5 bg-white/2 p-5 rounded-2xl hover:border-[#FF007A]/30 hover:bg-white/3 transition-all duration-300">
                <Cpu className="h-6 w-6 text-[#FF007A] shrink-0 mt-0.5" />
                <div className="text-left font-sans">
                  <span className="text-white font-bold text-sm uppercase tracking-wide">Custom supplement sync</span>
                  <span className="text-gray-400 text-xs block mt-2 leading-relaxed">Dispense formulas aligned to current genetic output needs.</span>
                </div>
              </div>
            </div>
            
            {/* App Store buttons simulation */}
            <div className="flex flex-wrap gap-4 pt-6">
              <span className="px-6 py-3 rounded-xl border border-white/10 text-[10px] font-bold uppercase tracking-widest bg-white/3 hover:border-white/30 hover:bg-white/5 transition-all text-gray-300 cursor-pointer shadow">
                 Apple iOS Store
              </span>
              <span className="px-6 py-3 rounded-xl border border-white/10 text-[10px] font-bold uppercase tracking-widest bg-white/3 hover:border-white/30 hover:bg-white/5 transition-all text-gray-300 cursor-pointer shadow">
                ▲ Android Play Store
              </span>
            </div>
          </div>

          {/* Right Phone Mockup with orbital rings & parallax floating */}
          <div className="lg:col-span-6 flex justify-center items-center relative z-10 min-h-[580px]">
            {/* Holographic Glowing interactive backdrop rings */}
            <div className="absolute h-[420px] w-[420px] rounded-full border border-[#00F0FF]/20 animate-[spin_40s_linear_infinite]" />
            <div className="absolute h-[380px] w-[380px] rounded-full border border-dashed border-[#FF007A]/15 animate-[spin_20s_linear_infinite_reverse]" />
            
            {/* Orbiting core light dots */}
            <div className="absolute top-[10%] left-[20%] h-3 w-3 rounded-full bg-[#00F0FF] blur-[2px] animate-pulse" />
            <div className="absolute bottom-[20%] right-[15%] h-2.5 w-2.5 rounded-full bg-[#BD00FF] blur-[2px] animate-pulse" />

            {/* Premium iPhone Frame with custom absolute UI */}
            <div className="w-[305px] h-[585px] bg-luxury-black rounded-[46px] border-[5px] border-white/15 p-4.5 flex flex-col justify-between shadow-[0_0_60px_rgba(0,0,0,0.85),inset_0_0_25px_rgba(255,255,255,0.05),0_0_40px_rgba(0,240,255,0.25)] relative overflow-hidden animate-[float_8s_ease-in-out_infinite] hover:border-cyan-400/50 transition-colors duration-500">
              
              {/* Reflective light sheen swipe */}
              <div className="absolute inset-0 w-full h-full bg-gradient-to-tr from-white/0 via-white/5 to-white/0 -translate-x-full animate-[shimmer_5s_infinite] pointer-events-none z-10" />

              {/* iPhone Notch */}
              <div className="absolute top-2.5 left-1/2 -translate-x-1/2 w-32 h-5 bg-black rounded-b-2xl z-30 flex items-center justify-center">
                <span className="w-2.5 h-2.5 rounded-full bg-[#050816] border border-white/10" />
              </div>

              {/* PHONE STATUS HEADER */}
              <div className="flex justify-between items-center text-[10px] text-gray-500 font-mono mt-1 px-2.5 relative z-25">
                <span>PULSE_SYS</span>
                <span className="animate-pulse text-[#00F0FF]">● LOCK_SECURED</span>
                <span>99% 🔋</span>
              </div>

              {/* CENTRAL HEART RANGE RING */}
              <div className="flex-1 flex flex-col gap-6 mt-8 justify-center relative z-20 select-none">
                <div className="relative h-48 w-48 mx-auto rounded-full bg-gradient-to-tr from-[#00F0FF] via-[#BD00FF] to-[#FF007A] p-[2px] shadow-[0_0_30px_rgba(0,240,255,0.3)] hover:scale-105 transition-transform duration-300 cursor-pointer">
                  <div className="h-full w-full rounded-full bg-[#0B1020] flex flex-col items-center justify-center text-center p-3">
                    <Heart className="h-6.5 w-6.5 text-[#FF007A] animate-[pulse_1.2s_infinite] drop-shadow-[0_0_8px_#FF007A]" />
                    <span className="text-[9px] text-gray-500 font-mono uppercase tracking-widest mt-2 block">CELL VOLTAGE</span>
                    <span className="text-3xl font-black font-mono text-white tracking-tighter mt-1">94.2%</span>
                    <span className="text-[8px] text-[#39FF14] font-mono mt-2 uppercase tracking-wide block">OPTIMAL_READY</span>
                  </div>
                </div>

                {/* Simulated telemetry tracking charts */}
                <div className="flex flex-col gap-3 font-mono">
                  <div className="bg-white/3 border border-white/5 rounded-2xl p-3.5 text-left">
                    <div className="flex justify-between text-[8px] text-gray-400 font-bold">
                      <span>BIOMETRIC MATRIX LIMIT</span>
                      <span>680 / 800 KCAL</span>
                    </div>
                    {/* Tiny animated progress indicator */}
                    <div className="w-full bg-white/5 h-2 rounded-full mt-2.5 overflow-hidden">
                      <div className="bg-gradient-to-r from-[#00F0FF] via-[#BD00FF] to-[#FF007A] h-full w-[85%] rounded-full animate-[pulse_1.5s_infinite]" />
                    </div>
                  </div>

                  <div className="bg-white/3 border border-white/5 rounded-2xl p-3.5 text-left flex items-center justify-between hover:bg-white/5 transition-colors cursor-pointer">
                    <div>
                      <span className="text-[8px] text-gray-550 block">DRIP SCHEDULE</span>
                      <span className="text-white text-[11px] font-bold block mt-1 font-display uppercase tracking-wide">Amino Matrix Active</span>
                    </div>
                    <span className="h-2 w-2 rounded-full bg-[#39FF14] animate-pulse" />
                  </div>
                </div>
              </div>

              {/* FOOTER BAR */}
              <div className="h-1 bg-white/20 w-28 rounded-full mx-auto mt-3 relative z-20" />
            </div>
          </div>

        </div>
      </section>

      {/* 7. PRESTIGE TESTIMONIALS TEXT CAROUSEL */}
      <section className="py-28 px-4 md:px-8 bg-luxury-navy/10 relative overflow-hidden">
        {/* Decorative backdrop light beam */}
        <div className="absolute top-[10%] left-[-10%] h-[300px] w-[300px] rounded-full bg-[#FF007A]/5 blur-[120px] pointer-events-none" />
        
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="flex flex-col items-center gap-2 mb-14">
            <span className="font-mono text-xs text-[#00F0FF] tracking-widest uppercase font-semibold">CLIENT CRITIQUES</span>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold uppercase tracking-tight text-white mt-1">
              THE PROVING GROUNDS
            </h2>
            <div className="w-24 h-[1.5px] bg-[#00F0FF] shadow-[0_0_8px_#00F0FF] mt-3" />
          </div>

          <div className="relative glassmorphism p-8 md:p-14 rounded-[36px] border border-white/5 bg-gradient-to-b from-white/3 to-transparent min-h-[350px] flex flex-col justify-between shadow-[2px_15px_40px_rgba(0,0,0,0.6)]">
            {/* Absolute quotes graphic */}
            <span className="absolute top-4 left-8 text-[120px] font-serif text-white/5 pointer-events-none leading-none select-none">“</span>
            
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTestimonial}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.4 }}
                className="text-left relative z-10 flex flex-col gap-8"
              >
                {/* Visual Golden Stars rating indicator */}
                <div className="flex gap-1.5 text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-glow-purple text-lg">★</span>
                  ))}
                </div>

                <p className="text-white text-base md:text-xl leading-relaxed italic md:leading-loose text-gray-200">
                  {activeTestimonial === 0 
                    ? `"Training at Iron Pulse is completely futuristic. Everything from biometric capsule scans to personalized nutrition and hyperbaric recovery has raised my performance limits, both physically and in the boardroom. Worth every premium dollar!"`
                    : `"My energy limits were extremely low. Training under Aria Sterling in the high-intensity altitude intervals rebuilt my aerobic threshold. The metabolic tests in the clinic showed that my muscle cell recovery rate improved by 40%."`}
                </p>

                <div className="flex items-center gap-4.5 pt-8 border-t border-white/5">
                  <img
                    src={activeTestimonial === 0 
                      ? "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150"
                      : "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150"
                    }
                    alt="Active client user"
                    referrerPolicy="no-referrer"
                    className="h-12 w-12 rounded-full object-cover border-[2px] border-[#00F0FF] shadow-[0_0_10px_rgba(0,240,255,0.3)]"
                  />
                  <div className="text-left font-sans">
                    <span className="text-white text-sm font-bold font-display block uppercase tracking-wide">
                      {activeTestimonial === 0 ? "Julian Wright" : "Gabriella Thorne"}
                    </span>
                    <span className="text-gray-500 font-mono text-[9px] uppercase tracking-wider block mt-1">
                      {activeTestimonial === 0 ? "FINANCIAL EXECUTIVE ● PRO MEMBER" : "ATHLETIC AGILITY ● VIP SLOTS"}
                    </span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Slider Switch controls at bottom right */}
            <div className="flex items-center justify-between mt-10 relative z-25">
              {/* Pagination indicators */}
              <div className="flex gap-2">
                {[0, 1].map((idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveTestimonial(idx)}
                    className={`h-2.5 rounded-full transition-all duration-300 ${activeTestimonial === idx ? 'w-8 bg-[#00F0FF] shadow-[0_0_8px_#00F0FF]' : 'w-2.5 bg-white/20'}`}
                  />
                ))}
              </div>

              {/* Next/Prev buttons */}
              <div className="flex gap-3">
                <button
                  onClick={() => setActiveTestimonial((prev) => (prev === 0 ? 1 : 0))}
                  className="h-11 w-11 rounded-full border border-white/10 hover:border-[#00F0FF]/40 bg-white/3 hover:bg-[#00F0FF]/10 text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  onClick={() => setActiveTestimonial((prev) => (prev === 1 ? 0 : 1))}
                  className="h-11 w-11 rounded-full border border-white/10 hover:border-[#00F0FF]/40 bg-white/3 hover:bg-[#00F0FF]/10 text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 8. SYSTEM PHOTO SHOTS FEED */}
      <section className="py-28 px-4 md:px-8 border-y border-white/5 relative bg-luxury-black">
        <div className="max-w-7xl mx-auto">
          <div className="text-center flex flex-col items-center gap-2 mb-14 relative z-10">
            <span className="font-mono text-xs text-[#00F0FF] tracking-widest uppercase font-semibold">SYSTEM LENS CAPTURES</span>
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-extrabold uppercase tracking-tight text-white mt-2">
              @IRONPULSE_ESTHETICS
            </h2>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
            {[
              'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&q=80&w=500',
              'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&q=80&w=500',
              'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=500',
              'https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?auto=format&fit=crop&q=80&w=500'
            ].map((imgUrl, i) => (
              <div
                key={i}
                className="group relative h-56 sm:h-72 rounded-[28px] overflow-hidden border border-white/5 cursor-pointer shadow-[0_10px_25px_rgba(0,0,0,0.5)] transition-all duration-500 hover:scale-[1.02] hover:-translate-y-1"
              >
                <img
                  src={imgUrl}
                  alt={`Social capture ${i}`}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-110"
                />
                
                {/* Visual highlight on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5 items-start text-left">
                  <span className="font-mono text-[9px] text-[#00F0FF] tracking-widest uppercase font-bold">NODE SCAN STATUS</span>
                  <span className="text-white text-xs font-bold uppercase tracking-wider mt-1.5 flex items-center gap-1">
                    Examine Post <MousePointerClick className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. CALL TO ACTION FINAL PORTAL BANNER - REDESIGNED */}
      <section className="py-32 px-4 md:px-8 relative overflow-hidden text-center bg-gradient-to-b from-luxury-black via-[#0E071A] to-luxury-black border-t border-white/5 text-center">
        {/* Extreme glowing center sphere */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[380px] w-[380px] rounded-full bg-gradient-to-r from-[#BD00FF]/15 to-[#FF007A]/15 blur-[100px] pointer-events-none z-0 animate-pulse" />
        
        {/* Floating background crosshair dots */}
        <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 w-full h-24 border-y border-dashed border-white/5 z-0 pointer-events-none" />

        <div className="max-w-2xl mx-auto relative z-10 flex flex-col items-center gap-7">
          <div className="h-14 w-14 rounded-full bg-cyan-400/10 border border-[#00F0FF]/30 flex items-center justify-center text-[#00F0FF] animate-bounce shadow-[0_0_15px_rgba(0,240,255,0.25)]">
            <Flame className="h-6.5 w-6.5 fill-current text-[#00F0FF]" />
          </div>
          
          <h2 className="font-display text-4xl md:text-5xl font-black uppercase tracking-tight text-white leading-tight">
            DECREE YOUR PHYSICAL <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00F0FF] via-[#BD00FF] to-[#FF007A] font-black drop-shadow-[0_0_15px_rgba(0,240,255,0.25)]">TRANSFORMATION</span>
          </h2>
          
          <p className="text-gray-400 text-xs sm:text-sm leading-relaxed max-w-md font-sans">
            Slots are highly restricted to protect recovery suite ratio and trainer alignment schedules. Verify biometric eligibility parameters instantly below.
          </p>

          <button
            onClick={onJoinClick}
            className="group relative flex h-14 items-center justify-center overflow-hidden rounded-full bg-gradient-to-r from-[#00F0FF] via-[#BD00FF] to-[#FF007A] p-[1.5px] shadow-[0_0_30px_rgba(0,240,255,0.3)] hover:shadow-[0_0_45px_rgba(189,0,255,0.55)] transition-all duration-300 w-full max-w-xs cursor-pointer hover:scale-[1.03]"
          >
            <div className="flex h-full w-full items-center justify-center rounded-full bg-luxury-black px-8 font-display text-xs font-bold uppercase tracking-widest text-white transition-colors group-hover:bg-transparent">
              Access Biometric Priming
            </div>
          </button>
        </div>
      </section>

      {/* KEYFRAME TIMELINES */}
      <style>{`
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        @keyframes shimmer {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(100%);
          }
        }
        @keyframes gradient {
          0% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
          100% {
            background-position: 0% 50%;
          }
        }
      `}</style>
    </div>
  );
}
