import { Brand, Benefit, Program, Trainer, MembershipTier, Transformation, BlogArticle } from './types';

export const BRANDS: Brand[] = [
  { name: 'Tesla Energy', logo: '⚡ TESLA ENERGY' },
  { name: 'Nike Lab', logo: '✔ NIKE LAB' },
  { name: 'Apple Fitness+', logo: '🍏 APPLE FIT+' },
  { name: 'Theragun Pro', logo: '◈ THERAGUN' },
  { name: 'Hyperice Bio', logo: '▲ HYPERICE' },
  { name: 'Technogym AI', logo: '◼ TECHNOGYM' },
];

export const BENEFITS: Benefit[] = [
  {
    title: 'Holographic AI Trainers',
    description: 'Every squat, lift, and breath analysed in real-time by multi-spectral motion cameras and personalized AI mechanics.',
    iconName: 'Cpu',
  },
  {
    title: 'Sub-Zero Cryo Chamber',
    description: 'Recover like professional athletes with immediate post-workout access to our advanced nitrogen cooling recovery pods.',
    iconName: 'ThermometerSnowflake',
  },
  {
    title: 'Biometric Access Control',
    description: 'Your biometric signature syncs with luxury lockers, customized supplement dispensers, and specialized smart machines.',
    iconName: 'Fingerprint',
  },
  {
    title: 'Hyperbaric Oxygen Pods',
    description: 'Boost tissue healing and supercharge cellular energy levels within our premium pressured medical oxygen lounge.',
    iconName: 'Wind',
  },
  {
    title: 'Olympic Plate Rigs',
    description: 'Hand-crafted, precision-calibrated competition grade equipment imported from European boutique engineering powerhouses.',
    iconName: 'Dumbbell',
  },
];

