import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Check, Flame, Award, Sliders, ChevronDown, ChevronUp, HelpCircle, ShieldAlert } from 'lucide-react';
import { MEMBERSHIPS } from '../data';

interface MembershipViewProps {
  onJoinClick: () => void;
  selectedTierId: string;
  setSelectedTierId: (tierId: string) => void;
}

const FAQS = [
  {
    q: 'What does molecular biometric screening involve?',
    a: 'Every member receives advanced physiological tracking: saliva and sweat biomarker collection (for baseline DNA sequences), joint kinetic acceleration diagnostics under live cameras, and complete neuromuscular fatigue evaluation. This ensures your customized workouts fit precise molecular tolerances.',
  },
  {
    q: 'Can I freeze or pause my luxury membership when traveling?',
    a: 'Absolutely. Pro and Black Obsidian VIP members can freeze their profiles directly inside the application for up to 90 days annually, securing their slot ratio. Because we limit access count to 300 active members per boutique, pausing your slot temporarily opens biometric ratios for waiting queues.',
  },
  {
    q: 'Are nitrogen cryotherapy sessions unlimited?',
    a: 'Yes, for Black Obsidian VIP members. Pro Elite members receive 3 complimentary cryo sessions per month with discounted booking rates of $35 thereafter. Basic Iron Access holders can purchase individual sessions inside our recovery suite.',
  },
  {
    q: 'Does Iron Pulse have international locations?',
    a: 'Yes, we host 18 boutique physical sanctuaries worldwide, spanning Tokyo, London, Zurich, New York, Beverly Hills, and Dubai. Your biometric credentials and custom supplemental profiles sync automatically to any location upon terminal check-in.',
  },
];

