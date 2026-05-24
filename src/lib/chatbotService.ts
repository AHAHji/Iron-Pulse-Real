/**
 * Futuristic Luxury AI Assistant Core Service (Iron Pulse Biometric Concierge)
 * This holds FAQs, keyword matching logic, smart plan recommendation algorithms,
 * conversation flow states, simulated APIs, and secure lead logs.
 */

export interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  time: string;
  isQuickOption?: boolean;
}

export interface BookingLead {
  id: string;
  name: string;
  email: string;
  phone: string;
  goal: string;
  tier: string;
  dateTime: string;
  trainer: string;
  timestamp: string;
  status: 'PENDING_COORDINATION' | 'PROFILE_ACTIVE';
}

export interface InquiryLead {
  id: string;
  message: string;
  category: string;
  timestamp: string;
}

// ----------------------------------------------------
// MEMBERSHIPS AND PROGRAMS PRESETS FOR RECOMMENDATION
// ----------------------------------------------------
export const RECOMMENDATIONS = {
  tiers: [
    {
      id: 'silver',
      name: 'Silver Biosphere',
      price: '$129/mo',
      highlight: 'Cellular baseline entry. Biometric profiling & advanced open gym access.',
    },
    {
      id: 'gold',
      name: 'Gold Pro Chrono',
      price: '$249/mo',
      highlight: 'Dynamic metabolic loops. Custom smart feedback sensors, full premium biomechanical tracking.',
    },
    {
      id: 'obsidian',
      name: 'Black Obsidian Oracle',
      price: '$499/mo',
      highlight: 'VIP bio-cellular immortality path. Personalized clinical oversight, elite daily neuro-muscular programming & unlimited spa recovery.',
    }
  ],
  programs: [
    { name: 'Elite Hypertrophy Specialization', coach: 'Viktor (Hypertrophy)', focus: 'Muscle Synthesis & Strength Evolution' },
    { name: 'Metabolic Amplification Dynamic', coach: 'Aria (Metabolic) / Marcus (Biokinetics)', focus: 'Stamina, Dynamic Power & Fat Oxidation' },
    { name: 'Cellular Ionising Re-Engineering', coach: 'Elena (Longevity)', focus: 'Sub-molecular Longevity, Cryo Recovery & Flex Induction' }
  ]
};

/// ----------------------------------------------------
// DYNAMIC SESSION MEMORY (SESSION STORAGE SYNCED)
// ----------------------------------------------------
export interface SessionState {
  goal?: 'muscle' | 'fat' | 'longevity' | 'general' | string;
  level?: 'beginner' | 'performer' | string;
  userName?: string;
  interests: string[];
  previousTopics: string[];
}

export function getChatSession(): SessionState {
  try {
    const active = sessionStorage.getItem('iron_pulse_chat_session');
    if (active) return JSON.parse(active);
  } catch (e) {}
  return { interests: [], previousTopics: [] };
}

export function saveChatSession(session: SessionState) {
  try {
    sessionStorage.setItem('iron_pulse_chat_session', JSON.stringify(session));
  } catch (e) {}
}

export function resetChatSession() {
  try {
    sessionStorage.removeItem('iron_pulse_chat_session');
  } catch (e) {}
}

