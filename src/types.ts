export type TipCategory = 
  | 'all'
  | 'nutrition'
  | 'workout'
  | 'hydration'
  | 'sleep_recovery'
  | 'mindset'
  | 'nigerian_living'
  | 'mythbusters';

export interface FitnessTip {
  id: string;
  title: string;
  category: TipCategory;
  summary: string;
  detailedAdvice: string;
  actionItem: string;
  nigerianContext?: string;
  tags: string[];
  isFeatured?: boolean;
}

export interface Exercise {
  id: string;
  name: string;
  durationSeconds: number; // e.g. 40s work
  restSeconds: number; // e.g. 20s rest
  reps?: string;
  instructions: string;
  focusArea: string;
  tip: string;
}

export interface WorkoutRoutine {
  id: string;
  title: string;
  description: string;
  durationMinutes: number;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  caloriesEstimate: number;
  category: 'Morning Energy' | 'Core & Belly' | 'No-Equipment Strength' | 'Mobility & Posture' | 'HIIT Burner' | 'Dumbbell & Keg Strength' | 'Resistance Band & Cardio';
  exercises: Exercise[];
}

export interface FoodGuideItem {
  id: string;
  name: string;
  localName?: string;
  category: 'Carbs & Swallows' | 'Proteins' | 'Soups & Stews' | 'Snacks & Drinks' | 'Fruits & Veggies';
  caloriesApprox: string;
  healthRating: 'Great Staple' | 'Eat In Moderation' | 'Watch Portion' | 'Superfood';
  benefits: string;
  healthySwapOrTip: string;
}

export interface DailyLog {
  date: string; // YYYY-MM-DD
  waterGlasses: number; // 1 glass = 250ml
  waterTarget: number; // default 10 glasses (2.5L)
  workoutCompleted: boolean;
  workoutName?: string;
  activeMinutes: number;
  stepsCount: number;
  energyLevel: 'Low' | 'Moderate' | 'High' | 'Unstoppable';
  completedChallengeToday: boolean;
  notes: string;
}

export interface DailyChallenge {
  id: string;
  title: string;
  description: string;
  category: string;
  targetCount: string;
}

export interface EquipmentExercise {
  name: string;
  targetMuscles: string;
  repsOrTime: string;
  howTo: string;
  proFormTip: string;
}

export interface EquipmentItem {
  id: string;
  name: string;
  category: 'Free Weights' | 'Bands & Cables' | 'Benches & Racks' | 'Conditioning & Agility';
  image: string;
  summary: string;
  bestFor: string;
  howToUseBasics: string[];
  exercises: EquipmentExercise[];
  beginnerMistakes: string[];
  safetyTips: string[];
  nigerianHomeHack: string;
}

export interface MemberProfile {
  name: string;
  contact?: string; // WhatsApp or email
  fitnessGoal: 'fat_loss' | 'muscle_gain' | 'stamina' | 'general_health';
  fitnessLevel: 'Beginner' | 'Intermediate' | 'Advanced';
  joinedAt: string;
}

export type SubscriptionPlanId = 
  | 'monthly_squad' 
  | 'mega_premium' 
  | 'consultation_1on1' 
  | 'monthly_1on1';

export interface SubscriptionPlan {
  id: SubscriptionPlanId;
  name: string;
  badge?: string;
  priceNaira: number;
  durationLabel: string;
  billingFrequency: string;
  savingsLabel?: string;
  description: string;
  features: string[];
  isPopular?: boolean;
}

export interface SubscriberMembership {
  isActive: boolean;
  subscriberName: string;
  subscriberEmail?: string;
  subscriberPhone?: string;
  planId: SubscriptionPlanId;
  planName: string;
  amountPaid: number;
  paymentMethod: 'opay_transfer' | 'instant_card_sim' | 'ussd_sim';
  referenceId: string;
  activatedAt: string;
  expiresAt: string;
  verifiedStatus: 'verified' | 'pending_transfer_review';
}

export interface AIVipTip {
  id: string;
  date: string;
  title: string;
  category: string;
  greeting: string;
  insight: string;
  actionChallenge: string;
  broadcastReadyText: string;
  isAiGenerated: boolean;
}

export interface SevenDayPlanDay {
  day: string;
  focus: string;
  workout: string;
  meals: string;
  waterTarget: string;
}

export interface VIPWelcomePack {
  welcomeMessage: string;
  sevenDayPlan: SevenDayPlanDay[];
  coachAdvice: string;
  generatedAt: string;
  isAiGenerated: boolean;
}

