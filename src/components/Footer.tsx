import React, { useState } from 'react';
import { Flame, Instagram, Twitter, Linkedin, Facebook, Sparkles, Send, ShieldCheck, MapPin, Phone, Mail } from 'lucide-react';
import { Page } from '../types';

interface FooterProps {
  setCurrentPage: (page: Page) => void;
  onJoinClick: () => void;
}

export default function Footer({ setCurrentPage, onJoinClick }: FooterProps) {
  const [emailInput, setEmailInput] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailInput.trim()) return;
    setIsSubscribed(true);
    setTimeout(() => {
      setEmailInput('');
    }, 1500);
  };

  return (
    <footer className="bg-luxury-black relative border-t border-white/5 pt-20 pb-10 overflow-hidden text-left">
      {/* Decorative radial orbs */}
      <div className="absolute bottom-0 right-1/4 h-[300px] w-[300px] rounded-full bg-electric-blue/5 blur-[120px] pointer-events-none" />

      {/* Animated glowing linear line dividers at top */}
      <div className="absolute top-0 inset-x-12 h-px bg-gradient-to-r from-transparent via-cyan-400 to-transparent shadow-[0_0_8px_#00F0FF]" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10 grid grid-cols-1 md:grid-cols-12 gap-10">
        
        {/* Logo and newsletter (5 cols) */}
        <div className="md:col-span-5 flex flex-col gap-6 text-left">
          <div 
            onClick={() => setCurrentPage('home')} 
            className="flex items-center gap-2 cursor-pointer group select-none"
          >
            <div className="relative flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-electric-blue to-neon-purple p-0.5 transition-transform duration-300 group-hover:scale-105">
              <div className="flex h-full w-full items-center justify-center rounded-[6px] bg-luxury-black">
                <Flame className="h-4.5 w-4.5 text-electric-blue animation-pulse" />
              </div>
            </div>
            <span className="font-display text-lg font-extrabold tracking-widest text-white uppercase">
              IRON<span className="bg-gradient-to-r from-electric-blue to-neon-purple bg-clip-text text-transparent">PULSE</span>
            </span>
          </div>

          <p className="text-gray-400 text-xs leading-relaxed max-w-sm mt-1">
            Reconstructing human conditioning paradigms through molecular diagnostics, biomechanics, and luxury recovery sanctuaries. Capped at 300 active slots.
          </p>

          {/* Newsletter Box */}
          <div className="flex flex-col gap-2 mt-2">
            <span className="font-mono text-[9px] text-[#39FF14] uppercase tracking-widest font-bold">SUBSCRIBE REGISTER INDEX</span>
            <span className="text-white text-xs font-semibold block leading-tight">Get customized performance & biohacking briefing notes:</span>
            
            {!isSubscribed ? (
              <form onSubmit={handleSubscribeSubmit} className="flex gap-2 max-w-sm mt-1.5">
                <input
                  type="email"
                  required
                  placeholder="name@domain.com"
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  className="flex-1 h-11 px-4 rounded-xl border border-white/10 bg-white/3 text-xs text-white focus:outline-none focus:border-cyan-400"
                />
                <button
                  type="submit"
                  className="h-11 w-11 rounded-xl bg-[#00F0FF] hover:bg-white text-black flex items-center justify-center transition-colors cursor-pointer shrink-0"
                >
                  <Send className="h-4 w-4 fill-black text-black" />
                </button>
              </form>
            ) : (
              <div className="inline-flex items-center gap-1.5 bg-[#39FF14]/10 border border-[#39FF14]/20 p-3 rounded-xl max-w-sm text-xs text-[#39FF14] font-mono">
                <ShieldCheck className="h-4 w-4" />
                <span>Subscription Primed ● Security Sent</span>
              </div>
            )}
          </div>
        </div>

        {/* Quick navigation (3 cols) */}
        <div className="md:col-span-3 flex flex-col gap-4 text-left">
          <span className="font-mono text-[9px] text-gray-500 uppercase tracking-widest block font-bold">DIRECTORY CORRIDORS</span>
          
          <div className="grid grid-cols-2 gap-x-2 gap-y-3.5 text-xs text-gray-400">
            <button onClick={() => setCurrentPage('home')} className="hover:text-electric-blue text-left hover:underline cursor-pointer">Home</button>
            <button onClick={() => setCurrentPage('about')} className="hover:text-electric-blue text-left hover:underline cursor-pointer">About Us</button>
            <button onClick={() => setCurrentPage('programs')} className="hover:text-electric-blue text-left hover:underline cursor-pointer">Programs</button>
            <button onClick={() => setCurrentPage('trainers')} className="hover:text-electric-blue text-left hover:underline cursor-pointer">Trainers</button>
            <button onClick={() => setCurrentPage('membership')} className="hover:text-electric-blue text-left hover:underline cursor-pointer">Membership</button>
            <button onClick={() => setCurrentPage('transformations')} className="hover:text-electric-blue text-left hover:underline cursor-pointer">Transformations</button>
            <button onClick={() => setCurrentPage('blog')} className="hover:text-electric-blue text-left hover:underline cursor-pointer">Chronicles</button>
            <button onClick={() => setCurrentPage('contact')} className="hover:text-electric-blue text-left hover:underline cursor-pointer">Contact</button>
          </div>
        </div>

        {/* Contact credentials (4 cols) */}
        <div className="md:col-span-4 flex flex-col gap-4 text-left">
          <span className="font-mono text-[9px] text-gray-500 uppercase tracking-widest block font-bold">COMMUNICATION SIGNALS</span>
          
          <div className="flex flex-col gap-3 text-xs text-gray-400">
            <div className="flex gap-2 items-center">
              <MapPin className="h-4 w-4 text-electric-blue shrink-0" />
              <span>Suite 40, Limmatquai 18, Zurich Center</span>
            </div>
            <div className="flex gap-2 items-center">
              <Phone className="h-4 w-4 text-[#FF007A] shrink-0" />
              <span>+41 (44) 200-8888</span>
            </div>
            <div className="flex gap-2 items-center">
              <Mail className="h-4 w-4 text-neon-purple shrink-0" />
              <span>support@ironpulse.fitness</span>
            </div>
          </div>

          {/* Social icons */}
          <div className="flex gap-3.5 mt-4">
            <span className="h-10 w-10 rounded-xl bg-white/3 hover:bg-[#00F0FF]/15 border border-white/5 hover:border-[#00F0FF]/33 text-gray-400 hover:text-[#00F0FF] flex items-center justify-center transition-all cursor-pointer shadow">
              <Instagram className="h-4 w-4" />
            </span>
            <span className="h-10 w-10 rounded-xl bg-white/3 hover:bg-[#BD00FF]/15 border border-white/5 hover:border-[#BD00FF]/33 text-gray-400 hover:text-[#BD00FF] flex items-center justify-center transition-all cursor-pointer shadow">
              <Twitter className="h-4 w-4" />
            </span>
            <span className="h-10 w-10 rounded-xl bg-white/3 hover:bg-[#FF007A]/15 border border-white/5 hover:border-[#FF007A]/33 text-gray-400 hover:text-[#FF007A] flex items-center justify-center transition-all cursor-pointer shadow">
              <Linkedin className="h-4 w-4" />
            </span>
          </div>
        </div>

      </div>

      {/* Copyright rows */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 mt-16 pt-8 border-t border-white/5 flex flex-wrap justify-between items-center gap-4 text-[10px] text-gray-600 font-mono">
        <span>© 2026 IRON PULSE FITNESS SANCTUARIES LTD. ALL CONTRALATERAL RIGHTS RESERVED.</span>
        <div className="flex gap-4">
          <span className="hover:text-white cursor-default">BIOMETRIC SECURITY RULES</span>
          <span className="hover:text-white cursor-default">CYRO SAFETY INDEX</span>
        </div>
      </div>
    </footer>
  );
}