export const PROGRAMS: Program[] = [
  {
    id: 'prog_strength',
    title: 'Hypertrophy Protocol',
    category: 'strength',
    description: 'Scientific progressive overload targeting muscle architecture, visual density, and supreme raw power output.',
    longDescription: 'The Hypertrophy Protocol is engineered for those demanding elite muscular gains and physique transformation. Blending classical free-weight compound movements with modern dynamic resistance curves, we focus on muscle belly architecture, mechanical tension, and metabolic stress under professional supervision.',
    duration: '60 Mins',
    caloriesBurn: '680 kcal',
    intensity: 'Extreme',
    features: ['3D Biomechanical tracking', 'Post-workout protein cocktail', 'Myofascial decompression', 'Weekly body pod scans'],
    trainerId: 'trainer_1',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=600',
    gradient: 'from-amber-500 via-orange-600 to-red-650',
  },
  {
    id: 'prog_hiit',
    title: 'Neuro-Metabolic Shred',
    category: 'cardio',
    description: 'Explosive interval circuits coupled with atmospheric sensory immersion to force massive subcutaneous fat burning.',
    longDescription: 'Prepare to elevate your cellular metabolism. This program uses athletic power drills, rowing sprints, and kettlebell flow sequences in our sensory room. Fully responsive soundbeats change rhythm based on the collective heart-rate average of the squad, inducing a high-octane flow state.',
    duration: '45 Mins',
    caloriesBurn: '820 kcal',
    intensity: 'High',
    features: ['Real-time HR tracking on wall display', 'Lactate threshold evaluation', 'Hydration feedback system', 'Altitude simulator mask options'],
    trainerId: 'trainer_2',
    image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=600',
    gradient: 'from-pink-500 via-rose-600 to-red-600',
  },
  {
    id: 'prog_crossfit',
    title: 'Apex Conditioning',
    category: 'specialized',
    description: 'High-intensity functional multi-discipline testing power, endurance, agility, and mental grit.',
    longDescription: 'Apex Conditioning merges the absolute best of gymnastics, Olympic lifting, and heavy strongman mechanics. Our Olympic-sized training rigs offer continuous versatility to scale up force outputs, break endurance barriers, and craft a truly functional battle-tested athletic output.',
    duration: '50 Mins',
    caloriesBurn: '740 kcal',
    intensity: 'High',
    features: ['Climatic environmental chamber training', 'Gymnastic ring work', 'Sled pushes with electronic braking', 'Co-op digital leaderboards'],
    trainerId: 'trainer_3',
    image: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&q=80&w=600',
    gradient: 'from-cyan-500 via-blue-600 to-purple-700',
  },
  {
    id: 'prog_yoga',
    title: 'Zenith BioFlow',
    category: 'mind-body',
    description: 'A luxurious fusion of power vinyasa, dynamic flexibility, and deep brainwave audio therapy.',
    longDescription: 'Designed to balance highly intensive physical output with deep neuromuscular restoration. Zenith BioFlow pairs fluid yoga movements with guided infrared temperature chambers and ambient binaural beats, aligning posture, alleviating spinal compression, and soothing the central nervous system.',
    duration: '75 Mins',
    caloriesBurn: '340 kcal',
    intensity: 'Medium',
    features: ['Infrared room setting (35°C)', 'Binaural soundwave headphones', 'Organic herbal elixir infusion', 'Assisted deep stretching'],
    trainerId: 'trainer_4',
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=600',
    gradient: 'from-green-400 via-emerald-600 to-teal-700',
  },
  {
    id: 'prog_bodybuilding',
    title: 'Iron Aesthetics Pro',
    category: 'strength',
    description: 'Highly focused isolated stimulation designed for extreme structural balance and Greek proportions.',
    longDescription: 'Crafted for competitive standards or pure aesthetic devotees. Leveraging professional-grade biomechanic machinery, you will systematically stimulate target muscle zones. Includes specialized drop-sets, mechanical advantage loops, and complete nutritional macros tailoring.',
    duration: '60 Mins',
    caloriesBurn: '590 kcal',
    intensity: 'Extreme',
    features: ['3D muscle density imaging', 'Professional posing alignment', 'Supplements tailored to DNA profiles', 'Full-spectrum massage device use'],
    trainerId: 'trainer_1',
    image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&q=80&w=600',
    gradient: 'from-amber-600 via-red-650 to-purple-800',
  },
  {
    id: 'prog_hiit_fast',
    title: 'Quantum Velocity HIIT',
    category: 'cardio',
    description: 'Speed, power, micro-burst cardio, and core stability optimized for direct performance efficiency.',
    longDescription: 'Quantum Velocity HIIT utilizes rapid-acceleration curved manual treadmills, high-resistance fan bikes, and specialized interactive agility target boards. Perfect for busy executives looking for ultimate cardiovascular performance in a condensed time block.',
    duration: '30 Mins',
    caloriesBurn: '520 kcal',
    intensity: 'High',
    features: ['Real-time sweat electrolyte analysis', 'Curved treadmill power metrics', 'Core-balance pressure plating', 'Cold towel therapy post-workout'],
    trainerId: 'trainer_2',
    image: 'https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?auto=format&fit=crop&q=80&w=600',
    gradient: 'from-cyan-400 via-blue-500 to-indigo-600',
  },
];

