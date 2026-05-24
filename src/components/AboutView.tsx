import { useState } from 'react';
import { motion } from 'motion/react';
import { Award, Target, Flame, Compass, Calendar, ShieldCheck, Users } from 'lucide-react';
import { TRAINERS } from '../data';

export default function AboutView() {
  const [hoveredMilestone, setHoveredMilestone] = useState<number | null>(null);

  const TIMELINE_EVENTS = [
    {
      year: '2022',
      title: 'FOUNDATION PHASE',
      desc: 'Iron Pulse founded as a high-tech experimental physical conditioning lab for Olympic-standard training metrics.',
    },
    {
      year: '2023',
      title: 'SUB-ZERO CRYOGENICS INTEGRATION',
      desc: 'Launched our private sub-zero cryo chamber clinic, achieving a 34% muscular recovery pace acceleration.',
    },
    {
      year: '2024',
      title: 'Bespectacled Molecular lab expansion',
      desc: 'Created DNA saliva screening programs and synced personalized supplement dispensaries inside the hub.',
    },
    {
      year: '25/26',
      title: 'GLOBAL BOUTIQUE SANCTUARY LAUNCHES',
      desc: 'Inverted traditional exercise models to service high-end executives across 12 distinct international cities.',
    },
  ];

  const ACHIEVEMENTS = [
    { value: '3x', label: 'OLYMPIC ATLETES TRAINED' },
    { value: '99%', label: 'BIOMETRIC INDEX RECOVERY RATE' },
    { value: '18+', label: 'GLOBAL BOUTIQUE HOTSPOTS' },
    { value: '14,000+', label: 'ACCESS CARD COMPOSITIONS' },
  ];

  return (
    <div className="w-full relative overflow-hidden bg-luxury-black text-white py-32 px-4 md:px-8 selection:bg-electric-blue selection:text-black">
      {/* Background blobs */}
      <div className="absolute top-[20%] right-[-10%] h-[400px] w-[400px] rounded-full bg-neon-purple/10 blur-[130px] pointer-events-none" />
      <div className="absolute bottom-[20%] left-[-10%] h-[500px] w-[500px] rounded-full bg-electric-blue/10 blur-[150px] pointer-events-none" />

      <div className="max-w-6xl mx-auto flex flex-col gap-24 relative z-10">
        
        {/* HEADER */}
        <div className="text-center flex flex-col items-center gap-1.5">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-electric-blue/30 bg-electric-blue/5 text-xs text-electric-blue tracking-widest font-mono uppercase">
            <Flame className="h-3.5 w-3.5" /> OUR HERITAGE
          </div>
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold uppercase tracking-tight text-white leading-none mt-2">
            THE PHYSICAL <span className="inline-block pr-3 pl-1 bg-gradient-to-r from-electric-blue via-neon-purple to-neon-pink bg-clip-text text-transparent italic">SANCTUARY</span>
          </h1>
          <p className="text-gray-400 text-sm max-w-lg mt-3 text-center">
            Pioneering a luxury performance paradigm that connects muscle mechanics with clinical bio-engineering.
          </p>
        </div>

        {/* SECTION 1: STORY & VISION BENTO */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center text-left">
          {/* Left panel info */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <h2 className="font-display text-2xl md:text-3xl font-bold uppercase tracking-tight text-white">
              CRAFTED BY EXPERTS, <br /> DRIVEN BY BIOLOGICAL <span className="text-electric-blue font-light">PRECISION</span>
            </h2>
            <p className="text-gray-400 text-sm leading-relaxed">
              Iron Pulse was born out of a critical frustration with commercial gyms: massive overcrowding, generic training templates, and complete absence of actual recovery infrastructure. We realized that true physical greatness requires elite tracking parameters. 
            </p>
            <p className="text-gray-400 text-sm leading-relaxed">
              We developed a sensory fitness hub that treats muscle conditioning as biological architecture. Every client represents a sculpture; every recovery suite represents molecular preservation. By pairing advanced biometric camera diagnostics with sub-zero cryotherapy and highbaric chambers, we shorten recovery down to absolute fractions.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2">
              <div className="flex gap-3 items-start border border-white/5 bg-white/2 p-4 rounded-2xl">
                <Target className="h-5 w-5 text-electric-blue shrink-0 mt-0.5" />
                <div>
                  <span className="text-white font-bold text-xs uppercase font-display leading-none block">Our Mission</span>
                  <span className="text-gray-400 text-xs block mt-1 leading-normal">Empower discerning human performance through meticulous biomechanical diagnostics.</span>
                </div>
              </div>
              <div className="flex gap-3 items-start border border-white/5 bg-white/2 p-4 rounded-2xl">
                <Compass className="h-5 w-5 text-neon-pink shrink-0 mt-0.5" />
                <div>
                  <span className="text-white font-bold text-xs uppercase font-display leading-none block">Our Vision</span>
                  <span className="text-gray-400 text-xs block mt-1 leading-normal">Establish a cohesive international wellness ecosystem focused on supreme physical output.</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Image element */}
          <div className="lg:col-span-5 relative">
            <div className="absolute inset-0 bg-gradient-to-tr from-cyan-400/20 to-indigo-600/20 rounded-3xl blur-2xl -z-10" />
            <div className="h-[400px] w-full rounded-3xl overflow-hidden border border-white/10 relative">
              <img
                src="https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&q=80&w=600"
                alt="Gym Experience"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover brightness-[0.6]"
              />
              <div className="absolute bottom-5 left-5 right-5 glassmorphism p-4 rounded-2xl text-left border border-white/10">
                <span className="font-mono text-[9px] text-[#39FF14] uppercase block">ACTIVE METABOLIC TEST</span>
                <span className="text-white font-bold text-xs uppercase mt-0.5 block">Subzero Pod Laboratory, Suite 04</span>
              </div>
            </div>
          </div>
        </div>

        {/* SECTION 2: THE ACHIEVEMENTS SCOREBOARD */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {ACHIEVEMENTS.map((ach, i) => (
            <div
              key={i}
              className="glassmorphism p-6 rounded-3xl border border-white/5 bg-white/2 flex flex-col justify-center items-center text-center relative group overflow-hidden"
            >
              <h3 className="font-mono text-3xl md:text-4xl font-extrabold text-electric-blue text-glow-blue">
                {ach.value}
              </h3>
              <p className="text-gray-400 font-display text-[9px] uppercase tracking-wider mt-2">
                {ach.label}
              </p>
              {/* Hover bottom neon bar */}
              <span className="absolute bottom-0 inset-x-8 h-0.5 bg-[#BD00FF] scale-x-0 group-hover:scale-x-100 transition-transform shadow-[0_0_8px_#BD00FF]" />
            </div>
          ))}
        </div>

        {/* SECTION 3: ANIMATED STATISTICAL TIMELINE */}
        <div className="text-left flex flex-col gap-6">
          <div className="flex flex-col gap-1 inline-flex w-fit">
            <span className="font-mono text-xs text-[#39FF14] uppercase block tracking-wider">CHRONOLOGICAL EVOLUTION</span>
            <h2 className="font-display text-2xl md:text-3xl font-bold uppercase tracking-tight text-white mb-2">
              THE DEVELOPMENT <span className="bg-gradient-to-r from-electric-blue to-neon-purple bg-clip-text text-transparent">TIMELINE</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 relative">
            {TIMELINE_EVENTS.map((evt, index) => (
              <div
                key={index}
                onMouseEnter={() => setHoveredMilestone(index)}
                onMouseLeave={() => setHoveredMilestone(null)}
                className={`glassmorphism p-6 rounded-3xl border transition-all duration-300 relative group overflow-hidden ${
                  hoveredMilestone === index
                    ? 'border-[#00F0FF] shadow-[0_0_20px_rgba(0,240,255,0.2)]'
                    : 'border-white/5'
                }`}
              >
                {/* Year tag */}
                <span className="font-mono text-xs font-bold text-[#FF007A] block tracking-widest">{evt.year}</span>
                <h3 className="font-display text-sm font-bold text-white uppercase tracking-wider mt-3 leading-snug">
                  {evt.title}
                </h3>
                <p className="text-gray-400 text-xs mt-2.5 leading-relaxed">
                  {evt.desc}
                </p>
                {/* Visual marker inside */}
                <span className="absolute bottom-3 right-4 font-mono text-[9px] text-gray-700 font-extrabold">PH-{index+1}</span>
              </div>
            ))}
          </div>
        </div>

        {/* SECTION 4: MEET THE FOUNDING GYM COACHES */}
        <div className="text-left flex flex-col gap-8">
          <div className="flex flex-col gap-1 inline-flex w-fit">
            <span className="font-mono text-xs text-electric-blue uppercase block tracking-wider">ELITE BRAIN TRUST</span>
            <h2 className="font-display text-2xl md:text-3xl font-bold uppercase tracking-tight text-white">
              FOUNDING PERFORMANCE <span className="italic font-light">COACHES</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {TRAINERS.map((cur) => (
              <div
                key={cur.id}
                className="group glassmorphism rounded-3xl overflow-hidden border border-white/5 bg-white/2 relative flex flex-col"
              >
                {/* Image background wrapper */}
                <div className="h-64 overflow-hidden relative">
                  <img
                    src={cur.avatar}
                    alt={cur.name}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-luxury-navy via-transparent to-transparent" />
                </div>

                <div className="p-5 text-left flex-1 flex flex-col justify-between">
                  <div>
                    <span className="font-mono text-[8.5px] uppercase text-electric-blue block tracking-widest">
                      {cur.role}
                    </span>
                    <h3 className="font-display text-sm font-bold text-white uppercase mt-1">
                      {cur.name}
                    </h3>
                  </div>

                  <div className="flex flex-wrap gap-1 mt-3">
                    {cur.expertise.slice(0, 2).map((exp, i) => (
                      <span key={i} className="text-[9px] bg-white/5 border border-white/10 px-2 py-0.5 rounded text-gray-400">
                        {exp}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
