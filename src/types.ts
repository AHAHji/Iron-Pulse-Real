export type Page =
  | 'home'
  | 'about'
  | 'programs'
  | 'trainers'
  | 'membership'
  | 'transformations'
  | 'blog'
  | 'contact';

export interface Brand {
  name: string;
  logo: string;
}

export interface Benefit {
  title: string;
  description: string;
  iconName: string;
}

export interface Program {
  id: string;
  title: string;
  category: 'strength' | 'cardio' | 'mind-body' | 'specialized';
  description: string;
  longDescription: string;
  duration: string;
  caloriesBurn: string;
  intensity: 'Medium' | 'High' | 'Extreme' | 'All Levels';
  features: string[];
  trainerId: string;
  image: string;
  gradient: string;
}

export interface Trainer {
  id: string;
  name: string;
  role: string;
  rating: number;
  certifications: string[];
  expertise: string[];
  bio: string;
  avatar: string;
  socials: {
    instagram?: string;
    twitter?: string;
    linkedin?: string;
  };
  achievements: string[];
}

export interface MembershipTier {
  id: string;
  name: string;
  priceMonthly: number;
  priceYearly: number;
  description: string;
  features: { name: string; included: boolean }[];
  isPopular: boolean;
  accent: string; // Tailwind class border/text glow
  badgeText?: string;
}

export interface Transformation {
  id: string;
  clientName: string;
  age: number;
  achievement: string;
  weightLoss?: string;
  muscleGained?: string;
  duration: string;
  beforeImg: string;
  afterImg: string;
  story: string;
  videoUrl?: string;
}

export interface BlogArticle {
  id: string;
  title: string;
  category: 'nutrition' | 'training' | 'lifestyle' | 'technology';
  excerpt: string;
  content: string;
  publishedAt: string;
  author: {
    name: string;
    role: string;
    avatar: string;
  };
  readTime: string;
  image: string;
  tags: string[];
}