export const TRAINERS: Trainer[] = [
  {
    id: 'trainer_1',
    name: 'Marcus ‘Goliath’ Vance',
    role: 'Head of Elite Strength Systems',
    rating: 4.9,
    certifications: ['IFBB Pro Athlete', 'BS in Kinesiology', 'CSCS Elite Specialist'],
    expertise: ['Anabolic Hypertrophy', 'Biomechanics', 'Elite Competition Prep'],
    bio: 'With over 14 years of coaching world champion competitors and high-profile executives, Marcus combines hard science with absolute mental focus to rebuild human strength and aesthetic art.',
    avatar: 'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?auto=format&fit=crop&q=80&w=600',
    socials: { instagram: '@marcus_goliath', twitter: '@marcusv_pro', linkedin: 'linkedin.com/in/marcus-vance' },
    achievements: ['Won 3x National Bodybuilding Titles', 'Trained 12+ Olympians & Top Tier Hollywood Stars'],
  },
  {
    id: 'trainer_2',
    name: 'Aria ‘Riot’ Sterling',
    role: 'Director of Neuro-Metabolics & HIIT',
    rating: 5.0,
    certifications: ['Master Olympic Club Coach', 'Functional Movement Specialist (FMS-Level 2)', 'Sports Nutritionist'],
    expertise: ['Fat Loss Speed Training', 'Neuro-Metabolic Activation', 'Athlete Energy Conditioning'],
    bio: 'Aria believes that human conditioning is a battle against the self. Her explosive energetic squads and meticulous science-focused shredded protocols push you well past physical boundaries.',
    avatar: 'https://images.unsplash.com/photo-1548690312-e3b507d8c110?auto=format&fit=crop&q=80&w=600',
    socials: { instagram: '@aria_riot', twitter: '@riot_conditioning' },
    achievements: ['Former Olympic Sprint Finalist', 'Created the patented Neuro-Metabolic Shred algorithm'],
  },
  {
    id: 'trainer_3',
    name: 'Viktor ‘Apex’ Kozlov',
    role: 'Head CrossFit & Tactical Conditioning',
    rating: 4.8,
    certifications: ['CrossFit Level 3 certified', 'Tactical Strength coach', 'USA Weightlifting Master'],
    expertise: ['Olympic Weightlifting', 'Functional Agility', 'High G-Force Endurance'],
    bio: 'Viktor trained under physical readiness masters in Europe. His rigid but highly motivating structured programs prepare bodies for top-tier operational levels, physical endurance, and functional mobility.',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=600',
    socials: { instagram: '@viktor_apex_fit', linkedin: 'linkedin.com/in/viktor-kozlov' },
    achievements: ['CrossFit Games Veteran top 15 finish', 'Prepared special forces tactical units for deployment'],
  },
  {
    id: 'trainer_4',
    name: 'Elena ‘Serene’ Park',
    role: 'Zenith Yoga Lead & Breathologist',
    rating: 4.9,
    certifications: ['Advanced Yoga Teacher (RYT-500)', 'Neuromuscular Therapist', 'Oxygen Advantage Coach'],
    expertise: ['Movement Fluidity', 'Central Nervous Recovery', 'Postural alignment'],
    bio: 'Elena specializes in active restoration, yoga biomechanics, and oxygen threshold therapy. She designs optimal recover-to-build schedules that secure alignment and restore neurological health.',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=600',
    socials: { instagram: '@elena_serene', twitter: '@elena_yoga' },
    achievements: ['Studied yoga directly in Northern India for 3 years', 'Pioneered custom flow dynamics for NFL teams during offseasons'],
  },
];