// ----------------------------------------------------
// DYNAMIC NLP MODEL KEYWORDS & LUXURY UX STRATEGIST RESPONSES
// ----------------------------------------------------
export function handleFAQMatch(query: string): string {
  const text = query.toLowerCase().trim();
  const session = getChatSession();

  // Determine intent category & update session state actively
  let category = '';

  // 1. GREETING & CONVERSATIONAL TRIGGERS
  if (text.includes('hello') || text.includes('hi ') || text.includes('hey') || text.includes('sup') || text.includes('greet') || text.includes('welcome') || text === 'hi' || text === 'yo') {
    let nameSnippet = session.userName ? `, ${session.userName}` : '';
    return `Hello and a very warm welcome to the Iron Pulse Sanctuary${nameSnippet}. I am your personal Performance and Wellness Concierge.\n\n` +
      `Here at Iron Pulse, we discard mass-produced fitness cookie-cutters. We focus on your specific physical biology to sculpt an aesthetic and high-performance masterpiece.\n\n` +
      `How can I guide your transformation today? We can dive deep into **muscle building**, **fat loss plans**, **beginner fitness support**, **nutrition philosophy**, **pricing structures**, or tap **'Book Consultation'** below to set up a private physical diagnostic with our master coaches.`;
  }

  // 2. MUSCLE BUILDING / HYPERTROPHY / STRENGTH / BULKING
  if (
    text.includes('muscle') || 
    text.includes('build body') || 
    text.includes('bodybuilding') || 
    text.includes('bulk') || 
    text.includes('grow') || 
    text.includes('hypertrophy') || 
    text.includes('strength') ||
    text.includes('gaining weight') ||
    text.includes('gain muscle')
  ) {
    session.goal = 'muscle';
    if (!session.interests.includes('muscle')) {
      session.interests.push('muscle');
    }
    saveChatSession(session);

    let prefix = '';
    if (session.level === 'beginner') {
      prefix = `Since you mentioned you are just starting out with us, I want to reassure you that building an impressive, powerful physique is a step-by-step journey of architectural mastery. You don't need to lift extreme weights on day one to see incredible changes.\n\n`;
    } else {
      prefix = `Sculpting a high-caliber physique with dense, powerful hypertrophy is an architectural art in biomechanics. It requires precise load positioning and metabolic intelligence, not just heavy lifting.\n\n`;
    }

    return prefix +
      `Here are the fundamental biological pillars for absolute muscle synthesis:\n\n` +
      `● **Progressive Muscular Tension**: Gradually challenge your muscle fibers by micro-increasing loading weight, volume, or control tempo. Focus on the mind-muscle connection—feel the target muscle stretch under load and squeeze at the peak.\n` +
      `● **Strategic Caloric Surplus**: To construct tissue, your body requires clean energy. Aim for a modest, nutrient-dense surplus of 250 to 500 high-quality calories above your maintenance limit.\n` +
      `● **Amino Acid Priority**: Target 1.6 to 2.2 grams of high-quality protein per kilogram of body weight spread evenly across 4-5 key consumption slots to maximize protein synthesis.\n` +
      `● **Active Biological Rest**: True hypertrophy manifests while you sleep, when your pituitary gland releases human growth hormone to repair micro-tears.\n\n` +
      `At Iron Pulse, our premier **Elite Hypertrophy Specialization** program—led by our legendary mentor **Viktor**—uses real-time muscular fatigue indicators and mechanical vector analysis to map this directly to your unique frame.\n\n` +
      `**Quick question to tailor my guidance:** Are you currently training on a structured split, or are you looking to start a fresh routine from slide one?`;
  }

  // 3. FAT LOSS / CONDITIONING / SHRED / WEIGHT LOSS
  if (
    text.includes('fat') || 
    text.includes('burn') || 
    text.includes('cardio') || 
    text.includes('shred') || 
    text.includes('weight') || 
    text.includes('lose') || 
    text.includes('lean') ||
    text.includes('cutting') ||
    text.includes('conditioning')
  ) {
    session.goal = 'fat';
    if (!session.interests.includes('fat')) {
      session.interests.push('fat');
    }
    saveChatSession(session);

    let levelContext = '';
    if (session.level === 'beginner') {
      levelContext = `For a beginner, the key is gently raising your mitochondrial activity without over-stressing your joints or exhausting your mental reserves.\n\n`;
    }

    return `True physical refinement and fat oxidation are not about exhausting your energy—they are about training your body to operate like a high-efficiency thermal reactor.\n\n` +
      levelContext +
      `To drop body fat while maintaining absolute structural integrity, look to apply these clinical principles:\n\n` +
      `● **Nutritional Deficit with Protein Priority**: Maintain a slight energetic deficit (about 300 to 500 kcal below maintenance) while keeping protein intake high. This ensures weight lost originates from adipose tissue, not active metabolizing muscle.\n` +
      `● **Resistance Training is Non-Negotiable**: Traditional cardio-only regimes often trigger muscle loss, slowing your base metabolism. Strength training signals your biology to hold onto muscle tissue.\n` +
      `● **Daily Metabolic Output (NEAT)**: Maximize active baseline movement (like daily walking targets) to keep fat oxidation active without spiking cortisol levels through endless intense running.\n` +
      `● **High-Intensity Metabolic Conditioning**: Combine VO2 max interval work to elevate your metabolic rate for up to 24 hours post-workout.\n\n` +
      `Our premier **Metabolic Amplification Dynamic** program, directed by conditioning specialists **Aria** and **Marcus**, combines dynamic thermal mapping and continuous biokinetic feedback loops to make fat burning sustainable and precise.\n\n` +
      `**Where do you feel your biggest struggle is right now?** Is it keeping your daily nutrition plan consistent, or finding the right structure for your conditioning workouts?`;
  }

  // 4. BEGINNER / STARTING OUT / NEWBIE
  if (
    text.includes('beginner') || 
    text.includes('start') || 
    text.includes('newbie') || 
    text.includes('unfit') || 
    text.includes('first time') ||
    text.includes('how do i start') ||
    text.includes('no gym')
  ) {
    session.level = 'beginner';
    saveChatSession(session);

    let specificGoalAddon = '';
    if (session.goal === 'muscle') {
      specificGoalAddon = ` Since you expressed interest in building muscle earlier, we will calibrate your beginning split specifically around steady tissue adaptation and joint safety.\n\n`;
    } else if (session.goal === 'fat') {
      specificGoalAddon = ` Since you specified interested in conditioning and leaning out, we will initiate your onboarding around safe cardiovascular and metabolic adaptation.\n\n`;
    }

    return `Welcome to the absolute beginning of your masterpiece. Let me start by reassuring you: every expert was once exactly where you are today. At Iron Pulse, we have banished the cold, judgmental, intimidating atmosphere of standard gyms in favor of premium, supportive, and non-stressful guidance.\n\n` +
      specificGoalAddon +
      `When stepping into fitness for the first time, keep these key guideposts in mind:\n\n` +
      `● **Prioritize Form Over Strength**: Your priority is neural-muscular connection and coordinate alignment. Moving perfectly through a clean range of motion prevents injury and builds a foundation for eventual loading.\n` +
      `● **Build the Consistency Loop**: Aiming for 3 gentle, structured 45-minute sessions per week is exponentially better than a grueling 2-hour workout that leaves you sore and unmotivated for a fortnight.\n` +
      `● **Gentle Baseline Onboarding**: We do not point you toward a row of complex machines. On your first day, **Dr. Elena** performs an ambient, fully guided postural and mobility diagnostic to map your exact biological profile.\n\n` +
      `Our personalized progress loops evolve only as fast as your comfort, energy levels, and absolute physical confidence grow.\n\n` +
      `**Tell me a bit about your past experience:** Have you tried working out in a structured setting before, or is this your first time setting foot in a luxury physical sanctuary?`;
  }

  // 5. NUTRITION / DIET / MEAL PLANS
  if (
    text.includes('nutrition') || 
    text.includes('diet') || 
    text.includes('food') || 
    text.includes('meal') || 
    text.includes('supplement') ||
    text.includes('protein shake') ||
    text.includes('creatine')
  ) {
    if (!session.interests.includes('nutrition')) {
      session.interests.push('nutrition');
    }
    saveChatSession(session);

    let goalRecall = '';
    if (session.goal === 'muscle') {
      goalRecall = `For your specific goal of hypertrophic muscle progress, matching your protein intake and having a slight caloric surplus at rest are critical aspects of fuel management.\n\n`;
    } else if (session.goal === 'fat') {
      goalRecall = `To optimize fat loss and preserve structural muscle, prioritizing high-satiety macronutrients and a gentle caloric deficit is our premier focal point.\n\n`;
    }

    return `A physical masterpiece requires premium, biological fuel. At Iron Pulse, we reject old-school crash dieting and repetitive, tasteless meal prep in favor of precision performance culinary layouts.\n\n` +
      goalRecall +
      `Key biological laws of premium nutrition include:\n\n` +
      `● **Personalized Metabolic Profiling**: We measure your metabolic breathing indices during rest to define how effectively your cells prioritize lipids versus carbohydrates.\n` +
      `● **Custom Bio-Gourmet Alignment**: We compile clean recipes with specialized nutritionists to stimulate natural somatic recovery, decrease inflammatory metrics, and boost daily cognitive clarity.\n` +
      `● **Consistent Amino Delivery**: Spread your daily protein targets across reliable intervals to maintain muscle recovery in a consistent, non-catabolic state.\n` +
      `● **Cellular Hydration**: Proper cellular hydration requires an exact balance of clean water, sodium, potassium, and magnesium, which directly increases muscle contractile strength.\n\n` +
      `Our local juice & wellness lounge provides medical-grade essential amino infusions and freshly customized post-workout balance shakes.\n\n` +
      `**How is your current relationship with nutrition?** Do you struggle more with daily food preparation, or are you hoping to find cleaner supplement protocols like creatine or isolates?`;
  }

  // 6. RECOVERY / CRYO / SAUNA / INFRARED / JOINTS
  if (
    text.includes('recovery') || 
    text.includes('stretch') || 
    text.includes('stiff') || 
    text.includes('injury') || 
    text.includes('cryo') || 
    text.includes('sauna') || 
    text.includes('longevity') || 
    text.includes('massage') ||
    text.includes('joint')
  ) {
    if (!session.interests.includes('recovery')) {
      session.interests.push('recovery');
    }
    saveChatSession(session);

    return `Uncompromising performance is only as fast as your recovery speed. True luxury lies in how quickly you reset and soothe your nervous system.\n\n` +
      `Our state-of-the-art Cellular Longevity Suite is directed by **Dr. Elena**, blending medical science and sensory indulgence:\n\n` +
      `● **Sub-Zero Cryotherapy**: Safe, brief cooling in liquid nitrogen vapor to constrict vascular walls and flush systemic inflammatory markers immediately.\n` +
      `● **Infrared Healing Sauna**: High-end light signatures that penetrate muscle tissues directly, activating heat-shock proteins to accelerate myofibrillar repair while keeping your mind wonderfully calm.\n` +
      `● **Restorative Float Pods**: Complete gravity-free physical isolation, which lowers continuous cortisol production and aligns your brainwaves to alpha status.\n` +
      `● **Joint Mobilization**: Corrective stretching routines aimed at restoring synovial fluid distribution to stiff joints.\n\n` +
      `Whether you walk out of a demanding leg session with Viktor or have joint tension from long boardroom sessions, our recovery protocols are tailored to reset your system completely.\n\n` +
      `**How does your body feel right now?** Are you recovering from any minor muscle strains, or are you looking for a routine to ease daily stiffness and improve flexibility?`;
  }

  // 7. PRICING & TIERED PATHWAYS
  if (
    text.includes('price') || 
    text.includes('cost') || 
    text.includes('fee') || 
    text.includes('how much') || 
    text.includes('membership') ||
    text.includes('tier') ||
    text.includes('subscription') ||
    text.includes('plan')
  ) {
    let customizedTierRec = '';
    if (session.goal === 'muscle') {
      customizedTierRec = `Because your path centers around pristine hypertrophic muscle development, our **Gold Pro Chrono** or **Black Obsidian Oracle** plans are by far the best choice, as they pair you directly with our specialized strength sensors and Coach Viktor.\n\n`;
    } else if (session.level === 'beginner') {
      customizedTierRec = `Since you are beginning your performance journey, we highly recommend our **Silver Biosphere** as a flawless baseline, or the **Gold Pro Chrono** if you want our clinicians to guide your daily biomechanics and posture.\n\n`;
    }

    return `Every lifelong biological transformation starts with a single, definitive decision. Let’s find the membership pathway that aligns with your lifestyle and unlocks your highest potential.\n\n` +
      customizedTierRec +
      `Our elite global pathways operate on premium, structured tiers:\n\n` +
      `● **SILVER BIOSPHERE ($129/mo)** — *Your baseline entry.* Includes comprehensive biochemical profiling upon entry, complete access to our pristine global training floors, select sensory recovery zone slots, and digital biometric progress tracking.\n` +
      `● **GOLD PRO CHRONO ($249/mo — Highly Recommended)** — *The metabolic engine.* Unlock continuous dynamic muscle tension metrics, personalized metabolic rate profiling, full biokinetic feedback loop integrations, and unlimited scheduled recovery contrast trials.\n` +
      `● **BLACK OBSIDIAN ORACLE ($499/mo)** — *The pinnacle of longevity and health optimization.* Features complete clinical blood diagnostics and cellular profiling, weekly customized performance and nutrition oversight, a direct private digital wire to your master coach, and unlimited premium recovery chamber treatments (Cryo, Infrared, Float Pods).\n\n` +
      `To protect member privacy, pristine floor ratios, and absolute safety, active slots are kept strictly limited.\n\n` +
      `Would you like to select **'Book Consultation'** below to initiate your initial diagnostic physical exam and lock in one of our empty registration slots?`;
  }

  // 8. COACHES / MENTORS
  if (
    text.includes('coach') || 
    text.includes('trainer') || 
    text.includes('who') || 
    text.includes('staff') || 
    text.includes('expert') ||
    text.includes('viktor') ||
    text.includes('aria') ||
    text.includes('marcus') ||
    text.includes('elena')
  ) {
    return `Our hand-picked mentors are not simple fitness trainers—they are clinical practitioners of human kinetics, physical therapy, and physical aesthetic mastery:\n\n` +
      `● **Viktor (Hypertrophy Master)**: Over 18 years prepping professional aesthetic athletes and optimizing pure mechanical load vectors.\n` +
      `● **Aria (Mitochondrial Conditioning)**: Deeply certified in biokinetic fat oxidation, HIIT science, and metabolic rates.\n` +
      `● **Marcus (Kinesiology & Movement)**: Dedicated to structural joint safety, corrective posturing, and rehabilitative physical therapy.\n` +
      `● **Dr. Elena (Longevity Clinical Director)**: Guides our somatic recovery suites, biochemical nutrition reviews, and sleep architecture parameters.\n\n` +
      `Every training hour with them is entirely private. Which of our mentors feels a bit more aligned with your current targets? I can easily introduce you!`;
  }

  // 9. LOCATIONS
  if (
    text.includes('location') || 
    text.includes('where') || 
    text.includes('gym') || 
    text.includes('address') || 
    text.includes('city') || 
    text.includes('boutique') || 
    text.includes('zurich') || 
    text.includes('tokyo') || 
    text.includes('beverly')
  ) {
    return `We operate three iconic international sanctuaries, designed with sleek minimalism, biophilic soundscapes, and state-of-the-art diagnostic gear:\n\n` +
      `● **Zurich Center Sanctuary**: Limmatquai 18 (Our flagship clinical wellness and hyperbaric oxygen hub)\n` +
      `● **Beverly Hills Sanctuary**: Avenue of the Stars 1200 (Focused on high-performance machinery and isometric testing)\n` +
      `● **Tokyo Ginza Sanctuary**: Chome-5-1 Ginza (Minimalist futuristic theme offering immersion contrast chambers and liquid cold-contrast baths)\n\n` +
      `Your member profile, biometric histories, and ongoing progress metrics sync securely across our global portal, permitting frictionless checkout and access in any city.\n\n` +
      `Do you reside in one of these global regions, or are you visiting us while on travel?`;
  }

  // 10. MINDSET / MOTIVATION / STUCK
  if (
    text.includes('mindset') || 
    text.includes('motivation') || 
    text.includes('hurdle') || 
    text.includes('consistency') || 
    text.includes('stuck') || 
    text.includes('discipline') || 
    text.includes('lazy') || 
    text.includes('feel like')
  ) {
    return `Building an outstanding, resilient body is not about finding infinite willpower or waiting for rare moments of inspiration. It is about constructing a premium routine so natural and effortless that consistency becomes automatic.\n\n` +
      `When motivation feels low, remind yourself of the biological law of micro-adaptation:\n\n` +
      `● **The 5-Minute Rule**: Simply step onto the floor or begin moving. More than 90% of the time, action generates motivation, not the other way around.\n` +
      `● **Protect Your Identity**: It is not about 'having to go to the gym'; it is about recognizing yourself as a dedicated individual who values cellular health, posture, and strength.\n` +
      `● **Lower the Starting Friction**: If a massive 2-hour workout feels too daunting, give yourself permission to complete a simple 20-minute movement routine. The momentum you keep is the target.\n\n` +
      `We design our sanctuary specifically to act as a peaceful sanctuary from daily stress, so you leave our floor feeling deeply recharged rather than depleted.\n\n` +
      `What has been your main obstacle to staying consistent in your past experiences? Is it time constraints, or feeling lost on what to focus on?`;
  }

  // 11. THANKS
  if (text.includes('thank') || text.includes('awesome') || text.includes('cool') || text.includes('great') || text.includes('nice') || text.includes('perfect')) {
    return `The honor is entirely mine. Supporting your physical evolution is our highest target. Let me know if you would like to ask any further details about nutrition, pricing, or if you are ready to select **'Book Consultation'** below to map your initial physical diagnostic!`;
  }

  // DEFAULT CONTEXTUAL ENGAGING FALLBACK
  let contextAddon = '';
  if (session.goal === 'muscle') {
    contextAddon = `Since we discussed muscle-building earlier, I'd highly recommend asking about Viktor's coaching style, or learning about our optimal post-workout nutrition layouts.\n\n`;
  } else if (session.goal === 'fat') {
    contextAddon = `Since we talked about conditioning and fat oxidation earlier, let me know if you want to explore how our infrared saunas accelerate your metabolic output, or what Aria's programs entail.\n\n`;
  }

  return `I appreciate you sharing that with me. Here at Iron Pulse, we are passionate about the physics of true human physical transformation. Every unique question you ask helps us fine-tune your parameters.\n\n` +
    contextAddon +
    `Let's take a direct step toward your goals. Ask me about **muscle building**, **fat loss strategies**, **beginner assistance**, **pricing plans**, or simply click the **'Book Consultation'** option below so we can coordinate your private physical diagnostic pass with Marcus or Dr. Elena!`;
}