// Machine Detection & Live Workout Tracking
export interface FitnessMachine {
  id: string;
  name: string;
  category: 'Cable & Pulley' | 'Plate Loaded' | 'Pin-Selectorized' | 'Free Weight Rig' | 'Cardio';
  primaryMuscle: string;
  secondaryMuscles: string[];
  description: string;
  setupInstructions: string[];
  proTips: string[];
  safetyWarnings: string[];
  calorieBurnPerMin: number;
  iconName: string;
  sampleWeightOptionsKg: number[];
}

export interface MachineSetLog {
  setNumber: number;
  weightKg: number;
  reps: number;
  completed: boolean;
  rpe?: number; // Rate of perceived exertion 1-10
  restSeconds?: number;
  notes?: string;
}

export interface MachineWorkoutSession {
  id: string;
  machineId: string;
  machineName: string;
  category: string;
  primaryMuscle: string;
  date: string; // ISO string
  durationMinutes: number;
  sets: MachineSetLog[];
  totalVolumeKg: number;
  totalReps: number;
  estimatedCalories: number;
  notes?: string;
  perceivedEffort?: 'Easy' | 'Moderate' | 'Heavy' | 'Max Effort';
}

// Bluetooth Smart Eyewear & Live Music
export interface BluetoothEyewearState {
  isConnected: boolean;
  deviceName: string;
  batteryLevel: number; // 0-100
  latencyMs: number;
  isListeningAmbient: boolean; // Transparency mode
  volume: number; // 0-100
  eqPreset: 'Afrobeats Bass Boost' | 'Vocal Motivation' | 'Cardio Treble' | 'Heavy Iron Power';
  audioPromptCadence: 'every_5_reps' | 'end_of_set' | 'rest_countdown' | 'off';
  simulatedVoiceCoach: boolean;
}

export interface WorkoutMusicTrack {
  id: string;
  title: string;
  artist: string;
  bpm: number;
  durationLabel: string;
  energyLevel: 'Hype' | 'Intense' | 'Warmup' | 'Primal';
  genre: 'Afrobeats' | 'Amapiano' | 'High-Energy Drill' | 'Cinematic Hype';
  audioFrequencyProfile: {
    baseFreq: number;
    subBass: number;
    tempo: number;
  };
}

// Simeon Fitness Pro Brand Gear & Shoes (Custom Brand by Coach Simeon)
export type SimeonBrandCategory = 
  | 'all'
  | 'womens_activewear'
  | 'mens_activewear'
  | 'footwear_sneakers'
  | 'iron_club_pump'
  | 'accessories_gear'
  | 'compression_tops'
  | 'shorts_pants'
  | 'shoes_footwear'
  | 'hoodies_outerwear'
  | 'sports_bras_leggings'
  | 'gym_accessories'
  | string;

export interface SimeonBrandProduct {
  id: string;
  name: string;
  brand?: string;
  brandSubline?: string;
  category: SimeonBrandCategory;
  categoryLabel: string;
  priceNaira: number;
  originalPriceNaira?: number;
  gender: "Men's Athletic" | "Women's Athletic" | "Unisex Athlete";
  modelAmbassador?: string;
  modelPosture?: string;
  brandLogoPlacement?: string;
  colorways: {
    name: string;
    hex: string;
    bgClass: string;
  }[];
  sizes: string[];
  featuredImage: string;
  badge?: string;
  tagline: string;
  description: string;
  athleteReviewBySimeon: string;
  keySpecs: string[];
  materials: string;
  inStock: boolean;
}

export interface SimeonOrderItem {
  product: SimeonBrandProduct;
  selectedColor: string;
  selectedSize: string;
  quantity: number;
}

// Backward compatibility aliases
export type UnderArmourCategory = SimeonBrandCategory;
export type UnderArmourProduct = SimeonBrandProduct;
export type UnderArmourOrderItem = SimeonOrderItem;


// GitHub Athlete Monitor & Registration
export interface AthleteRegistration {
  id: string;
  name: string;
  contact?: string; // WhatsApp or Email
  fitnessGoal: 'fat_loss' | 'muscle_gain' | 'stamina' | 'general_health';
  fitnessLevel: 'Beginner' | 'Intermediate' | 'Advanced';
  joinedAt: string;
  githubIssueNumber?: number;
  githubIssueUrl?: string;
  syncedToGithub: boolean;
  notes?: string;
  clientIp?: string;
}

export interface GitHubMonitorStatus {
  isConfigured: boolean;
  repo: string;
  hasToken: boolean;
  totalAthletes: number;
  syncedAthletes: number;
  lastSyncTime?: string;
  lastIssueCreated?: {
    number: number;
    title: string;
    url: string;
    createdAt: string;
  };
}