export const MEMBERSHIPS: MembershipTier[] = [
  {
    id: 'tier_basic',
    name: 'Iron Access',
    priceMonthly: 129,
    priceYearly: 109,
    description: 'Complete high-fidelity luxury strength training experience to unlock elite physical outputs.',
    features: [
      { name: 'Full access to state-of-the-art weights zone', included: true },
      { name: 'Luxury change rooms & eucalyptus towels', included: true },
      { name: 'Real-time interactive mobile app progress sync', included: true },
      { name: '1 Biomechanical body scan per month', included: true },
      { name: 'Sub-zero cryotherapy access', included: false },
      { name: '1-on-1 expert coaching consultations', included: false },
      { name: 'Exclusive metabolic profiling checks', included: false },
    ],
    isPopular: false,
    accent: 'border-white/10 hover:border-cyan-500/50 shadow-none',
  },
  {
    id: 'tier_pro',
    name: 'Pulse Pro Elite',
    priceMonthly: 249,
    priceYearly: 199,
    description: 'Our signature bio-hacking fitness and ultimate recovery membership. Master your biology.',
    features: [
      { name: 'Full access to state-of-the-art weights zone', included: true },
      { name: 'Luxury change rooms & eucalyptus towels', included: true },
      { name: 'Real-time interactive mobile app progress sync', included: true },
      { name: 'Unlimited dynamic group workout classes', included: true },
      { name: '3 Sub-zero cryotherapy sessions monthly', included: true },
      { name: '2 Biomechanical body scans per month', included: true },
      { name: '1 Monthly 1-on-1 expert training advisor session', included: true },
      { name: 'AI supplement selection custom bars', included: true },
      { name: 'Molecular wellness suite (Hyperbaric room)', included: false },
    ],
    isPopular: true,
    accent: 'border-cyan-500 shadow-[0_0_25px_rgba(0,240,255,0.25)] ring-1 ring-cyan-400',
    badgeText: 'MOST POPULAR',
  },
  {
    id: 'tier_vip',
    name: 'Black Obsidian VIP',
    priceMonthly: 499,
    priceYearly: 399,
    description: 'Complete unrestricted lifestyle partnership. Direct ultimate luxury transformation.',
    features: [
      { name: '24/7 Unrestricted boutique access with DNA login', included: true },
      { name: 'Unlimited world-class classes & priority bookings', included: true },
      { name: 'Unlimited cryogenic nitrogen recoveries', included: true },
      { name: 'Unlimited hyperbaric oxygen therapy sessions', included: true },
      { name: 'Constant 1-on-1 elite private trainer pairing', included: true },
      { name: 'Weekly custom nutrient IV dripping and blood analysis', included: true },
      { name: 'Private luxury changing suite + personal laundry service', included: true },
      { name: 'VIP entry to internal high-end events and international locations', included: true },
    ],
    isPopular: false,
    accent: 'border-purple-600 hover:border-purple-500 shadow-[0_0_30px_rgba(189,0,255,0.2)] hover:shadow-[0_0_40px_rgba(189,0,255,0.45)]',
    badgeText: 'ULTIMATE LUXURY',
  },
];

export const TRANSFORMATIONS: Transformation[] = [
  {
    id: 'trans_1',
    clientName: 'Julian Wright',
    age: 32,
    achievement: 'Aesthetic Transformation Champion',
    weightLoss: '-16 kg Fat',
    muscleGained: '+8.5 kg Muscle',
    duration: '16 Weeks',
    beforeImg: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=500',
    afterImg: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=500',
    story: "I had a fast-paced finance job and was consistently sleep-deprived. Iron Pulse changed my perspective on fitness. The bio-tracking system allowed us to fine-tune workouts, and the combination of Marcus\\' training and regular Cryotherapy sessions helped me recover at supersonic speed. I gained muscle and shredded body fat like never before.",
    videoUrl: 'https://www.youtube.com',
  },
  {
    id: 'trans_2',
    clientName: 'Gabriella Thorne',
    age: 28,
    achievement: 'Athletic Agility & Hyper-Conditioning',
    weightLoss: '-9 kg Fat',
    muscleGained: '+4 kg Muscle',
    duration: '12 Weeks',
    beforeImg: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=500',
    afterImg: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&q=80&w=500',
    story: 'My energy limits were extremely low. Training under Aria Sterling in the high-intensity altitude intervals rebuilt my aerobic threshold. The metabolic tests in the clinic showed that my muscle cell recovery rate improved by 40%. The before/after photos speak for themselves, but the inner mental high is the real gain.',
  },
];

