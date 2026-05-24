import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Mail, Phone, MapPin, Clock, Send, MessageSquare, ShieldCheck, Flame, Cpu, Globe, 
  Sparkles, ChevronRight, Zap, Award, Target, HelpCircle, CheckCircle, Calendar, 
  User, PhoneCall, Layers, RefreshCw, Star, Info
} from 'lucide-react';
import { handleFAQMatch, chatbotAPI, RECOMMENDATIONS } from '../lib/chatbotService';

interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  time: string;
  isPromoRecommend?: boolean;
  bookingTicket?: {
    id: string;
    name: string;
    goal: string;
    tier: string;
    dateTime: string;
    trainer: string;
    timestamp: string;
  };
}

const BOUTIQUE_LOCATIONS = [
  { city: 'Zurich Center', cord: 'Suite 40, Limmatquai 18', country: 'Switzerland' },
  { city: 'Beverly Hills', cord: 'Avenue of the Stars 1200', country: 'United States' },
  { city: 'Tokyo Ginza', cord: 'Chome-5-1 Ginza, Chuo City', country: 'Japan' },
];

export default function ContactView() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '', topic: 'onboarding' });
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [isSendingMessage, setIsSendingMessage] = useState(false);

  // Advanced Interactive Stateful Chatbot state machine with warm premium greetings
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    { 
      id: 'init-1', 
      sender: 'ai', 
      text: 'Welcome to the Iron Pulse Sanctuary. I am your personal performance and wellness concierge.\n\nEvery physical refinement starts with a clear, custom intention. How may I support and guide your fitness evolution today?\n\nFeel free to ask me anything about our specialized training programs, pricing plans, locations, or simply tap "Book Consultation" below to start your private diagnostic assessment.', 
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) 
    },
  ]);
  const [chatInput, setChatInput] = useState('');
  const [attendantTyping, setAttendantTyping] = useState(false);
  
  // Interactive guided dialog wizard params for consultation appointment bookings
  const [bookingStep, setBookingStep] = useState<number>(0); 
  const [bookingData, setBookingData] = useState({
    name: '',
    email: '',
    phone: '',
    goal: '',
    tier: '',
    dateTime: '',
    trainer: ''
  });

  const chatContainerRef = useRef<HTMLDivElement | null>(null);
  const focusScrollRef = useRef<number>(0);

  // Auto-scroll logic targeting newest messages smoothly inside the container
  const scrollToBottom = () => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTo({
        top: chatContainerRef.current.scrollHeight,
        behavior: 'smooth'
      });
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [chatMessages, attendantTyping]);

  // HIGH-RESOLUTION TOUCHPAD & SCROLLWHEEL DEVISE NATIVE LISTENER BINDING
  useEffect(() => {
    const el = chatContainerRef.current;
    if (!el) return;

    const handleWheel = (e: WheelEvent) => {
      // Prevent parent scroll & let local container handle trackpad gestures naturally
      e.stopPropagation();

      const isScrollable = el.scrollHeight > el.clientHeight;
      if (!isScrollable) return;

      const delta = e.deltaY;
      el.scrollTop += delta;

      // Prevent default document level scrolling only if inner panel has room to scroll
      const isDown = delta > 0;
      const hasRoom = isDown 
        ? el.scrollTop < el.scrollHeight - el.clientHeight - 1
        : el.scrollTop > 1;

      if (hasRoom) {
        e.preventDefault();
      }
    };

    // Mount with passive: false to allow e.preventDefault() to function properly
    el.addEventListener('wheel', handleWheel, { passive: false });
    return () => {
      el.removeEventListener('wheel', handleWheel);
    };
  }, []);

  // FOCUS/BLUR SCROLL SHIFT DEFENDER BINDING
  const handleInputFocus = () => {
    focusScrollRef.current = window.scrollY;

    // Freeze global Lenis smooth scrolling to preserve absolute stability
    if ((window as any).lenis) {
      (window as any).lenis.stop();
    }

    // Resolve native mobile/browser automatic viewport alignment jump
    setTimeout(() => {
      if (window.scrollY !== focusScrollRef.current) {
        window.scrollTo({ top: focusScrollRef.current, behavior: 'instant' as any });
      }
    }, 10);
  };

  const handleInputBlur = () => {
    // Unfreeze Lenis smooth scroll once focus is dropped
    if ((window as any).lenis) {
      (window as any).lenis.start();
    }
  };

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSendingMessage(true);
    setTimeout(() => {
      setIsSendingMessage(false);
      setFormSubmitted(true);
      
      chatbotAPI.saveInquiry(
        `Form Inquiry: ${formData.message} [Topic: ${formData.topic}]`,
        `Direct Form Portal Submission (${formData.email})`
      );
    }, 1500);
  };

  const handleResetChat = () => {
    setBookingStep(0);
    setBookingData({
      name: '',
      email: '',
      phone: '',
      goal: '',
      tier: '',
      dateTime: '',
      trainer: ''
    });
    setChatMessages([
      { 
        id: 'reset-init', 
        sender: 'ai', 
        text: 'Welcome back. Your chat session is cleared. I am ready to guide your athletic goals or map out an elite membership pathway. What is on your mind today?', 
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) 
      }
    ]);
  };

  // Core dialog flow controller representing rule engine / wizard stages
  const handleNextBookingStep = (userInput: string, stepOverride?: number) => {
    const currentStep = stepOverride !== undefined ? stepOverride : bookingStep;
    const timeString = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    // Append user's input as immediate bubble
    const userMsgId = 'user-msg-' + Date.now();
    const newUserMsg: ChatMessage = {
      id: userMsgId,
      sender: 'user',
      text: userInput,
      time: timeString
    };
    setChatMessages((prev) => [...prev, newUserMsg]);
    setAttendantTyping(true);

    setTimeout(() => {
      let nextStep = currentStep + 1;
      let aiPrompt = '';
      let updatedBookingData = { ...bookingData };

      switch (currentStep) {
        case 1: // Handled goal setting
          updatedBookingData.goal = userInput;
          aiPrompt = `Goal logged: **${userInput}**. Next step: Which elite membership pathway do you feel aligns with your lifestyle?`;
          break;
        case 2: // Handled tier choice
          updatedBookingData.tier = userInput;
          aiPrompt = `Splendid choice. You have selected **${userInput}**. To construct your private bio-profile, may I have your full name, please?`;
          break;
        case 3: // Handled Name input
          updatedBookingData.name = userInput;
          aiPrompt = `It is an honor to connect with you, **${userInput}**. What is your primary email address so we can coordinate your private diagnostic overview details?`;
          break;
        case 4: // Handled Email input
          updatedBookingData.email = userInput;
          aiPrompt = `Email saved. To ensure direct, private communication with our master coaching staff, please enter your contact phone number.`;
          break;
        case 5: // Handled Phone input
          updatedBookingData.phone = userInput;
          aiPrompt = `Phone coordinate logged: **${userInput}**. What date and time (e.g. Monday 3:30 PM) works best for your private physical diagnostic consultation?`;
          break;
        case 6: // Handled date and time frame
          updatedBookingData.dateTime = userInput;
          aiPrompt = `Preferred schedule set to: **${userInput}**. As a final step, please select your preferred master mentor listed above to lead your initial assessment:`;
          break;
        case 7: // Final trainer choice + submit booking payload
          updatedBookingData.trainer = userInput;
          
          // Save into Simulated AI Local storage service & Print professional logs in console
          const confirmedBooking = chatbotAPI.saveBooking({
            name: updatedBookingData.name,
            email: updatedBookingData.email,
            phone: updatedBookingData.phone,
            goal: updatedBookingData.goal,
            tier: updatedBookingData.tier,
            dateTime: updatedBookingData.dateTime,
            trainer: updatedBookingData.trainer
          });

          // Also save as custom inquiries for logs
          chatbotAPI.saveInquiry(
            `Booking Confirmed! Name: ${updatedBookingData.name}, Goal: ${updatedBookingData.goal}, Trainer: ${updatedBookingData.trainer}`,
            'Biometric Consultation Ticket'
          );

          // Render a custom interactive receipt ticket object into message streams
          const ticketMsg: ChatMessage = {
            id: 'con-ticket-' + Date.now(),
            sender: 'ai',
            text: `REGISTRATION COMPLETED successfully. Your private physical diagnostic consultation is officially reserved under Reference Token **${confirmedBooking.id}**. \n\nA confirmation overview containing preparation guidelines has been dispatched to ${updatedBookingData.email}. We are absolutely thrilled to join your path of evolution. Review your temporary configuration summary below:`,
            time: timeString,
            bookingTicket: {
              id: confirmedBooking.id,
              name: updatedBookingData.name,
              goal: updatedBookingData.goal,
              tier: updatedBookingData.tier,
              dateTime: updatedBookingData.dateTime,
              trainer: updatedBookingData.trainer,
              timestamp: confirmedBooking.timestamp
            }
          };

          setChatMessages((prev) => [...prev, ticketMsg]);
          setAttendantTyping(false);
          setBookingStep(0); // Exit wizard loop
          return;

        default:
          break;
      }

      setBookingData(updatedBookingData);
      setBookingStep(nextStep);

      const aiMsg: ChatMessage = {
        id: 'ai-prompt-' + Date.now(),
        sender: 'ai',
        text: aiPrompt,
        time: timeString
      };

      setChatMessages((prev) => [...prev, aiMsg]);
      setAttendantTyping(false);
    }, 1000);
  };

  // Initiates the guided booking flow
  const handleInitiateBooking = () => {
    setBookingData({
      name: '',
      email: '',
      phone: '',
      goal: '',
      tier: '',
      dateTime: '',
      trainer: ''
    });
    setBookingStep(1);

    const timeString = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const userMsg: ChatMessage = {
      id: 'usr-init-' + Date.now(),
      sender: 'user',
      text: 'Start Conversational Consultation Booking',
      time: timeString
    };

    setChatMessages((prev) => [...prev, userMsg]);
    setAttendantTyping(true);

    setTimeout(() => {
      const aiPromptMsg: ChatMessage = {
        id: 'ai-prompt-1-' + Date.now(),
        sender: 'ai',
        text: `Initiating your personalized consultation scheduler.\n\nTo align your registration details perfectly, let's complete a very brief baseline onboarding. **Step 1: What is your primary physical or health goal?**`,
        time: timeString
      };
      setChatMessages((prev) => [...prev, aiPromptMsg]);
      setAttendantTyping(false);
    }, 900);
  };

  // Handlers for sending generic FAQ questions via user inputs or hotkeys
  const handleGeneralChatQuery = (userInput: string) => {
    const timeString = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const userMsg: ChatMessage = {
      id: 'usr-msg-' + Date.now(),
      sender: 'user',
      text: userInput,
      time: timeString
    };

    setChatMessages((prev) => [...prev, userMsg]);
    setAttendantTyping(true);

    // Dynamic NLP local match engine
    setTimeout(() => {
      const matchedReply = handleFAQMatch(userInput);
      
      // Determine if recommending specific plans to flag highlights
      const queryLower = userInput.toLowerCase();
      const isPromoRecommend = queryLower.includes('bodybuilding') || queryLower.includes('muscle') || queryLower.includes('hypertrophy') || queryLower.includes('fat') || queryLower.includes('burn') || queryLower.includes('lose');

      // Commits question to local storage mock database tracking
      chatbotAPI.saveInquiry(userInput, 'User Conversational Chat Inquiry');

      const aiMsg: ChatMessage = {
        id: 'ai-matched-' + Date.now(),
        sender: 'ai',
        text: matchedReply,
        time: timeString,
        isPromoRecommend
      };

      setChatMessages((prev) => [...prev, aiMsg]);
      setAttendantTyping(false);
    }, 1100);
  };

  // Triggers when user presses input "send" or clicks hotkeys!
  const handleMessageTrigger = (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed) return;

    // Check if we are currently locked in a wizard booking step state
    if (bookingStep > 0) {
      handleNextBookingStep(trimmed);
    } else {
      // Check if user is asking to trigger booking flow directly
      const lowercase = trimmed.toLowerCase();
      if (lowercase.includes('book') || lowercase.includes('consultation') || lowercase.includes('schedule') || lowercase.includes('appointment')) {
        handleInitiateBooking();
      } else {
        handleGeneralChatQuery(trimmed);
      }
    }
  };

  const handleChatSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    const input = chatInput;
    setChatInput('');
    handleMessageTrigger(input);
  };

  // Triggered when clicking a Hotkey / Quick action button
  const handleHotkeyClick = (promptText: string) => {
    handleMessageTrigger(promptText);
  };

  // User selects an option pill directly in-line during booking steps
  const handleInteractivePillSelect = (value: string) => {
    handleMessageTrigger(value);
  };

  return (
    <div className="w-full relative overflow-hidden bg-luxury-black text-white py-32 px-4 md:px-8 selection:bg-electric-blue selection:text-black">
      {/* Background radial effects */}
      <div className="absolute top-[10%] right-[-15%] h-[500px] w-[500px] rounded-full bg-electric-blue/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[15%] left-[-15%] h-[500px] w-[500px] rounded-full bg-neon-purple/5 blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto flex flex-col gap-16 relative z-10 text-left">
        
        {/* HEADER SECTION */}
        <div className="text-center flex flex-col items-center gap-1.5">
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-cyan-400/30 bg-cyan-400/5 text-xs text-[#00F0FF] tracking-widest font-mono uppercase">
            <MessageSquare className="h-3.5 w-3.5 text-[#00F0FF]" /> INTERACTIVE SYNAPSE CHANNEL
          </div>
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold uppercase tracking-tight text-white leading-none mt-2">
            CONNECT THE <span className="inline-block pr-3 pl-1 bg-gradient-to-r from-electric-blue via-neon-purple to-neon-pink bg-clip-text text-transparent italic">SANCTUARY</span>
          </h1>
          <p className="text-gray-400 text-sm max-w-lg mt-3 text-center leading-relaxed">
            Deploy your performance telemetry. Our clinical AI concierge diagnostics assistant is on-line, ready to calibrate your training vector 24/7.
          </p>
        </div>

        {/* SECTION 1: FORMS & ADVANCED CHATBOT PORTAL */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* LEFT: LUXURY CONTACT FORM */}
          <div className="lg:col-span-5 glassmorphism p-6 md:p-8 rounded-3xl border border-white/5 bg-gradient-to-br from-white/2 via-transparent to-transparent flex flex-col justify-between h-full">
            {!formSubmitted ? (
              <form onSubmit={handleFormSubmit} className="flex flex-col gap-5">
                <div>
                  <span className="font-mono text-[9px] uppercase tracking-widest text-[#00F0FF] block">SYSTEM OVERWATCH SECURE INLET</span>
                  <h3 className="font-display text-xl font-bold uppercase text-white mt-1.5">MESSAGE TELEMETRY PORT</h3>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="font-display text-[9px] uppercase font-semibold text-gray-400 tracking-wider">Authentication Name *</label>
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="Enter name"
                    value={formData.name}
                    onChange={handleFormChange}
                    className="h-11 px-4 rounded-xl border border-white/10 bg-white/3 text-white focus:outline-none focus:border-[#00F0FF]/80 focus:ring-1 focus:ring-cyan-400/25 text-sm transition-all"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="font-display text-[9px] uppercase font-semibold text-gray-400 tracking-wider">Secure Email Channel *</label>
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="Enter email address"
                    value={formData.email}
                    onChange={handleFormChange}
                    className="h-11 px-4 rounded-xl border border-white/10 bg-white/3 text-white focus:outline-none focus:border-[#00F0FF]/80 focus:ring-1 focus:ring-cyan-400/25 text-sm transition-all"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="font-display text-[9px] uppercase font-semibold text-gray-400 tracking-wider">Classification Topic</label>
                  <select
                    name="topic"
                    value={formData.topic}
                    onChange={handleFormChange}
                    className="h-11 px-4 rounded-xl border border-white/10 bg-white/3 text-white focus:outline-none focus:border-[#00F0FF]/80 focus:ring-1 focus:ring-cyan-400/25 text-sm bg-luxury-navy"
                  >
                    <option value="onboarding">VIP Biometric Profiling Setup</option>
                    <option value="corporate">Corporate executive corporate pathways</option>
                    <option value="facilities">Boutique international coordinates</option>
                    <option value="complaint">General cellular diagnostics support</option>
                  </select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="font-display text-[9px] uppercase font-semibold text-gray-400 tracking-wider">Telemetry Message *</label>
                  <textarea
                    name="message"
                    rows={4}
                    required
                    placeholder="Define diagnostic parameters or specific query..."
                    value={formData.message}
                    onChange={handleFormChange}
                    className="p-4 rounded-xl border border-white/10 bg-white/3 text-white focus:outline-none focus:border-[#00F0FF]/80 focus:ring-1 focus:ring-cyan-400/25 text-sm transition-all resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSendingMessage}
                  className="w-full py-4 rounded-xl font-display text-xs font-bold uppercase tracking-widest text-black bg-[#00F0FF] hover:bg-white hover:text-black transition-all shadow-[0_0_15px_rgba(0,240,255,0.3)] mt-2 cursor-pointer active:scale-[0.98]"
                >
                  {isSendingMessage ? 'TRANSMITTING COHERENT TELEMETRY...' : 'TRANSMIT QUERY COORDINATES'}
                </button>
              </form>
            ) : (
              /* Success form transmission frame */
              <div className="text-center py-10 flex flex-col items-center gap-4 justify-center h-full">
                <div className="h-16 w-16 rounded-full bg-gradient-to-tr from-cyan-400 to-indigo-650 flex items-center justify-center p-1 text-white shadow-[0_0_20px_rgba(0,240,255,0.35)] animate-bounce">
                  <ShieldCheck className="h-8 w-8 text-glow" />
                </div>
                <h3 className="font-display text-2xl font-bold uppercase text-white mt-2">Transmitted Securely</h3>
                
                <div className="inline-flex gap-1 items-center px-3 py-1 rounded bg-[#39FF14]/10 border border-[#39FF14]/20 text-[9px] font-mono tracking-widest text-[#39FF14] uppercase">
                  Telemetry Transmitted ● Secure Logged
                </div>

                <p className="text-gray-400 text-xs leading-relaxed max-w-sm">
                  Welcome, <span className="text-white font-bold">{formData.name}</span>. Your dispatch has encrypted directly into our scheduling dashboards. An executive clinical coordinator will contact your inbox at <span className="text-white font-semibold font-mono">{formData.email}</span> within 6 hours.
                </p>

                <button
                  onClick={() => {
                    setFormData({ name: '', email: '', message: '', topic: 'onboarding' });
                    setFormSubmitted(false);
                  }}
                  className="mt-6 px-6 py-2.5 rounded-xl font-mono text-[9px] uppercase tracking-wider text-gray-500 hover:text-white border border-white/10 transition-colors cursor-pointer"
                >
                  TRANSCEIVER PORT RESET
                </button>
              </div>
            )}
          </div>

          {/* RIGHT: DEEP LUXURY AI PERFORMANCE CONCIERGE CHATBOT PORTAL */}
          <div className="lg:col-span-7 bg-[#0b0f19]/80 border border-white/10 rounded-3xl h-[620px] flex flex-col justify-between overflow-hidden relative shadow-[0_0_40px_rgba(0,240,255,0.06)]">
            
            {/* Ambient luxury grid texture backdrop */}
            <div className="absolute inset-0 bg-laser-mesh opacity-[0.03] pointer-events-none" />

            {/* UPGRADED CONCIERGE HEADER */}
            <div className="bg-white/3 border-b border-white/5 py-4 px-5 flex items-center justify-between z-10 box-border">
              <div className="flex gap-3 items-center">
                {/* Custom Online Pulse Indicator with Dual Rings */}
                <div className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10b981] opacity-75" />
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-[#10b981]" />
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-white font-bold font-display text-sm tracking-wide uppercase block">AI Performance Concierge</span>
                    <span className="text-[8px] font-mono bg-cyan-400/10 border border-cyan-400/25 px-1.5 py-0.5 rounded text-cyan-400 tracking-wider uppercase font-bold">VIP</span>
                  </div>
                  <div className="flex items-center gap-1 mt-0.5">
                    <span className="text-[10px] font-mono text-[#10b981] uppercase animate-pulse">SYSTEM SECURE & ON-LINE</span>
                    <span className="text-[8px] font-mono text-gray-500">| ATTACHMENT LATENCY: 2.1ms</span>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <button
                  onClick={handleResetChat}
                  title="Flush system cache and reset logs"
                  className="h-8 w-8 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 transition-all flex items-center justify-center text-gray-400 hover:text-white cursor-pointer"
                >
                  <RefreshCw className="h-3.5 w-3.5" />
                </button>
                <Cpu className="h-5 w-5 text-cyan-400" />
              </div>
            </div>

            {/* SCROLLABLE MESSAGE THREAD LIST */}
            <div 
              ref={chatContainerRef}
              data-lenis-prevent="true"
              className="flex-1 p-5 lg:p-6 flex flex-col gap-4 overflow-y-auto z-10 premium-scrollbar pointer-events-auto"
              style={{
                overscrollBehavior: 'contain',
                WebkitOverflowScrolling: 'touch',
                touchAction: 'pan-y'
              }}
            >
              {chatMessages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col max-w-[85%] ${
                    msg.sender === 'user' ? 'self-end items-end' : 'self-start items-start'
                  }`}
                >
                  {/* Sender title label for luxury micro typography */}
                  <span className="text-[8px] font-mono tracking-widest text-gray-500 uppercase mb-1">
                    {msg.sender === 'user' ? 'Member Identity / Authenticated' : 'Pulse Concierge Specialist'}
                  </span>

                  {/* Message bubble card */}
                  <div
                    className={`p-4 rounded-2xl text-xs md:text-[13px] leading-relaxed shadow-lg ${
                      msg.sender === 'user'
                        ? 'bg-gradient-to-r from-cyan-400 via-[#00c8e6] to-[#00aaee] text-black font-semibold rounded-tr-none shadow-[0_8px_20px_rgba(0,240,255,0.2)]'
                        : 'bg-luxury-navy/80 border border-white/10 text-gray-200 rounded-tl-none font-sans whitespace-pre-line'
                    }`}
                  >
                    {msg.text}

                    {/* Highly requested in-line smart plan highlighting badge helper */}
                    {msg.isPromoRecommend && (
                      <div className="mt-3.5 p-3 rounded-xl bg-cyan-400/5 border border-cyan-400/20 flex gap-2.5 items-start">
                        <Sparkles className="h-4 w-4 text-cyan-400 mt-0.5 shrink-0" />
                        <div>
                          <p className="font-mono text-[9px] text-cyan-400 tracking-wider font-bold uppercase">MATCHED CLINICAL PROGRAM</p>
                          <p className="text-gray-400 text-[10px] mt-0.5 leading-normal">
                            Our onboarding diagnostics matches this goal perfectly with our specialized clinician crew. Tap &ldquo;Book Consultation&rdquo; to lock in private schedule access.
                          </p>
                        </div>
                      </div>
                    )}

                    {/* INLINE CUSTOM CONVERSATIONAL TICKETS - HIGH END DESIGN DETAILS */}
                    {msg.bookingTicket && (
                      <div className="mt-3.5 rounded-2xl bg-[#070b12] border-2 border-dashed border-cyan-400/40 p-4 relative overflow-hidden flex flex-col gap-3">
                        <div className="absolute top-0 right-0 h-24 w-24 bg-cyan-400/5 rounded-full blur-xl pointer-events-none" />
                        
                        <div className="flex justify-between items-start border-b border-white/10 pb-2.5">
                           <div>
                            <span className="font-mono text-[8px] text-cyan-400 font-bold tracking-widest block">RESERVATION SECURED</span>
                            <span className="text-[14px] font-display font-black tracking-tight text-white uppercase block">CONCIERGE PASS</span>
                          </div>
                          <span className="px-2 py-0.5 bg-[#39FF14]/15 border border-[#39FF14]/40 text-[#39FF14] font-mono text-[8px] tracking-wider rounded font-bold uppercase select-none animate-pulse">
                            ACTIVE RESERVE
                          </span>
                        </div>

                        <div className="grid grid-cols-2 gap-y-3 gap-x-2 font-mono text-[10px]">
                          <div>
                            <span className="text-gray-500 uppercase block text-[8px]">PASS-ID</span>
                            <span className="text-white font-bold">{msg.bookingTicket.id}</span>
                          </div>
                          <div>
                            <span className="text-gray-500 uppercase block text-[8px]">CLIENT HOLDER</span>
                            <span className="text-white font-bold uppercase truncate max-w-[120px] inline-block">{msg.bookingTicket.name}</span>
                          </div>
                          <div>
                            <span className="text-gray-500 uppercase block text-[8px]">PHYSICAL TARGET</span>
                            <span className="text-cyan-400 font-bold uppercase truncate max-w-[120px] inline-block">{msg.bookingTicket.goal}</span>
                          </div>
                          <div>
                            <span className="text-gray-500 uppercase block text-[8px]">SELECT ACCESS TIER</span>
                            <span className="text-amber-400 font-bold uppercase truncate max-w-[120px] inline-block">{msg.bookingTicket.tier}</span>
                          </div>
                          <div>
                            <span className="text-gray-500 uppercase block text-[8px]">SESSION SCHEDULE</span>
                            <span className="text-purple-300 font-bold uppercase block">{msg.bookingTicket.dateTime}</span>
                          </div>
                          <div>
                            <span className="text-gray-500 uppercase block text-[8px]">ASSIGNED MENTOR</span>
                            <span className="text-white font-bold block">{msg.bookingTicket.trainer}</span>
                          </div>
                        </div>

                        <div className="mt-1 border-t border-white/5 pt-2 flex items-center justify-between text-[8px] text-gray-500">
                          <span>IRON PULSE ACCREDITATION REGISTRY</span>
                          <span className="text-gray-400">{new Date(msg.bookingTicket.timestamp).toLocaleDateString()}</span>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Timestamp log item */}
                  <span className="text-[8px] font-mono text-gray-500 mt-1 uppercase block pl-1">{msg.time}</span>
                </div>
              ))}

              {/* STYLISH DYNAMIC INLINE INTERACTIVE CALIBRATOR CHOICE MODULES */}
              {bookingStep > 0 && !attendantTyping && (
                <div className="self-start w-full max-w-[90%] bg-cyan-400/5 border border-cyan-400/25 rounded-2xl p-4 flex flex-col gap-3">
                  <span className="font-mono text-[8.5px] text-cyan-400 tracking-wider font-bold uppercase flex items-center gap-1">
                    <Layers className="h-3 w-3 animate-spin" /> ACTIVE INLINE SELECTION CALIBRATOR
                  </span>
                  
                  {/* Selectors depending on structural step */}
                  {bookingStep === 1 && (
                    <div className="flex flex-wrap gap-2 mt-1">
                      {['Muscle Gain / Hypertrophy', 'Fat Loss / Conditioning', 'Cellular Longevity', 'Biometric Optimisation'].map((goal) => (
                        <button
                          key={goal}
                          onClick={() => handleInteractivePillSelect(goal)}
                          className="px-3.5 py-2.5 rounded-xl bg-white/5 hover:bg-cyan-400 hover:text-black border border-white/10 hover:border-cyan-400 text-xs font-display font-medium text-gray-200 transition-all cursor-pointer active:scale-95"
                        >
                          {goal}
                        </button>
                      ))}
                    </div>
                  )}

                  {bookingStep === 2 && (
                    <div className="flex flex-col gap-2 mt-1">
                      {RECOMMENDATIONS.tiers.map((t) => (
                        <button
                          key={t.id}
                          onClick={() => handleInteractivePillSelect(`${t.name} (${t.price})`)}
                          className="text-left p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-cyan-400 transition-all cursor-pointer active:scale-98 flex justify-between items-center"
                        >
                          <div>
                            <span className="text-xs font-display font-bold text-white uppercase block">{t.name}</span>
                            <span className="text-[10px] text-gray-400 leading-normal block">{t.highlight}</span>
                          </div>
                          <span className="text-cyan-400 font-mono text-xs font-bold shrink-0">{t.price}</span>
                        </button>
                      ))}
                    </div>
                  )}

                  {bookingStep === 7 && (
                    <div className="flex flex-col gap-2 mt-1">
                      {RECOMMENDATIONS.programs.map((p, i) => (
                        <button
                          key={i}
                          onClick={() => handleInteractivePillSelect(p.coach)}
                          className="text-left p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-[#39FF14] transition-all cursor-pointer active:scale-98 flex justify-between items-center"
                        >
                          <div>
                            <span className="text-xs font-display font-bold text-white uppercase block">{p.coach}</span>
                            <span className="text-[10px] text-gray-400 block">{p.name}—{p.focus}</span>
                          </div>
                          <CheckCircle className="h-4 w-4 text-cyan-400 opacity-60 hover:opacity-100" />
                        </button>
                      ))}
                    </div>
                  )}

                  {/* Informative helper label for other text stages */}
                  {(bookingStep === 3 || bookingStep === 4 || bookingStep === 5 || bookingStep === 6) && (
                    <div>
                      <p className="text-[10px] text-gray-400 leading-normal">
                        Please type your parameter credentials into the input prompt below and press sent to progress calibration telemetry steps.
                      </p>
                      <div className="flex items-center gap-2 mt-3 p-2 bg-white/3 rounded-xl border border-white/5 text-[9px] font-mono text-gray-500">
                        {bookingStep === 3 && <User className="h-4 w-4 text-cyan-400" />}
                        {bookingStep === 4 && <Mail className="h-4 w-4 text-cyan-400" />}
                        {bookingStep === 5 && <PhoneCall className="h-4 w-4 text-cyan-400" />}
                        {bookingStep === 6 && <Calendar className="h-4 w-4 text-cyan-400" />}
                        <span>STAGE Telemetry Index {bookingStep} of 7 Verification Sequence</span>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* ANIMATED LUXURY DECRYPT TYPING INDICATOR */}
              {attendantTyping && (
                <div className="self-start flex flex-col gap-1 items-start max-w-[85%]">
                  <span className="text-[8px] font-mono text-gray-500 uppercase">SYS DECODER ON-LINE</span>
                  <div className="flex items-center gap-2 px-4 py-3 rounded-2xl rounded-tl-none bg-luxury-navy/80 border border-white/10 text-xs text-gray-400">
                    <span className="flex gap-1">
                      <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-[bounce_1s_infinite_100ms]" />
                      <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-[bounce_1s_infinite_300ms]" />
                      <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-[bounce_1s_infinite_500ms]" />
                    </span>
                    <span className="font-mono text-[9px] text-cyan-400 animate-pulse tracking-wide font-medium">DECRYPTING COOPERATIVE FEEDBACK...</span>
                  </div>
                </div>
              )}

            </div>

            {/* PRE-INPUT QUICK ACTIONS PILLS BAR CONTAINER */}
            <div className="bg-[#0e1322] border-t border-white/5 px-4 pt-3.5 pb-2.5 z-10 box-border pointer-events-auto">
              {bookingStep === 0 ? (
                <>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[8px] font-mono uppercase text-gray-500 tracking-widest block">CONCIERGE INQUIRY TELEPORT HOTKEYS</span>
                    <span className="text-[7.5px] font-mono text-[#00F0FF]/60 block">FAST OPTION PROTOCOLS</span>
                  </div>
                  <div className="flex gap-2 overflow-x-auto pb-1.5 premium-scrollbar whitespace-nowrap scrollbar-none antialiased">
                    <button 
                      onClick={() => handleHotkeyClick('Membership Plans')} 
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-[10px] bg-white/3 border border-white/10 hover:border-cyan-400/80 text-gray-300 hover:text-white hover:bg-cyan-400/10 transition-all font-display font-bold uppercase tracking-wider shrink-0 cursor-pointer active:scale-95 text-xs"
                    >
                      <Layers className="h-3 w-3 text-cyan-400" /> memberships
                    </button>
                    <button 
                      onClick={handleInitiateBooking} 
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-[10px] bg-cyan-400/15 border-2 border-cyan-400/35 hover:border-[#39FF14] text-white hover:text-black hover:bg-[#39FF14] transition-all font-display font-black uppercase tracking-wider shrink-0 cursor-pointer active:scale-95 text-xs shadow-[0_0_10px_rgba(0,39,240,0.15)]"
                    >
                      <Calendar className="h-3 w-3 text-[#39FF14] group-hover:text-black" /> book consultation
                    </button>
                    <button 
                      onClick={() => handleHotkeyClick('Training Programs')} 
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-[10px] bg-white/3 border border-white/10 hover:border-[#39FF14] text-gray-300 hover:text-white hover:bg-white/5 transition-all font-display font-medium uppercase tracking-wider shrink-0 cursor-pointer active:scale-95 text-xs"
                    >
                      <Target className="h-3 w-3 text-emerald-400" /> systems programs
                    </button>
                    <button 
                      onClick={() => handleHotkeyClick('Pricing Matrix Cost Details')} 
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-[10px] bg-white/3 border border-white/10 hover:border-indigo-400 text-gray-300 hover:text-white hover:bg-white/5 transition-all font-display font-medium uppercase tracking-wider shrink-0 cursor-pointer active:scale-95 text-xs"
                    >
                      <Award className="h-3 w-3 text-indigo-400" /> plan pricing
                    </button>
                    <button 
                      onClick={() => handleHotkeyClick('Transformation Help')} 
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-[10px] bg-white/3 border border-white/10 hover:border-pink-400 text-gray-300 hover:text-white hover:bg-white/5 transition-all font-display font-medium uppercase tracking-wider shrink-0 cursor-pointer active:scale-95 text-xs"
                    >
                      <Flame className="h-3 w-3 text-pink-400 animate-pulse" /> bio transformation
                    </button>
                    <button 
                      onClick={() => handleHotkeyClick('Recovery Protocols')} 
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-[10px] bg-white/3 border border-white/10 hover:border-purple-400 text-gray-300 hover:text-white hover:bg-white/5 transition-all font-display font-medium uppercase tracking-wider shrink-0 cursor-pointer active:scale-95 text-xs"
                    >
                      <Sparkles className="h-3 w-3 text-purple-400" /> cellular recovery
                    </button>
                    <button 
                      onClick={() => handleHotkeyClick('Talk to Coach Viktor or Dr Elena')} 
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-[10px] bg-white/3 border border-white/10 hover:border-amber-400 text-gray-300 hover:text-white hover:bg-white/5 transition-all font-display font-medium uppercase tracking-wider shrink-0 cursor-pointer active:scale-95 text-xs"
                    >
                      <User className="h-3 w-3 text-amber-400" /> master mentors
                    </button>
                  </div>
                </>
              ) : (
                <div className="flex items-center justify-between text-glow-blue">
                  <span className="text-[8px] font-mono uppercase text-cyan-400 font-bold tracking-widest animate-pulse block">WIZARD ENROLMENT ENCRYPTED ACTIVE TELEMETRY</span>
                  <button 
                    onClick={() => {
                      setBookingStep(0);
                      handleFAQMatch('help');
                    }}
                    className="text-[8px] font-mono uppercase text-red-400 border border-red-500/20 px-2 py-0.5 rounded bg-red-500/5 hover:bg-red-500/10 cursor-pointer"
                  >
                    CANCEL PROCESS
                  </button>
                </div>
              )}
            </div>

            {/* SEND INPUT TERMINAL FIELD */}
            <form onSubmit={handleChatSend} className="bg-white/2 border-t border-white/5 p-3 flex gap-2 z-10 box-border">
              <input
                type="text"
                placeholder={
                  bookingStep === 1 ? "Choose goals above or type..." :
                  bookingStep === 2 ? "Select path details above or type..." :
                  bookingStep === 3 ? "Authentication Name (Enter full legal name)..." :
                  bookingStep === 4 ? "Coordinate channels (Enter primary email)..." :
                  bookingStep === 5 ? "Telemetry digits (Enter phone digits)..." :
                  bookingStep === 6 ? "Temporal timeline (Monday 4PM)..." :
                  bookingStep === 7 ? "Select Master Mentor listed above..." :
                  "Inquire on protocols, membership pathways, facilities..."
                }
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                onFocus={handleInputFocus}
                onBlur={handleInputBlur}
                className="flex-1 h-12 px-4 rounded-xl border border-white/5 bg-black/40 text-[12px] text-white focus:outline-none focus:border-cyan-400/80 transition-all font-sans font-medium placeholder-gray-500 shadow-inner"
              />
              <button
                type="submit"
                className="h-12 w-12 rounded-xl bg-[#00F0FF] text-black hover:bg-[#39FF14] flex items-center justify-center transition-all cursor-pointer shrink-0 shadow-[0_0_15px_rgba(0,240,255,0.25)] hover:shadow-[0_0_20px_rgba(57,255,20,0.35)] hover:scale-[1.03] active:scale-[0.97]"
              >
                <Send className="h-4.5 w-4.5 fill-black stroke-black" />
              </button>
            </form>
          </div>

        </div>

        {/* SECTION 2: MAP AND TIMINGS BENCH DESIGN */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch pt-12 border-t border-white/5 mt-4">
          
          {/* BOUTIQUE DIRECT TIMINGS INFO (4 cols) */}
          <div className="md:col-span-12 lg:col-span-5 glassmorphism p-6 md:p-8 rounded-3xl border border-white/5 flex flex-col justify-between text-left">
            <div>
              <span className="font-mono text-[9px] text-neon-pink uppercase tracking-widest font-bold block">ACCESS TIMES</span>
              <h4 className="font-display text-lg font-black uppercase text-white mt-1">BOUTIQUE REGULATION</h4>
              
              <div className="flex flex-col gap-4.5 mt-6 font-mono text-xs">
                <div className="flex justify-between border-b border-white/3 pb-2.5">
                  <span className="text-gray-400 uppercase">WEEKDAY REGULATION</span>
                  <span className="text-white font-bold">24 Hours Open (DNA ID)</span>
                </div>
                <div className="flex justify-between border-b border-white/3 pb-2.5">
                  <span className="text-gray-400 uppercase">WEEKEND REGULATION</span>
                  <span className="text-white font-bold">05:00 AM - 10:00 PM</span>
                </div>
                <div className="flex justify-between border-b border-white/3 pb-2.5">
                  <span className="text-gray-400">CRYOTHERAPY CLINIC</span>
                  <span className="text-electric-blue font-bold">07:00 AM - 09:00 PM</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2.5 bg-white/3 p-3 rounded-2xl border border-white/5 mt-6">
              <Clock className="h-5 w-5 text-neon-pink mt-0.5 shrink-0" />
              <p className="text-[10px] text-gray-500 leading-normal">
                Administrative support lines are offline on central holidays, but the automated biometric gate access is consistently operational for registered profiles.
              </p>
            </div>
          </div>

          {/* HOLOGRAPHIC VECTOR GLOBE MAP COMPOSITION (7 cols) */}
          <div className="md:col-span-12 lg:col-span-7 glassmorphism p-6 md:p-8 rounded-3xl border border-cyan-400/20 shadow-[0_0_20px_rgba(0,240,255,0.1)] flex flex-col justify-between text-left relative overflow-hidden">
            
            {/* Glowing lines in background for sci-fi look */}
            <div className="absolute top-0 right-0 h-40 w-40 bg-radial from-cyan-400/15 to-transparent blur-md pointer-events-none" />

            <div>
              <div className="flex items-center justify-between">
                <div>
                  <span className="font-mono text-[9px] text-[#00F0FF] uppercase tracking-widest block font-bold">NODE SYSTEMS</span>
                  <h4 className="font-display text-lg font-black uppercase text-white mt-1">GLOBAL BOUTIQUE SANCTUARIES</h4>
                </div>
                <Globe className="h-5 w-5 text-electric-blue" />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8">
                {BOUTIQUE_LOCATIONS.map((loc, i) => (
                  <div key={i} className="bg-white/3 border border-white/5 rounded-2xl p-4 flex flex-col gap-1.5 hover:border-electric-blue transition-colors">
                    <span className="font-display text-xs font-bold text-white uppercase block">{loc.city}</span>
                    <span className="text-gray-500 font-mono text-[9px] block uppercase">{loc.country}</span>
                    <hr className="border-white/5 my-1" />
                    <span className="text-gray-400 text-[10px] leading-relaxed block">{loc.cord}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="text-[9.5px] text-gray-650 font-mono mt-6 flex justify-between items-center bg-white/1.5 p-2.5 rounded-xl border border-white/5 w-full">
              <span>● ZURICH DATA LINK: ENCRYPTED ACTIVE</span>
              <span>● TOKYO LINK: RESPONSIVE</span>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