// ----------------------------------------------------
// SIMULATED BACKEND API LOGGER AND LOCAL STORAGE PERSISTENCE
// ----------------------------------------------------
export const chatbotAPI = {
  /**
   * Saves a new consultation or program booking lead to Simulated Backend and logs professionally.
   */
  saveBooking(booking: Omit<BookingLead, 'id' | 'timestamp' | 'status'>): BookingLead {
    const newBooking: BookingLead = {
      ...booking,
      id: 'BKG-' + Math.floor(100000 + Math.random() * 900000),
      timestamp: new Date().toISOString(),
      status: 'PENDING_COORDINATION'
    };

    // Get existing bookings
    const bookings = this.getBookings();
    bookings.push(newBooking);
    localStorage.setItem('iron_pulse_bookings', JSON.stringify(bookings));

    // PROFESSIONAL RECONSTITUTED SYSTEM BACKEND LOGGING
    console.log(
      `%c[SYSTEM API] CONNECTED ● TRANSMITTING USER DIAGNOSTICS DEPLOYMENT TO DISPATCH...`,
      'color: #00F0FF; font-weight: bold; background: #000; padding: 4px;'
    );
    console.log('%cID GENERATOR SATELLITE: %s', 'color: #BD00FF', newBooking.id);
    console.table(newBooking);

    return newBooking;
  },

  /**
   * Retrieves all bookings from Simulated local database
   */
  getBookings(): BookingLead[] {
    const data = localStorage.getItem('iron_pulse_bookings');
    return data ? JSON.parse(data) : [];
  },

  /**
   * Saves direct customer inquiry logging
   */
  saveInquiry(message: string, category: string = 'General Chatbot Dialog'): InquiryLead {
    const newInquiry: InquiryLead = {
      id: 'INQ-' + Math.floor(100000 + Math.random() * 900000),
      message,
      category,
      timestamp: new Date().toISOString()
    };

    const inquiries = this.getInquiries();
    inquiries.push(newInquiry);
    localStorage.setItem('iron_pulse_inquiries', JSON.stringify(inquiries));

    console.log(
      `%c[SYSTEM API] DIRECT TELEMETRY INQUIRY COMMITTED SUCCESSFULLY`,
      'color: #39FF14; font-weight: bold; background: #000; padding: 4px;'
    );
    console.log(newInquiry);

    return newInquiry;
  },

  getInquiries(): InquiryLead[] {
    const data = localStorage.getItem('iron_pulse_inquiries');
    return data ? JSON.parse(data) : [];
  }
};
