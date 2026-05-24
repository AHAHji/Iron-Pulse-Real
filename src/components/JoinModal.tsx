import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Flame, Shield, Check, Cpu } from 'lucide-react';
import { MEMBERSHIPS } from '../data';

interface JoinModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedTierId?: string;
}

export default function JoinModal({ isOpen, onClose, selectedTierId = 'tier_pro' }: JoinModalProps) {
  const [tier, setTier] = useState(selectedTierId);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    startDate: '',
    goal: 'physique',
    terms: false,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);

  const scrollContainerRef = useRef<HTMLDivElement | null>(null);

  // MANAGE NATIVE HIGH PERFORMANCE WHEEL AND TRACKPAD SCROLLING EVENTS FOR MODAL GESTURES
  useEffect(() => {
    const el = scrollContainerRef.current;
    if (!el || !isOpen) return;

    const handleWheel = (e: WheelEvent) => {
      // Isolate wheel triggers so outer-wrapper smooth scrolling library doesn't suppress scroll momentum
      e.stopPropagation();

      const isScrollable = el.scrollHeight > el.clientHeight;
      if (!isScrollable) return;

      const delta = e.deltaY;
      el.scrollTop += delta;

      // Prevent parent scroll event ONLY when inside vertical boundaries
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
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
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
  }, [isOpen, onClose]);

  const selectedTierData = MEMBERSHIPS.find(t => t.id === tier);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.firstName || !formData.email || !formData.startDate) {
      alert("Please fill in required premium fields.");
      return;
    }
    setIsSubmitting(true);

    // Simulate futuristic biometric sync
    setTimeout(() => {
      setIsSubmitting(false);
      setIsCompleted(true);
    }, 1800);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
        {/* Backdrop glassmorphism */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/80 backdrop-blur-md"
        />

        {/* Modal Main Frame */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 30 }}
          className="relative w-full max-w-2xl max-h-[85vh] md:max-h-[90vh] rounded-3xl glassmorphism border border-white/10 bg-luxury-navy/95 shadow-[0_0_50px_rgba(0,240,255,0.3)] z-10 flex flex-col overflow-hidden text-left"
          data-lenis-prevent="true"
        >
          {/* Close button with hover expand */}
          <button
            onClick={onClose}
            className="absolute top-5 right-5 flex h-10 w-10 items-center justify-center rounded-full border border-white/10 hover:border-neon-pink/50 text-gray-400 hover:text-white transition-all bg-white/5 cursor-pointer z-20"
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
            {!isCompleted ? (
              <form onSubmit={handleSubmit} className="flex flex-col gap-6">
              {/* Header Title */}
              <div>
                <div className="flex items-center gap-2 mb-2 text-glow-blue">
                  <Flame className="h-5 w-5 text-electric-blue text-glow" />
                  <span className="font-mono text-xs uppercase tracking-widest text-electric-blue">Biometric Priming Session</span>
                </div>
                <h3 className="font-display text-2xl md:text-3xl font-bold text-white tracking-tight">
                  START YOUR <span className="bg-gradient-to-r from-electric-blue via-neon-purple to-neon-pink bg-clip-text text-transparent">LEGACY</span>
                </h3>
                <p className="text-gray-400 text-sm mt-1">
                  Access the ultimate performance sanctuary. Prepare your physical profile.
                </p>
              </div>

              {/* Form Areas */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="font-display text-[10px] uppercase font-semibold text-gray-400 tracking-wider">First Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="Enter first name"
                    value={formData.firstName}
                    onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                    className="h-11 px-4 rounded-xl border border-white/10 bg-white/5 text-white focus:outline-none focus:border-electric-blue/70 focus:ring-1 focus:ring-electric-blue/30 text-sm transition-all"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="font-display text-[10px] uppercase font-semibold text-gray-400 tracking-wider">Last Name</label>
                  <input
                    type="text"
                    placeholder="Enter last name"
                    value={formData.lastName}
                    onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                    className="h-11 px-4 rounded-xl border border-white/10 bg-white/5 text-white focus:outline-none focus:border-electric-blue/70 focus:ring-1 focus:ring-electric-blue/30 text-sm transition-all"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="font-display text-[10px] uppercase font-semibold text-gray-400 tracking-wider">Secure Email Address *</label>
                  <input
                    type="email"
                    required
                    placeholder="Enter email address"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="h-11 px-4 rounded-xl border border-white/10 bg-white/5 text-white focus:outline-none focus:border-electric-blue/70 focus:ring-1 focus:ring-electric-blue/30 text-sm transition-all"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="font-display text-[10px] uppercase font-semibold text-gray-400 tracking-wider">Mobile Contact</label>
                  <input
                    type="tel"
                    placeholder="+1 (555) 000-0000"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="h-11 px-4 rounded-xl border border-white/10 bg-white/5 text-white focus:outline-none focus:border-electric-blue/70 focus:ring-1 focus:ring-electric-blue/30 text-sm transition-all"
                  />
                </div>
              </div>

              {/* Tier Selection Pills */}
              <div className="flex flex-col gap-2">
                <label className="font-display text-[10px] uppercase font-semibold text-gray-400 tracking-wider">Select Premium Access Level</label>
                <div className="grid grid-cols-3 gap-2">
                  {MEMBERSHIPS.map((mem) => {
                    const selected = tier === mem.id;
                    return (
                      <button
                        type="button"
                        key={mem.id}
                        onClick={() => setTier(mem.id)}
                        className={`py-3 px-3 rounded-2xl border text-center transition-all cursor-pointer relative overflow-hidden ${
                          selected
                            ? 'border-electric-blue bg-electric-blue/10 text-white shadow-[0_0_15px_rgba(0,240,255,0.15)] font-bold'
                            : 'border-white/5 bg-white/5 text-gray-400 hover:border-white/10 hover:text-white'
                        }`}
                      >
                        <span className="block text-xs uppercase tracking-wide truncate">{mem.name}</span>
                        <span className="block text-xs text-gray-500 font-mono mt-0.5">${mem.priceMonthly}/mo</span>
                        {selected && (
                          <span className="absolute bottom-1 right-2 block text-[8px] text-electric-blue font-mono font-bold">● SELECTED</span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Tier Pricing display details preview */}
              {selectedTierData && (
                <div className="border border-white/5 rounded-2xl p-4 bg-white/3 flex items-center justify-between text-xs">
                  <div>
                    <span className="text-gray-400 block font-mono">SELECTED RECOVERY SUITE</span>
                    <span className="text-white font-semibold mt-0.5 block">{selectedTierData.name} inclusions:</span>
                    <span className="text-gray-400 block mt-0.5 line-clamp-1">✅ {selectedTierData.features[3].name}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-white text-lg font-bold font-mono">${selectedTierData.priceMonthly}</span>
                    <span className="text-gray-500 block font-mono">monthly billed</span>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="font-display text-[10px] uppercase font-semibold text-gray-400 tracking-wider">Anticipated Start Date *</label>
                  <input
                    type="date"
                    required
                    value={formData.startDate}
                    onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                    className="h-11 px-4 rounded-xl border border-white/10 bg-white/5 text-white focus:outline-none focus:border-electric-blue/70 focus:ring-1 focus:ring-electric-blue/30 text-sm transition-all"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="font-display text-[10px] uppercase font-semibold text-gray-400 tracking-wider">Primary Wellness Objective</label>
                  <select
                    value={formData.goal}
                    onChange={(e) => setFormData({ ...formData, goal: e.target.value })}
                    className="h-11 px-4 rounded-xl border border-white/10 bg-white/5 text-white focus:outline-none focus:border-electric-blue/70 focus:ring-1 focus:ring-electric-blue/30 text-sm transition-all bg-luxury-navy"
                  >
                    <option value="physique">Greek Golden Proportion (Bodybuilding)</option>
                    <option value="fatloss">Subcutaneous Shred (Fat Loss HIIT)</option>
                    <option value="athletic">Apex Agility (Functional Athleticism)</option>
                    <option value="mind-body">Zenith BioFlow (Mental Balance & Stretch)</option>
                    </select>
                </div>
              </div>

              {/* Consent check */}
              <label className="flex items-start gap-2.5 cursor-pointer group mt-2">
                <input
                  type="checkbox"
                  required
                  checked={formData.terms}
                  onChange={(e) => setFormData({ ...formData, terms: e.target.checked })}
                  className="mt-0.5 rounded border-white/10 bg-white/5 text-electric-blue focus:ring-electric-blue focus:ring-offset-0"
                />
                <span className="text-xs text-gray-400 group-hover:text-gray-300 transition-colors">
                  I agree to the <span className="text-electric-blue hover:underline">Genetic Biometric Regulations Agreement</span> and understand that Iron Pulse operates on full molecular screening procedures.
                </span>
              </label>

              {/* Submit CTA */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="group relative h-13 rounded-xl overflow-hidden bg-gradient-to-r from-electric-blue via-neon-purple to-neon-pink p-0.5 mt-2 transition-transform duration-300 hover:scale-[1.01] active:scale-95 cursor-pointer disabled:opacity-50"
              >
                <div className="flex h-full w-full items-center justify-center rounded-[10px] bg-luxury-black font-display text-xs font-bold uppercase tracking-widest text-white transition-colors duration-300 group-hover:bg-transparent">
                  {isSubmitting ? (
                    <span className="flex items-center gap-2">
                      <Cpu className="h-4 w-4 animate-spin text-electric-blue" />
                      Inverting Molecular Sequence...
                    </span>
                  ) : (
                    <span className="flex items-center gap-2">
                      Initialize My Profile <Flame className="h-4 w-4 text-neon-pink" />
                    </span>
                  )}
                </div>
              </button>
            </form>
          ) : (
            /* Successful Access Granted Frame */
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-center py-10 flex flex-col items-center justify-center"
            >
              <div className="relative mb-6">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', delay: 0.2 }}
                  className="h-20 w-20 rounded-full bg-gradient-to-tr from-cyan-400 to-indigo-600 flex items-center justify-center p-1 text-white shadow-[0_0_30px_rgba(0,240,255,0.4)]"
                >
                  <Check className="h-10 w-10 stroke-[3]" />
                </motion.div>
                {/* Floating particles around circle */}
                <span className="absolute -top-1 -right-1 h-3 w-3 rounded-full bg-neon-pink animate-ping" />
                <span className="absolute -bottom-1 -left-1 h-3.5 w-3.5 rounded-full bg-neon-purple animate-pulse" />
              </div>

              <h3 className="font-display text-3xl font-bold tracking-tight text-white uppercase">
                Access <span className="bg-gradient-to-r from-electric-blue to-neon-purple bg-clip-text text-transparent">Granted</span>
              </h3>
              
              <div className="inline-flex gap-1.5 items-center justify-center bg-white/5 px-4 py-1.5 rounded-full border border-white/10 mt-3 mb-6">
                <Shield className="h-3.5 w-3.5 text-neon-green" />
                <span className="font-mono text-[10px] tracking-widest text-[#39FF14] uppercase">Identity Authenticated ● Biometric Active</span>
              </div>

              <p className="max-w-md mx-auto text-gray-400 text-sm leading-relaxed">
                Welcome, <span className="text-white font-bold">{formData.firstName}</span>. Your personalized physical capsule is primed for launch. We have reserved your genetic profiling slot for <span className="text-white font-mono">{formData.startDate}</span>. 
              </p>

              <div className="text-xs text-gray-500 font-mono italic mt-4 bg-white/3 border border-white/5 py-2 px-6 rounded-xl">
                Secured Invitation Profile: IP-FIT-{Math.floor(100000 + Math.random() * 900000)}
              </div>

              <button
                onClick={() => {
                  onClose();
                  // Reset form states for clean future toggle
                  setTimeout(() => {
                    setIsCompleted(false);
                    setFormData({
                      firstName: '',
                      lastName: '',
                      email: '',
                      phone: '',
                      startDate: '',
                      goal: 'physique',
                      terms: false,
                    });
                  }, 400);
                }}
                className="mt-8 px-8 py-3.5 rounded-xl font-display text-xs font-bold uppercase tracking-widest text-white border border-white/10 bg-white/5 hover:border-electric-blue hover:text-electric-blue transition-all cursor-pointer shadow-[0_0_15px_rgba(255,255,255,0.02)] hover:shadow-[0_0_15px_rgba(0,240,255,0.15)]"
              >
                Close Secure Portal
              </button>
            </motion.div>
          )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
