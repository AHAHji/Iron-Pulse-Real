import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Award, Star, Compass, Flame, Users, Calendar, Clock, Sparkles, X, Mail, ChevronRight } from 'lucide-react';
import { Trainer } from '../types';
import { TRAINERS } from '../data';

export default function TrainersView() {
  const [selectedTrainer, setSelectedTrainer] = useState<Trainer | null>(null);
  const [bookingDate, setBookingDate] = useState('');
  const [bookingTime, setBookingTime] = useState('09:00');
  const [bookingGoal, setBookingGoal] = useState('Strength Priming');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isBooked, setIsBooked] = useState(false);

  const scrollContainerRef = useRef<HTMLDivElement | null>(null);

  // MANAGE GESTURE SCROLLING EVENT FALLBACK FOR HIGH-RESOLUTION TRACKPAD AND MOUSE WHEELS
  useEffect(() => {
    const el = scrollContainerRef.current;
    if (!el || !selectedTrainer) return;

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
  }, [selectedTrainer]);

  useEffect(() => {
    if (!selectedTrainer) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleClose();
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
  }, [selectedTrainer]);

  const handleBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingDate) {
      alert("Please configure a valid reservation calendar slot.");
      return;
    }
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsBooked(true);
    }, 1500);
  };

  const handleClose = () => {
    setSelectedTrainer(null);
    setIsBooked(false);
    setBookingDate('');
  };

  return (
    <div className="w-full relative overflow-hidden bg-luxury-black text-white py-32 px-4 md:px-8 selection:bg-electric-blue selection:text-black">
      {/* Background neon blurs */}
      <div className="absolute top-[20%] right-[-15%] h-[400px] w-[400px] rounded-full bg-neon-pink/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[20%] left-[-15%] h-[500px] w-[500px] rounded-full bg-electric-blue/5 blur-[130px] pointer-events-none" />

      <div className="max-w-6xl mx-auto flex flex-col gap-12 relative z-10 text-left">
        
        {/* HEADER SECTION */}
        <div className="text-center flex flex-col items-center gap-1.5">
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-electric-blue/30 bg-electric-blue/5 text-xs text-electric-blue tracking-widest font-mono uppercase">
            <Users className="h-3.5 w-3.5" /> WORLD-CLASS MASTERS
          </div>
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold uppercase tracking-tight text-white leading-none mt-2">
            ELITE BIOLOGICAL <span className="bg-gradient-to-r from-electric-blue via-neon-purple to-neon-pink bg-clip-text text-transparent">CREATIVE</span>
          </h1>
          <p className="text-gray-400 text-sm max-w-lg mt-3 text-center">
            Your physical architecture deserves world-champion guidance. Train directly with certified clinical athletic leaders.
          </p>
        </div>

        {/* TRAINERS MULTIDIMENSIONAL CARD ROW */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-6">
          {TRAINERS.map((tr) => (
            <motion.div
              key={tr.id}
              whileHover={{ y: -6 }}
              className="group rounded-3xl glassmorphism border border-white/5 bg-gradient-to-br from-white/3 via-transparent to-transparent flex flex-col md:flex-row overflow-hidden relative"
            >
              {/* Image side content */}
              <div className="w-full md:w-[45%] h-72 md:h-initial overflow-hidden relative">
                <img
                  src={tr.avatar}
                  alt={tr.name}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-luxury-navy via-transparent to-transparent" />
                
                {/* Floating rating indicators */}
                <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 bg-black/60 border border-white/10 p-1.5 px-3 rounded-full text-xs font-mono backdrop-blur-md">
                  <Star className="h-3.5 w-3.5 fill-neon-gold text-neon-gold" />
                  <span className="text-white font-bold">{tr.rating.toFixed(1)} STATUS</span>
                </div>
              </div>

              {/* Text side content */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <span className="font-mono text-[9px] uppercase tracking-widest text-[#00F0FF] block">
                    {tr.role}
                  </span>
                  
                  <h3 className="font-display text-xl font-bold text-white uppercase mt-1 tracking-tight">
                    {tr.name}
                  </h3>

                  <p className="text-gray-400 text-xs leading-relaxed mt-3.5 line-clamp-3">
                    {tr.bio}
                  </p>

                  {/* Certifications and expertise indicators */}
                  <div className="flex flex-col gap-2 mt-4 pt-4 border-t border-white/5">
                    <span className="font-mono text-[8.5px] text-gray-500 uppercase tracking-widest block font-bold">PRIMARY EXCHANGES</span>
                    <div className="flex flex-wrap gap-1.5 mt-0.5">
                      {tr.expertise.map((exp, i) => (
                        <span key={i} className="text-[9px] font-mono bg-white/5 border border-white/15 px-2.5 py-1 rounded text-gray-300">
                          {exp}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Booking Button */}
                <button
                  onClick={() => setSelectedTrainer(tr)}
                  className="group/btn w-full py-3.5 rounded-2xl border border-white/5 hover:border-electric-blue hover:text-electric-blue transition-all cursor-pointer font-display text-xs font-bold uppercase tracking-widest text-white mt-6 flex items-center justify-center gap-1.5"
                >
                  Brief Evaluation <ChevronRight className="h-4 w-4 text-gray-500 group-hover/btn:translate-x-1 transition-transform group-hover/btn:text-electric-blue" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* DETAILED BOOKING EVAL OVERLAY POPUP */}
        <AnimatePresence>
          {selectedTrainer && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={handleClose}
                className="absolute inset-0 bg-black/80 backdrop-blur-md"
              />

              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 30 }}
                className="relative w-full max-w-lg max-h-[85vh] md:max-h-[90vh] rounded-3xl glassmorphism border border-white/10 bg-luxury-navy/95 shadow-[0_0_50px_rgba(0,240,255,0.25)] z-10 flex flex-col overflow-hidden text-left"
                data-lenis-prevent="true"
              >
                {/* Close */}
                <button
                  onClick={handleClose}
                  className="absolute top-5 right-5 flex h-10 w-10 items-center justify-center rounded-full border border-white/10 hover:border-[#FF007A]/55 text-gray-400 hover:text-white transition-all bg-white/5 cursor-pointer z-20"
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
                  {!isBooked ? (
                  <form onSubmit={handleBooking} className="flex flex-col gap-5 text-left">
                    <div>
                      <div className="flex items-center gap-1.5 text-glow-blue mb-1">
                        <Flame className="h-4 w-4 text-electric-blue" />
                        <span className="font-mono text-[9px] uppercase tracking-widest text-electric-blue">Physical Briefing Reservation</span>
                      </div>
                      <h3 className="font-display text-2xl font-bold uppercase text-white leading-tight">
                        EVAL WITH <span className="bg-gradient-to-r from-electric-blue to-purple-600 bg-clip-text text-transparent">{selectedTrainer.name.split(' ')[0]}</span>
                      </h3>
                      <p className="text-gray-400 text-xs mt-1.5 leading-normal">
                        Sync with {selectedTrainer.name} to customize performance indices, hormone screening, and recovery.
                      </p>
                    </div>

                    {/* Certifications highlights list */}
                    <div className="bg-white/3 border border-white/5 rounded-2xl p-4 text-xs flex flex-col gap-2">
                      <span className="font-mono text-[9.5px] uppercase tracking-widest text-gray-500 font-bold block">VERIFIED PERFORMANCE CREDENTIALS:</span>
                      {selectedTrainer.certifications.map((cer, i) => (
                        <div key={i} className="flex gap-2 items-center text-gray-300">
                          <Award className="h-3.5 w-3.5 text-electric-blue shrink-0" />
                          <span>{cer}</span>
                        </div>
                      ))}
                    </div>

                    {/* Form Fields Inputs */}
                    <div className="grid grid-cols-2 gap-4">
                      <div className="flex flex-col gap-1">
                        <label className="font-display text-[9px] uppercase font-semibold text-gray-450 tracking-wider">Configure Date *</label>
                        <input
                          type="date"
                          required
                          value={bookingDate}
                          onChange={(e) => setBookingDate(e.target.value)}
                          className="h-11 px-3.5 rounded-xl border border-white/10 bg-white/3 text-white focus:outline-none focus:border-electric-blue/70 text-sm"
                        />
                      </div>

                      <div className="flex flex-col gap-1">
                        <label className="font-display text-[9px] uppercase font-semibold text-gray-450 tracking-wider">Configure Target Time</label>
                        <select
                          value={bookingTime}
                          onChange={(e) => setBookingTime(e.target.value)}
                          className="h-11 px-3 rounded-xl border border-white/10 bg-white/3 text-white focus:outline-none focus:border-electric-blue/70 text-sm bg-luxury-navy"
                        >
                          <option value="08:00">08:00 AM Primary</option>
                          <option value="11:30">11:30 AM Mid-Day</option>
                          <option value="15:00">03:00 PM Afternoon</option>
                          <option value="18:30">06:30 PM Sunset</option>
                        </select>
                      </div>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label className="font-display text-[9px] uppercase font-semibold text-gray-450 tracking-wider font-bold">Operational Focus Goal</label>
                      <select
                        value={bookingGoal}
                        onChange={(e) => setBookingGoal(e.target.value)}
                        className="h-11 px-3 rounded-xl border border-white/10 bg-white/3 text-white focus:outline-none focus:border-electric-blue/70 text-sm bg-luxury-navy"
                      >
                        <option value="Strength Priming">Anabolic Strength overload testing</option>
                        <option value="Cellular Cardio Shred">Cellular metabolics aerobic shred</option>
                        <option value="Olympic Joint alignment">Flexibility, joint decompression</option>
                        <option value="Hormonal Profile Setup">Nutrition molecular sequencing consultation</option>
                      </select>
                    </div>

                    {/* Action */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-4 rounded-xl font-display text-xs font-bold uppercase tracking-widest text-black bg-[#00F0FF] hover:bg-white shadow-[0_0_20px_rgba(0,240,255,0.3)] transition-colors mt-2"
                    >
                      {isSubmitting ? 'Biometric Sync Running...' : 'Reserve Secure Briefing'}
                    </button>
                  </form>
                ) : (
                  /* Successful scheduling */
                  <div className="text-center py-6 flex flex-col items-center gap-4">
                    <div className="h-16 w-16 rounded-full bg-gradient-to-tr from-cyan-400 to-indigo-600 flex items-center justify-center p-1 text-white shadow-[0_0_20px_rgba(0,240,255,0.3)]">
                      <Clock className="h-8 w-8 text-glow-blue" />
                    </div>

                    <h3 className="font-display text-2xl font-bold text-white uppercase tracking-tight mt-2">
                      Briefing <span className="text-electric-blue">Reserved</span>
                    </h3>
                    
                    <p className="text-gray-400 text-xs leading-relaxed max-w-sm">
                      Your evaluation coordinates with <span className="text-white font-bold">{selectedTrainer.name}</span> have compiled. We have secured your appointment placeholder for <span className="text-white font-semibold font-mono">{bookingDate}</span> at <span className="text-white font-semibold font-mono">{bookingTime}</span>.
                    </p>

                    <div className="text-[10px] text-gray-500 font-mono italic mt-2 bg-white/3 py-2 px-4 rounded-lg border border-white/5">
                      Check your designated client dashboard for active invitations.
                    </div>

                    <button
                      onClick={handleClose}
                      className="mt-6 px-8 py-3 rounded-xl font-display text-xs font-bold uppercase tracking-widest text-white border border-white/10 bg-white/5 hover:border-electric-blue hover:text-electric-blue transition-colors cursor-pointer"
                    >
                      Confirm
                    </button>
                  </div>
                )}
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}