export default function MembershipView({ onJoinClick, selectedTierId, setSelectedTierId }: MembershipViewProps) {
  const [isAnnual, setIsAnnual] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const handleSelectPress = (tierId: string) => {
    setSelectedTierId(tierId);
    onJoinClick();
  };

  return (
    <div className="w-full relative overflow-hidden bg-luxury-black text-white py-32 px-4 md:px-8 selection:bg-electric-blue selection:text-black">
      {/* Background glowing decorations */}
      <div className="absolute top-[10%] right-[-10%] h-[400px] w-[400px] rounded-full bg-cyan-500/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[20%] left-[-10%] h-[500px] w-[500px] rounded-full bg-neon-purple/5 blur-[130px] pointer-events-none" />

      <div className="max-w-6xl mx-auto flex flex-col gap-16 relative z-10 text-left">
        
        {/* HEADER */}
        <div className="text-center flex flex-col items-center gap-1.5">
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-neon-purple/30 bg-neon-purple/5 text-xs text-neon-purple tracking-widest font-mono uppercase">
            <Award className="h-3.5 w-3.5" /> LUXURY MEMBERSHIPS
          </div>
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold uppercase tracking-tight text-white leading-none mt-2">
            PREMIUM SANCTUARY <span className="inline-block pr-3 pl-1 bg-gradient-to-r from-electric-blue via-neon-purple to-neon-pink bg-clip-text text-transparent italic">SCHEME</span>
          </h1>
          <p className="text-gray-400 text-sm max-w-lg mt-3 text-center">
            To preserve supreme comfort, we strictly regulate active membership ratios. Select an access pathway below.
          </p>

          {/* BILLING TOGGLE */}
          <div className="flex items-center gap-3 bg-white/5 border border-white/10 p-1.5 rounded-full mt-10">
            <button
              onClick={() => setIsAnnual(false)}
              className={`px-6 py-2 rounded-full font-display text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                !isAnnual
                  ? 'bg-electric-blue text-black shadow-[0_0_15px_rgba(0,240,255,0.3)]'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Monthly Base Price
            </button>
            <button
              onClick={() => setIsAnnual(true)}
              className={`px-6 py-2 rounded-full font-display text-xs font-bold uppercase tracking-wider transition-all cursor-pointer relative ${
                isAnnual
                  ? 'bg-gradient-to-r from-electric-blue to-neon-purple text-white shadow-[0_0_15px_rgba(0,240,255,0.3)]'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Annual Saver <span className="absolute -top-3.5 -right-3.5 bg-neon-pink text-white text-[8px] font-bold px-2 py-0.5 rounded-full font-mono animate-bounce shadow">SAVE 20%</span>
            </button>
          </div>
        </div>

        {/* PRICING SCHEME CARD ROWS */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch pt-6">
          {MEMBERSHIPS.map((mem) => {
            const price = isAnnual ? mem.priceYearly : mem.priceMonthly;
            return (
              <motion.div
                key={mem.id}
                whileHover={{ y: -6 }}
                className={`relative rounded-3xl glassmorphism bg-gradient-to-b from-white/3 to-transparent p-6 md:p-8 flex flex-col justify-between border ${mem.accent} overflow-hidden`}
              >
                {/* Badge decoration */}
                {mem.badgeText && (
                  <span className="absolute top-5 right-5 font-mono text-[9px] uppercase tracking-widest text-[#00F0FF] bg-[#00F0FF]/10 px-2.5 py-1 rounded-full border border-[#00F0FF]/20">
                    {mem.badgeText}
                  </span>
                )}

                <div>
                  {/* Name */}
                  <span className="font-mono text-[9px] uppercase tracking-widest text-gray-500 block font-bold">ACCESS SYSTEM</span>
                  <h3 className="font-display text-2xl font-black uppercase text-white mt-1.5">{mem.name}</h3>
                  <p className="text-gray-400 text-xs leading-relaxed mt-4.5 min-h-[44px]">
                    {mem.description}
                  </p>

                  {/* Price */}
                  <div className="flex items-baseline gap-1 mt-6">
                    <span className="font-mono text-3xl font-black text-white text-glow-blue">${price}</span>
                    <span className="text-gray-500 font-mono text-xs">/ month billed {isAnnual ? 'annually' : 'monthly'}</span>
                  </div>

                  {/* Highlights checklist */}
                  <hr className="border-white/5 my-6" />
                  <div className="flex flex-col gap-3">
                    <span className="font-mono text-[8.5px] text-gray-500 uppercase tracking-widest block font-bold">BIOMETRIC SANCTUARY PRIVILEGES:</span>
                    {mem.features.map((feat, i) => (
                      <div key={i} className="flex gap-2.5 items-start text-xs">
                        {feat.included ? (
                          <Check className="h-4 w-4 text-[#39FF14] shrink-0 mt-0.5" />
                        ) : (
                          <span className="h-4 w-4 text-gray-700 shrink-0 mt-0.5 text-center font-bold">×</span>
                        )}
                        <span className={feat.included ? 'text-gray-300' : 'text-gray-650 line-through'}>{feat.name}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Booking Button launcher */}
                <button
                  onClick={() => handleSelectPress(mem.id)}
                  className={`w-full py-4 rounded-xl font-display text-xs font-bold uppercase tracking-widest mt-8 transition-all cursor-pointer text-center ${
                    mem.isPopular
                      ? 'bg-gradient-to-r from-electric-blue to-purple-600 hover:from-white hover:to-white text-white hover:text-black shadow-[0_0_20px_rgba(0,240,255,0.3)]'
                      : 'border border-white/10 hover:border-electric-blue hover:text-electric-blue text-white bg-white/2'
                  }`}
                >
                  Configure My Access Slot
                </button>
              </motion.div>
            );
          })}
        </div>

        {/* COMPARISON QUICK ASSURANCE BANNER */}
        <div className="flex items-start gap-4 p-5 rounded-2xl border border-white/5 bg-white/1.5 mt-8 max-w-4xl mx-auto">
          <ShieldAlert className="h-5 w-5 text-neon-pink shrink-0 mt-0.5" />
          <div className="text-left">
            <span className="text-white font-bold text-xs uppercase font-display block">Secure Slot Allocations Constraint</span>
            <p className="text-gray-400 text-xs mt-1 leading-normal">
              To prioritize pristine performance levels, we only onboard up to 300 active slots per facility. Upon payment clearance, your molecular sequences are booked 7 days ahead for active physical profiling setup.
            </p>
          </div>
        </div>

        {/* LUXURY FAQ ACCORDION */}
        <div className="mt-16 flex flex-col gap-8 border-t border-white/5 pt-16 max-w-3xl mx-auto w-full">
          <div className="text-center flex flex-col items-center gap-1">
            <span className="font-mono text-xs text-[#BD00FF] uppercase block tracking-wider">RESOLVING CONCERNS</span>
            <h2 className="font-display text-2xl md:text-3xl font-bold uppercase tracking-tight text-white">
              MEMBERSHIP REGISTRATION <span className="text-glow-purple">FAQS</span>
            </h2>
          </div>

          <div className="flex flex-col gap-3 mt-4">
            {FAQS.map((faq, idx) => {
              const isSelected = openFaqIndex === idx;
              return (
                <div
                  key={idx}
                  className="rounded-2xl border border-white/5 bg-white/2 overflow-hidden transition-colors"
                >
                  <button
                    onClick={() => setOpenFaqIndex(isSelected ? null : idx)}
                    className="w-full py-5 px-6 flex justify-between items-center text-left text-white hover:text-electric-blue transition-colors cursor-pointer"
                  >
                    <span className="font-display text-sm md:text-base font-bold uppercase tracking-wide">{faq.q}</span>
                    {isSelected ? <ChevronUp className="h-4.5 w-4.5 text-electric-blue" /> : <ChevronDown className="h-4.5 w-4.5 text-gray-500" />}
                  </button>

                  <AnimatePresence>
                    {isSelected && (
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: 'auto' }}
                        exit={{ height: 0 }}
                        className="overflow-hidden"
                      >
                        <p className="px-6 pb-5 text-gray-400 text-xs leading-relaxed border-t border-white/3 pt-3.5">
                          {faq.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
}