export const BLOGS: BlogArticle[] = [
  {
    id: 'blog_1',
    title: 'Bio-Hacking Muscle Hypertrophy: Neuromuscular Mechanics',
    category: 'training',
    excerpt: 'Explore how targeted molecular stress and real-time biometric feedback are redefining conventional lifting paradigms.',
    content: `For decades, the standard hypertrophy formula has been straightforward: mechanical tension, metabolic stress, and muscle damage. However, luxury physical laboratories are proving that the efficiency of this stress is highly dependent on central nervous system (CNS) priming.

At Iron Pulse Fitness, we utilize live multi-spectral camera feeds to analyse dynamic biomechanics at the joints. By measuring the precise speed deceleration of lifters relative to their maximum force capabilities, we can detect the exact moment of muscle failure without inducing chronic nervous exhaustion.

### Tactical Takeaway
1. **Primer Loops**: Perform explosive neural priming before heavy loads (e.g. isometric holds or rapid bounds).
2. **Dynamic Acceleration**: Drive load concentric phases with absolute maximal intention.
3. **Deceleration Metrics**: Stop sets immediately once voluntary kinetic speed drops below 30% of standard baseline, securing massive gains without CNS burnout.`,
    publishedAt: 'May 18, 2026',
    author: {
      name: 'Dr. Lucas Sterling',
      role: 'Director of Biomechanics',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150',
    },
    readTime: '6 min read',
    image: 'https://images.unsplash.com/photo-1605296867304-46d5465a25f1?auto=format&fit=crop&q=80&w=600',
    tags: ['Muscle Physics', 'Hypertrophy', 'Neuroscience'],
  },
  {
    id: 'blog_2',
    title: 'Supersonic Cellular Recovery: Cryotherapy vs. Ice Baths',
    category: 'lifestyle',
    excerpt: 'The critical science of extreme temperature therapy and how sub-zero cooling triggers systemic anti-inflammatory responses.',
    content: `The modern athlete is only as elite as their capacity to recover. When you drop tissue temperatures rapidly, you elicit systemic protective responses of incredible biological value. This article analyses why liquid nitrogen localized cryotherapy holds a massive structural edge over traditional ice-water immersion.

With subzero cryotherapy ranging from -120°C to -150°C, the skin surface temperature drops in seconds. This triggers immediate vasoconstriction, shunting the blood inwards to protect vital organs.

Upon exiting the chamber, oxygen-rich, nutrient-dense blood surges back into peripheral tissues. This immediate flushing action accelerates metabolic waste clearance and stimulates rapid myofascial cell recovery.

### Cryotherapy Superpowers:
* **Speed**: Complete treatment in 3 minutes flat compared to 15 excruciating, tissue-damaging minutes in ice baths.
* **Inflammatory Block**: Severe, cold-induced release of norepinephrine disables molecular pain receptors.
* **Metabolic Spike**: Triggers a rapid transition of white adipose tissue to calorie-burning brown fat.`,
    publishedAt: 'May 12, 2026',
    author: {
      name: 'Aria Sterling',
      role: 'Head Trainer',
      avatar: 'https://images.unsplash.com/photo-1548690312-e3b507d8c110?auto=format&fit=crop&q=80&w=150',
    },
    readTime: '4 min read',
    image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=600',
    tags: ['Cryotherapy', 'Biohacking', 'Inflammation'],
  },
  {
    id: 'blog_3',
    title: 'The Blueprint for DNA-Optimized Micronutrition',
    category: 'nutrition',
    excerpt: 'A comprehensive study on why generalized eating guides fail, and how genetic profiling dictates metabolic fuel requirements.',
    content: `There is no such thing as a human baseline diet. While general macronutrient profiles (proteins, fats, and carbs) are helpful starting targets for novice lifters, elite physique crafting requires deep molecular sequencing.

Individual human systems possess dramatic variance in enzyme production, salivary amylase capacities, and lipid clearance, directly determining how we digest and utilize nutrients.

At Iron Pulse, we recommend that VIP members undergo advanced DNA salivary screening. This ensures we can balance digestive efficiency, accelerate hormone synthesis, and prevent cellular inflammation.

### The Key Discoveries
* **Lipid Tolerances**: Certain genotypes experience severe blood insulin resistance and fat gains under clean ketogenic high-fat diets.
* **Starch Digestion**: High AMY1 gene copy counts enable rapid starch metabolism, allowing massive carb loading during workout windows without fat conversion.
* **Oxidative Defenses**: Customizing specific trace vitamins blocks systemic cell aging.`,
    publishedAt: 'May 04, 2026',
    author: {
      name: 'Elena Park',
      role: 'Nutrition Advisor',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150',
    },
    readTime: '5 min read',
    image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&q=80&w=600',
    tags: ['Aesthetic Macros', 'Salivary Testing', 'Hormonal Health'],
  },
];
