import femaleModelImg from '../assets/images/female_fitness_model_1789349597521.jpg';
import maleModelImg from '../assets/images/male_fitness_model_1789349611035.jpg';
import femalePostureImg from '../assets/images/female_model_postures_1789349738467.jpg';
import malePostureImg from '../assets/images/male_model_postures_1789349751567.jpg';
import shoesImg from '../assets/images/nike_adidas_shoes_1789349641394.jpg';
import actionImg from '../assets/images/fitness_models_action_1789349657929.jpg';
import sfLogoImg from '../assets/images/simeon_sf_logo_1789349624699.jpg';
import femaleAcidwashImg from '../assets/images/female_acidwash_set_1789351804227.jpg';
import maleStringerImg from '../assets/images/male_stringer_shoot_1789351824526.jpg';
import femaleContourCropImg from '../assets/images/female_contour_crop_1789351842673.jpg';
import malePumpCoverImg from '../assets/images/male_pump_cover_1789351858742.jpg';
import sneakerShootImg from '../assets/images/sneaker_shoot_1789351876433.jpg';

export interface SimeonColorway {
  name: string;
  hex: string;
  bgClass: string;
}

export type SimeonBrandCategory = 
  | 'all'
  | 'womens_activewear'
  | 'mens_activewear'
  | 'footwear_sneakers'
  | 'iron_club_pump'
  | 'accessories_gear';

export interface SimeonProduct {
  id: string;
  name: string;
  category: SimeonBrandCategory;
  categoryLabel: string;
  brandSubline: string; // 'Simeon Custom Pro' | 'Nike x Simeon' | 'Adidas x Simeon' | 'Air Jordan x Simeon'
  priceNaira: number;
  originalPriceNaira?: number;
  gender: "Women's Athletic" | "Men's Athletic" | "Unisex Athlete";
  modelAmbassador: string;
  modelPosture: string;
  brandLogoPlacement: string;
  colorways: SimeonColorway[];
  sizes: string[];
  featuredImage: string;
  badge?: string;
  tagline: string;
  description: string;
  athleteReviewBySimeon: string;
  keySpecs: string[];
  materials: string;
  inStock: boolean;
  brand?: string;
}

export const SIMEON_BRAND_ASSETS = {
  logo: sfLogoImg,
  femaleLeadModel: femaleModelImg,
  maleLeadModel: maleModelImg,
  femalePosture: femalePostureImg,
  malePosture: malePostureImg,
  shoesShowcase: shoesImg,
  actionLookbook: actionImg,
  femaleAcidwash: femaleAcidwashImg,
  maleStringer: maleStringerImg,
  femaleContourCrop: femaleContourCropImg,
  malePumpCover: malePumpCoverImg,
  sneakerShoot: sneakerShootImg,
};

export const BRAND_ASSETS = {
  ...SIMEON_BRAND_ASSETS,
  sfLogo: sfLogoImg,
  femaleModel: femaleModelImg,
  maleModel: maleModelImg,
  femalePostures: femalePostureImg,
  malePostures: malePostureImg,
  shoes: shoesImg,
  action: actionImg
};

export const ATHLETE_MODELS = {
  female: {
    id: 'female_lead',
    name: 'Adaeze (Lead Female Ambassador)',
    role: 'Simeon Fitness Lead Female Model',
    facialPhoto: femaleAcidwashImg,
    image: femaleAcidwashImg,
    postureImage: femalePostureImg,
    specialty: 'Glute & Sculpt Specialist',
    facialFeatures: 'Authentic facial styling with braided high top bun, warm radiant complexion',
    height: '5ft 8in (173cm)',
    modelSize: 'Wearing Size S',
  },
  male: {
    id: 'male_lead',
    name: 'Coach Simeon (Founder & Athlete)',
    role: 'Elite Conditioning Coach & Pro Model',
    facialPhoto: '/public/assets/aistudio/E68EF888-4496-4CB8-B4F8-8287D26E3C48_d1135bcc.jpeg',
    image: '/public/assets/aistudio/E68EF888-4496-4CB8-B4F8-8287D26E3C48_d1135bcc.jpeg',
    postureImage: malePostureImg,
    specialty: 'Heavy Iron & Pump Specialist',
    facialFeatures: 'Coach Simeon professional portrait in Under Armour athletic apparel',
    height: '6ft 1in (185cm)',
    modelSize: 'Wearing Size L',
  }
};

const RAW_SIMEON_BRAND_PRODUCTS: SimeonProduct[] = [
  // ==========================================
  // SECTION 1: WOMEN'S PERFORMANCE COLLECTION (15 Designs)
  // ==========================================
  {
    id: 'sim-w-01',
    name: 'Simeon Signature High-Waist Seamless Biker Shorts Set',
    category: 'womens_activewear',
    categoryLabel: "Women's Activewear",
    brandSubline: 'Simeon Custom Pro',
    priceNaira: 38500,
    originalPriceNaira: 45000,
    gender: "Women's Athletic",
    modelAmbassador: "Lead Female Ambassador (Real Facial Updo)",
    modelPosture: "Deep Squat Mobility & Glute Engagement",
    brandLogoPlacement: "Embossed Vibrant SF Orange Monogram on High-Rise Waistband",
    colorways: [
      { name: 'Midnight Onyx Black', hex: '#0f172a', bgClass: 'bg-slate-950' },
      { name: 'Crimson Power Red', hex: '#dc2626', bgClass: 'bg-red-600' },
      { name: 'Lavender Mist', hex: '#a855f7', bgClass: 'bg-purple-500' },
      { name: 'Simeon Fiery Orange', hex: '#ea580c', bgClass: 'bg-orange-600' }
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    featuredImage: femaleModelImg,
    badge: "Lead Model's Signature Set",
    tagline: 'Sculpting compression micro-rib with zero-front seam and 4-way squat-proof stretch.',
    description: 'Designed exclusively for Coach Simeon’s female athletes. Engineered with double-knit four-way stretch yarn to provide unyielding tummy control and maximum contouring without transparency under harsh gym lighting.',
    athleteReviewBySimeon: 'Our female lead ambassador tested this through 120kg barbell squats and jump rope sprint circuits. Stays anchored on the hips with zero roll-down.',
    keySpecs: ['100% squat-proof opaque fabric', 'High-compression tummy support panel', 'Moisture-wicking micro air channels', 'Zero center front seam for anti-camel design'],
    materials: '78% Polyamide Microfiber / 22% Spandex',
    inStock: true
  },
  {
    id: 'sim-w-02',
    name: 'Simeon Ribbed Zip-Up Long-Sleeve Crop & Contour Legging Set',
    category: 'womens_activewear',
    categoryLabel: "Women's Activewear",
    brandSubline: 'Simeon Custom Pro',
    priceNaira: 46000,
    originalPriceNaira: 54000,
    gender: "Women's Athletic",
    modelAmbassador: "Lead Female Ambassador (Real Facial Updo)",
    modelPosture: "Overhead Dumbbell Extension & Core Bracing",
    brandLogoPlacement: "Minimalist Orange SF Chest Badge & Thigh Crest",
    colorways: [
      { name: 'Pure Chalk White', hex: '#f8fafc', bgClass: 'bg-slate-100' },
      { name: 'Stealth Carbon Black', hex: '#18181b', bgClass: 'bg-zinc-900' },
      { name: 'Lagos Sky Blue', hex: '#0284c7', bgClass: 'bg-sky-600' }
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    featuredImage: femalePostureImg,
    badge: 'Best Seller',
    tagline: 'High-neck ergonomic quarter-zip with thumb loops for upper-body conditioning.',
    description: 'Form-fitting ribbed technical activewear set. The quarter-zip lets you regulate body temperature between intense HIIT intervals and recovery sets.',
    athleteReviewBySimeon: 'The thumbholes keep the sleeves locked in place during burpees and battle ropes. Hugs the arms and waist with sleek athletic luxury.',
    keySpecs: ['Reinforced thumb loop cuffs', 'Smooth YKK custom zip', 'Buttery-soft seamless rib structure', 'Sweat-resistant anti-odor ion coating'],
    materials: '80% Nylon / 20% Elastane SculptRib',
    inStock: true
  },
  {
    id: 'sim-w-03',
    name: 'Simeon Sculpt Cross-Back High-Impact Sports Bra',
    category: 'womens_activewear',
    categoryLabel: "Women's Activewear",
    brandSubline: 'Simeon Custom Pro',
    priceNaira: 24000,
    originalPriceNaira: 29000,
    gender: "Women's Athletic",
    modelAmbassador: "Lead Female Ambassador (Real Facial Updo)",
    modelPosture: "Treadmill Sprint & High-Speed Skipping",
    brandLogoPlacement: "Geometric SF Orange Badge Centered on Under-Bust Band",
    colorways: [
      { name: 'Midnight Onyx', hex: '#09090b', bgClass: 'bg-neutral-950' },
      { name: 'Sunset Tangerine', hex: '#f97316', bgClass: 'bg-orange-500' },
      { name: 'Olive Green', hex: '#65a30d', bgClass: 'bg-lime-600' }
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    featuredImage: femaleModelImg,
    badge: 'High Impact',
    tagline: 'Maximum bounce suppression with breathable multi-strap geometric back.',
    description: 'Engineered for intense cardio, sprint conditioning, and heavy compound training. Features removable contoured padding and wide compression straps.',
    athleteReviewBySimeon: 'Provides elite bounce control for jump rope speed drills without digging into the trapezius muscles.',
    keySpecs: ['Bounce-reducing wide underband', 'Removable molded push cups', 'Sweat-wicking back grid', 'Non-slip shoulder strap geometry'],
    materials: '75% Polyester / 25% Spandex AirFlex',
    inStock: true
  },
  {
    id: 'sim-w-04',
    name: 'Simeon Seamless Ombré Contoured Leggings',
    category: 'womens_activewear',
    categoryLabel: "Women's Activewear",
    brandSubline: 'Simeon Custom Pro',
    priceNaira: 34000,
    originalPriceNaira: 40000,
    gender: "Women's Athletic",
    modelAmbassador: "Lead Female Ambassador (Real Facial Updo)",
    modelPosture: "Barbell Romanian Deadlift Stance",
    brandLogoPlacement: "SF Orange Emblem on Left Hip",
    colorways: [
      { name: 'Charcoal to Sunset Ombré', hex: '#ea580c', bgClass: 'bg-orange-600' },
      { name: 'Black to Lavender Fade', hex: '#9333ea', bgClass: 'bg-purple-600' },
      { name: 'Navy to Electric Blue', hex: '#2563eb', bgClass: 'bg-blue-600' }
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    featuredImage: femalePostureImg,
    badge: 'Glute Contour',
    tagline: 'Jacquard shadow shading engineered to accentuate natural glute curvature.',
    description: 'Optical contouring knit technology creates dimensional contrast around the hamstrings and glutes while delivering heavy compressive thigh support.',
    athleteReviewBySimeon: 'The ombré weave highlights leg definition and keeps you confident during heavy squats.',
    keySpecs: ['Glute-accentuating knit shading', 'Anti-slip inner waistband ribbing', 'Zero shear transparency', 'Thermal regulating yarns'],
    materials: '82% Polyamide / 18% Elastane',
    inStock: true
  },
  {
    id: 'sim-w-05',
    name: 'Simeon Open-Back Mobility Training Tank',
    category: 'womens_activewear',
    categoryLabel: "Women's Activewear",
    brandSubline: 'Simeon Custom Pro',
    priceNaira: 22000,
    originalPriceNaira: 26000,
    gender: "Women's Athletic",
    modelAmbassador: "Lead Female Ambassador (Real Facial Updo)",
    modelPosture: "Lat Pull-Down & Upper Back Flare",
    brandLogoPlacement: "Reflective SF Chest Insignia",
    colorways: [
      { name: 'Pure White', hex: '#ffffff', bgClass: 'bg-white' },
      { name: 'Onyx Black', hex: '#000000', bgClass: 'bg-black' },
      { name: 'Coral Rose', hex: '#f43f5e', bgClass: 'bg-rose-500' }
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    featuredImage: femaleModelImg,
    badge: 'Breathable Flow',
    tagline: 'Featherlight modal fabric with a deep open keyhole back for ultimate cooling.',
    description: 'Light as air and silky to the touch, this open-back tank lets heat vent naturally while showcasing your back muscles and sports bra strappiness.',
    athleteReviewBySimeon: 'Essential for humid gym days. You stay dry and breezy even during 45-minute HIIT circuits.',
    keySpecs: ['Open keyhole ventilation', 'Ultra-drape micro-modal fabric', 'Quick-drying fiber weave'],
    materials: '92% Micro-Modal / 8% Elastane',
    inStock: true
  },
  {
    id: 'sim-w-06',
    name: 'Simeon 2-Piece Booty Shorts & Strappy Bralette Set',
    category: 'womens_activewear',
    categoryLabel: "Women's Activewear",
    brandSubline: 'Simeon Custom Pro',
    priceNaira: 32000,
    originalPriceNaira: 38000,
    gender: "Women's Athletic",
    modelAmbassador: "Lead Female Ambassador (Real Facial Updo)",
    modelPosture: "Gym Bench Rest & Hydration Stance",
    brandLogoPlacement: "SF Monogram on Center Chest & Right Hip",
    colorways: [
      { name: 'Stealth Blackout', hex: '#111827', bgClass: 'bg-gray-900' },
      { name: 'Vibrant Magenta', hex: '#be185d', bgClass: 'bg-pink-700' },
      { name: 'Bright Simeon Orange', hex: '#ea580c', bgClass: 'bg-orange-600' }
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    featuredImage: femaleModelImg,
    badge: 'Hot Weather Pick',
    tagline: '4-inch inseam athletic booty shorts paired with an athletic strappy top.',
    description: 'Built for high-heat conditions and maximum leg freedom. Stays firmly in place on the quads without riding up during walking lunges.',
    athleteReviewBySimeon: 'The thigh cuff doesn’t squeeze or pinch skin. Unmatched comfort when you want to train fast and light.',
    keySpecs: ['Non-pinch soft leg grips', 'Double layer front lining', 'Sweat-wicking micro-poly'],
    materials: '85% Polyester / 15% Spandex',
    inStock: true
  },
  {
    id: 'sim-w-07',
    name: 'Simeon Cropped Heavyweight Fleece Gym Hoodie',
    category: 'womens_activewear',
    categoryLabel: "Women's Activewear",
    brandSubline: 'Simeon Custom Pro',
    priceNaira: 39000,
    originalPriceNaira: 46000,
    gender: "Women's Athletic",
    modelAmbassador: "Lead Female Ambassador (Real Facial Updo)",
    modelPosture: "Pre-Workout Warmup & Jump Rope Stance",
    brandLogoPlacement: "Embroidered High-Density SF Orange Chest Monogram",
    colorways: [
      { name: 'Heather Grey', hex: '#94a3b8', bgClass: 'bg-slate-400' },
      { name: 'Midnight Pitch', hex: '#020617', bgClass: 'bg-slate-950' },
      { name: 'Warm Apricot', hex: '#fdba74', bgClass: 'bg-orange-300' }
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    featuredImage: femalePostureImg,
    badge: 'Warmup Essential',
    tagline: 'Raw-cut cropped hem with brushed fleece interior for quick muscle warmup.',
    description: 'Trap warmth fast during the first 15 minutes of your gym session. The cropped cut accentuates your waistline while leaving legs free.',
    athleteReviewBySimeon: 'Puts you in the zone immediately. Keeps your rotator cuffs warm without causing overheating.',
    keySpecs: ['Heavyweight 380GSM cotton fleece', 'Double-layered cozy hood', 'Raw edge vintage hem'],
    materials: '80% Cotton / 20% Polyester Heavy Fleece',
    inStock: true
  },
  {
    id: 'sim-w-08',
    name: 'Simeon Pro Seamless Gym Unitard / Romper',
    category: 'womens_activewear',
    categoryLabel: "Women's Activewear",
    brandSubline: 'Simeon Custom Pro',
    priceNaira: 42000,
    originalPriceNaira: 49000,
    gender: "Women's Athletic",
    modelAmbassador: "Lead Female Ambassador (Real Facial Updo)",
    modelPosture: "Gymnastic Flexibility & Yoga Split",
    brandLogoPlacement: "SF Orange Jacquard on Left Ribcage & Upper Back",
    colorways: [
      { name: 'Carbon Black', hex: '#18181b', bgClass: 'bg-zinc-900' },
      { name: 'Olive Green', hex: '#3f6212', bgClass: 'bg-lime-800' },
      { name: 'Deep Royal Plum', hex: '#581c87', bgClass: 'bg-purple-900' }
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    featuredImage: femaleModelImg,
    badge: 'One-Piece Luxury',
    tagline: 'Zero waistband shifting. An all-in-one contoured athletic catsuit for serious training.',
    description: 'One piece, zero distractions. Smooth compressive knit conforms to your body like a second skin, eliminating all waist gaps and shifting shirts.',
    athleteReviewBySimeon: 'A showstopper in the gym. Unmatched freedom of movement on kettlebell swings and handstand work.',
    keySpecs: ['One-piece seamless construction', 'Cross-back stability straps', 'Gusseted anti-tear crotch'],
    materials: '77% Polyamide / 23% Spandex SculptMesh',
    inStock: true
  },
  {
    id: 'sim-w-09',
    name: 'Simeon High-Waist Squat-Proof Power Tights',
    category: 'womens_activewear',
    categoryLabel: "Women's Activewear",
    brandSubline: 'Simeon Custom Pro',
    priceNaira: 32000,
    originalPriceNaira: 38000,
    gender: "Women's Athletic",
    modelAmbassador: "Lead Female Ambassador (Real Facial Updo)",
    modelPosture: "Sumo Deadlift & Barbell Thrust",
    brandLogoPlacement: "SF Orange Linear Monogram down the Calf",
    colorways: [
      { name: 'True Jet Black', hex: '#000000', bgClass: 'bg-black' },
      { name: 'Crimson Wine', hex: '#881337', bgClass: 'bg-rose-900' },
      { name: 'Electric Cobalt', hex: '#1d4ed8', bgClass: 'bg-blue-700' }
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    featuredImage: femalePostureImg,
    badge: 'Squat Proof Tested',
    tagline: 'Dual side pockets for smartphone storage with firm quad compression.',
    description: 'Built for leg days. Features reinforced interlocking seams that can withstand the deepest range of motion on leg presses and hack squats.',
    athleteReviewBySimeon: 'The deep side pockets hold your phone securely during sprints and heavy lifts.',
    keySpecs: ['Dual drop-in hip pockets', 'Reinforced flat-lock seams', 'Anti-chafing smooth waistband'],
    materials: '76% Polyester / 24% Spandex ProLock',
    inStock: true
  },
  {
    id: 'sim-w-10',
    name: 'Simeon Flow Motion Mesh-Paneled Training Tee',
    category: 'womens_activewear',
    categoryLabel: "Women's Activewear",
    brandSubline: 'Simeon Custom Pro',
    priceNaira: 23500,
    originalPriceNaira: 28000,
    gender: "Women's Athletic",
    modelAmbassador: "Lead Female Ambassador (Real Facial Updo)",
    modelPosture: "Agility Ladder & Jump Drills",
    brandLogoPlacement: "Reflective SF Chest Insignia & Back Neck Stamp",
    colorways: [
      { name: 'Arctic White', hex: '#f1f5f9', bgClass: 'bg-slate-100' },
      { name: 'Pitch Black', hex: '#0f172a', bgClass: 'bg-slate-900' },
      { name: 'Sunset Peach', hex: '#fb923c', bgClass: 'bg-orange-400' }
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    featuredImage: femaleModelImg,
    badge: 'Max Ventilation',
    tagline: 'Strategic laser-cut mesh along the spine and ribs for rapid convective airflow.',
    description: 'Delivers continuous cooling breeze across your back. Styled with a curved hem that sits comfortably over leggings or shorts.',
    athleteReviewBySimeon: 'Ideal for outdoor running on hot Lagos mornings or high-intensity stair climbing.',
    keySpecs: ['Laser-cut spine mesh', 'Anti-cling static free tech', 'Raglan sleeve freedom'],
    materials: '88% Recycled Polyester / 12% Elastane AirMesh',
    inStock: true
  },
  {
    id: 'sim-w-11',
    name: 'Simeon Seamless Ribbed Biker Unitard Short',
    category: 'womens_activewear',
    categoryLabel: "Women's Activewear",
    brandSubline: 'Simeon Custom Pro',
    priceNaira: 36000,
    originalPriceNaira: 42000,
    gender: "Women's Athletic",
    modelAmbassador: "Lead Female Ambassador (Real Facial Updo)",
    modelPosture: "Spin Bike & HIIT Cycling",
    brandLogoPlacement: "SF Orange Chest Badge",
    colorways: [
      { name: 'Espresso Brown', hex: '#451a03', bgClass: 'bg-amber-950' },
      { name: 'Onyx Black', hex: '#09090b', bgClass: 'bg-zinc-950' },
      { name: 'Sage Green', hex: '#4d7c0f', bgClass: 'bg-lime-700' }
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    featuredImage: femaleModelImg,
    badge: 'Athleisure Chic',
    tagline: 'Short-length ribbed jumpsuit that transitions seamlessly from the gym to the street.',
    description: 'Chic, supportive, and effortlessly functional. The ribbed knit holds everything snug, making it a favorite for studio workouts and post-workout fuel runs.',
    athleteReviewBySimeon: 'Throw an oversized denim jacket over this after the gym and you are ready for the day.',
    keySpecs: ['6-inch biker length inseam', 'Compressive micro-rib bodice', 'Scoop neckline with stay-put binding'],
    materials: '80% Nylon / 20% Spandex ComfortWeave',
    inStock: true
  },
  {
    id: 'sim-w-12',
    name: 'Simeon Velocity Reflective Windbreaker Jacket',
    category: 'womens_activewear',
    categoryLabel: "Women's Activewear",
    brandSubline: 'Simeon Custom Pro',
    priceNaira: 45000,
    originalPriceNaira: 52000,
    gender: "Women's Athletic",
    modelAmbassador: "Lead Female Ambassador (Real Facial Updo)",
    modelPosture: "Night Running Stride & Outdoor Sprint",
    brandLogoPlacement: "Reflective 3M SF Logo on Chest & Upper Spine",
    colorways: [
      { name: 'Silver Glow / White', hex: '#e2e8f0', bgClass: 'bg-slate-200' },
      { name: 'Stealth Black', hex: '#030712', bgClass: 'bg-gray-950' },
      { name: 'Electric Orange Accent', hex: '#ea580c', bgClass: 'bg-orange-600' }
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    featuredImage: femalePostureImg,
    badge: 'Reflective 3M',
    tagline: 'Ultralight water-repellent shell with 360-degree reflective visibility for night runners.',
    description: 'Stay safe during evening and dawn road runs. Weighs under 150 grams and packs down into its own chest pocket.',
    athleteReviewBySimeon: 'Essential for running on Nigerian roads before dawn or after dusk. Reflects headlight beams with brilliant intensity.',
    keySpecs: ['3M Scotchlite reflective elements', 'DWR water-repellent finish', 'Packable zipper pouch design'],
    materials: '100% Ripstop Technical Nylon',
    inStock: true
  },
  {
    id: 'sim-w-13',
    name: 'Simeon Sculpt Flare Yoga & Mobility Pants',
    category: 'womens_activewear',
    categoryLabel: "Women's Activewear",
    brandSubline: 'Simeon Custom Pro',
    priceNaira: 35000,
    originalPriceNaira: 42000,
    gender: "Women's Athletic",
    modelAmbassador: "Lead Female Ambassador (Real Facial Updo)",
    modelPosture: "Deep Hamstring Stretch & Pigeon Pose",
    brandLogoPlacement: "Embossed SF Orange Badge on Rear Waistband",
    colorways: [
      { name: 'Midnight Black', hex: '#0f172a', bgClass: 'bg-slate-900' },
      { name: 'Dark Mocha', hex: '#3b2f2f', bgClass: 'bg-stone-800' },
      { name: 'Slate Blue', hex: '#334155', bgClass: 'bg-slate-700' }
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    featuredImage: femaleModelImg,
    badge: 'Cloud Soft',
    tagline: 'V-front crossover waistband with subtle flared ankles for leg-lengthening silhouette.',
    description: 'Buttery soft with gentle compression. The crossover waistband slims the midsection while the flare adds timeless athletic elegance.',
    athleteReviewBySimeon: 'Perfect for recovery days, mobility stretching, and casual travel comfort.',
    keySpecs: ['V-crossover flattering waistband', 'Gentle bootcut flare', 'Double-brushed peachskin feel'],
    materials: '81% Polyester / 19% Spandex CloudSoft',
    inStock: true
  },
  {
    id: 'sim-w-14',
    name: 'Simeon Seamless Muscle-Support Crop Top',
    category: 'womens_activewear',
    categoryLabel: "Women's Activewear",
    brandSubline: 'Simeon Custom Pro',
    priceNaira: 26000,
    originalPriceNaira: 31000,
    gender: "Women's Athletic",
    modelAmbassador: "Lead Female Ambassador (Real Facial Updo)",
    modelPosture: "Kettlebell Swing & Shoulder Press",
    brandLogoPlacement: "SF Orange Chest Badge",
    colorways: [
      { name: 'Crimson Power Red', hex: '#b91c1c', bgClass: 'bg-red-700' },
      { name: 'Black Shadow', hex: '#18181b', bgClass: 'bg-zinc-900' },
      { name: 'Heather Lilac', hex: '#c084fc', bgClass: 'bg-purple-400' }
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    featuredImage: femalePostureImg,
    badge: 'Core Support',
    tagline: 'Engineered rib bands underneath the bust and around the lats for postural alignment.',
    description: 'Keeps shoulders retracted and encourages proper spinal bracing during heavy pulls and overhead presses.',
    athleteReviewBySimeon: 'Great for athletes who want upper torso support without wearing an overbearing long sleeve shirt.',
    keySpecs: ['Postural support underband', 'Raglan short sleeves', 'Sweat-wicking ventilation dots'],
    materials: '84% Polyamide / 16% Elastane',
    inStock: true
  },
  {
    id: 'sim-w-15',
    name: 'Simeon Sweat-Wicking Oversized Cover Tee',
    category: 'womens_activewear',
    categoryLabel: "Women's Activewear",
    brandSubline: 'Simeon Custom Pro',
    priceNaira: 25000,
    originalPriceNaira: 30000,
    gender: "Women's Athletic",
    modelAmbassador: "Lead Female Ambassador (Real Facial Updo)",
    modelPosture: "Casual Gym Stance with Gym Shaker",
    brandLogoPlacement: "Bold SF Geometric Graphic on Back & Small Chest Logo",
    colorways: [
      { name: 'Off-White Sand', hex: '#f5f5f4', bgClass: 'bg-stone-100' },
      { name: 'Washed Black', hex: '#262626', bgClass: 'bg-neutral-800' },
      { name: 'Simeon Blaze Orange', hex: '#ea580c', bgClass: 'bg-orange-600' }
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    featuredImage: femaleModelImg,
    badge: 'Pump Cover',
    tagline: 'Heavyweight organic cotton drape cut with dropped shoulders for effortless gym aesthetic.',
    description: 'The ultimate pump cover for women athletes. Wear it over your sports bra during warmups, then take it off when muscles are fully pumped and warm.',
    athleteReviewBySimeon: 'The drape is top tier. Doesn’t stick to sweaty skin and looks incredible on social photos.',
    keySpecs: ['260GSM organic heavyweight cotton', 'Dropped shoulder boxy cut', 'High-density screenprint ink'],
    materials: '100% Combed Compact Cotton',
    inStock: true
  },

  // ==========================================
  // SECTION 2: MEN'S PERFORMANCE & IRON CLUB (15 Designs)
  // ==========================================
  {
    id: 'sim-m-01',
    name: 'Simeon "Iron Paradise" Heavyweight Drop-Arm Stringer',
    category: 'mens_activewear',
    categoryLabel: "Men's Performance",
    brandSubline: 'Simeon Custom Pro',
    priceNaira: 32000,
    originalPriceNaira: 38000,
    gender: "Men's Athletic",
    modelAmbassador: "Coach Simeon Lead Male Ambassador (Real Facial Beard)",
    modelPosture: "Lat Spread & Seated Gym Bench Posture",
    brandLogoPlacement: "Electric Orange SF Monogram on Chest & High-Density Back Spine Print",
    colorways: [
      { name: 'Iron Stealth Black', hex: '#0a0a0a', bgClass: 'bg-neutral-950' },
      { name: 'Simeon Fiery Orange', hex: '#ea580c', bgClass: 'bg-orange-600' },
      { name: 'Deep Military Olive', hex: '#3f6212', bgClass: 'bg-lime-800' },
      { name: 'Pure Chalk White', hex: '#ffffff', bgClass: 'bg-white' }
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    featuredImage: maleModelImg,
    badge: 'Coach Simeon Signature',
    tagline: 'Cut with deep dropped armholes for maximum lat width flare and zero shoulder friction.',
    description: 'Coach Simeon’s personal favorite tank. Crafted from a customized cotton-poly elastane blend that handles heavy sweat without sagging or losing its tapered athletic drape.',
    athleteReviewBySimeon: 'This is the exact stringer from my photoshoot on the gym bench. The low armholes let your lats flare wide on pulldowns and dumbbell rows without the fabric pinching your skin.',
    keySpecs: ['Deep dropped armholes for lat flare', 'Raw-edge hem aesthetic', 'Anti-stretch neckline binding', 'Four-way charged stretch blend'],
    materials: '65% Ringspun Cotton / 30% Polyester / 5% Spandex',
    inStock: true
  },
  {
    id: 'sim-m-02',
    name: 'Simeon Iron Club Muscle-Fit Long Sleeve Compression Top',
    category: 'mens_activewear',
    categoryLabel: "Men's Performance",
    brandSubline: 'Simeon Custom Pro',
    priceNaira: 38000,
    originalPriceNaira: 45000,
    gender: "Men's Athletic",
    modelAmbassador: "Coach Simeon Lead Male Ambassador (Real Facial Beard)",
    modelPosture: "Heavy Barbell Deadlift & Grip Stance",
    brandLogoPlacement: "Bold Orange SF Crest on Upper Chest & Forearm Jacquard",
    colorways: [
      { name: 'Midnight Blackout', hex: '#020617', bgClass: 'bg-slate-950' },
      { name: 'Royal Navy', hex: '#1e3a8a', bgClass: 'bg-blue-900' },
      { name: 'Crimson Blood Red', hex: '#991b1b', bgClass: 'bg-red-800' }
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    featuredImage: malePostureImg,
    badge: 'V-Taper Fit',
    tagline: 'High-compression second skin that locks in core heat and accentuates muscle separation.',
    description: 'Designed to highlight shoulder broadness and narrow waistlines. Delivers graduated compression to forearms and biceps to improve vascular circulation during heavy sets.',
    athleteReviewBySimeon: 'Wear this on heavy pulling days. The forearm compression keeps grip fatigue away and keeps chalk and sweat off your clothes.',
    keySpecs: ['Targeted forearm & bicep compression', 'Underarm breathable mesh vents', 'Flatlock anti-chafing seams', 'UPF 50+ UV barrier'],
    materials: '85% Polyester / 15% Elastane PowerArmor',
    inStock: true
  },
  {
    id: 'sim-m-03',
    name: 'Simeon Pro 2-in-1 Compression Liner Training Shorts',
    category: 'mens_activewear',
    categoryLabel: "Men's Performance",
    brandSubline: 'Simeon Custom Pro',
    priceNaira: 34000,
    originalPriceNaira: 40000,
    gender: "Men's Athletic",
    modelAmbassador: "Coach Simeon Lead Male Ambassador (Real Facial Beard)",
    modelPosture: "Deep Barbell Squat Stance & Walking Lunges",
    brandLogoPlacement: "Orange SF Logo on Left Shell Leg & Liner Thigh Print",
    colorways: [
      { name: 'Pitch Black with Orange Liner', hex: '#ea580c', bgClass: 'bg-orange-600' },
      { name: 'Stealth Grey with Black Liner', hex: '#334155', bgClass: 'bg-slate-700' },
      { name: 'Camo Khaki with Black Liner', hex: '#71717a', bgClass: 'bg-zinc-500' }
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    featuredImage: maleModelImg,
    badge: 'Top Rated',
    tagline: '5-inch outer shell paired with an inner anti-chafing compressive phone-pocket liner.',
    description: 'Eliminates inner thigh chafing on squats and long sprints. The built-in compression tights include a snug bounce-free phone holster and a rear towel loop.',
    athleteReviewBySimeon: 'The inner liner prevents skin chafing during humid workouts. You can sprint, jump, and squat with 100% confidence.',
    keySpecs: ['Built-in phone holster liner', 'Rear shirt/towel loop band', 'Laser-cut ventilation holes', 'Quick-dry outer shell'],
    materials: 'Outer: 90% Poly / 10% Spandex; Liner: 88% Poly / 12% Elastane',
    inStock: true
  },
  {
    id: 'sim-m-04',
    name: 'Simeon Seamless Contoured Ergonomic Rashguard',
    category: 'mens_activewear',
    categoryLabel: "Men's Performance",
    brandSubline: 'Simeon Custom Pro',
    priceNaira: 33000,
    originalPriceNaira: 39000,
    gender: "Men's Athletic",
    modelAmbassador: "Coach Simeon Lead Male Ambassador (Real Facial Beard)",
    modelPosture: "Dumbbell Incline Bench Press",
    brandLogoPlacement: "SF Monogram Centered over Sternum",
    colorways: [
      { name: 'Onyx Black', hex: '#0a0a0a', bgClass: 'bg-neutral-950' },
      { name: 'Simeon Fiery Orange', hex: '#ea580c', bgClass: 'bg-orange-600' },
      { name: 'Lagos Ocean Blue', hex: '#0369a1', bgClass: 'bg-sky-700' }
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    featuredImage: malePostureImg,
    badge: 'Armor Tech',
    tagline: 'Short-sleeve baselayer designed for grappling, combat fitness, and gym lifting.',
    description: 'Seamless ergonomic panels hug every abdominal muscle and pec without riding up when benching or doing overhead work.',
    athleteReviewBySimeon: 'The silicone hem gripper keeps the shirt firmly tucked into your shorts during intense movement.',
    keySpecs: ['Silicone anti-ride hem grip', 'Odor-resistant silver ion yarn', 'Reinforced neck collar'],
    materials: '82% Nylon / 18% Spandex ShieldWeave',
    inStock: true
  },
  {
    id: 'sim-m-05',
    name: 'Simeon Oversized 320GSM Heavyweight Pump Cover Tee',
    category: 'mens_activewear',
    categoryLabel: "Men's Performance",
    brandSubline: 'Simeon Custom Pro',
    priceNaira: 28000,
    originalPriceNaira: 34000,
    gender: "Men's Athletic",
    modelAmbassador: "Coach Simeon Lead Male Ambassador (Real Facial Beard)",
    modelPosture: "Warmup Stride with Dumbbells",
    brandLogoPlacement: "Distressed SF Shield Emblem on Chest & Full Back Script",
    colorways: [
      { name: 'Vintage Washed Black', hex: '#1c1917', bgClass: 'bg-stone-900' },
      { name: 'Concrete Grey', hex: '#475569', bgClass: 'bg-slate-600' },
      { name: 'Pure Chalk White', hex: '#f8fafc', bgClass: 'bg-slate-100' }
    ],
    sizes: ['M', 'L', 'XL', 'XXL', '3XL'],
    featuredImage: maleModelImg,
    badge: 'Viral Gym Staple',
    tagline: 'Massive 320GSM pure cotton with dropped shoulder seams and thick crewneck collar.',
    description: 'The definitive pump cover tee. The heavy fabric holds its structure, hides your pump until you’re ready to reveal it, and feels indestructible in the wash.',
    athleteReviewBySimeon: 'The thick ribbed collar doesn’t sag or stretch out even after months of hard workouts and washing.',
    keySpecs: ['320GSM combed heavyweight cotton', '1.25-inch thick rib collar', 'Preshrunk fabric wash', 'Dropped shoulder athletic drape'],
    materials: '100% Ring-spun Heavy Organic Cotton',
    inStock: true
  },
  {
    id: 'sim-m-06',
    name: 'Simeon Tapered Performance Tech Fleece Joggers',
    category: 'mens_activewear',
    categoryLabel: "Men's Performance",
    brandSubline: 'Simeon Custom Pro',
    priceNaira: 42000,
    originalPriceNaira: 49000,
    gender: "Men's Athletic",
    modelAmbassador: "Coach Simeon Lead Male Ambassador (Real Facial Beard)",
    modelPosture: "Box Jump & Sprint Stance",
    brandLogoPlacement: "SF Orange Heat-Pressed Emblem on Left Thigh",
    colorways: [
      { name: 'Carbon Black', hex: '#0f172a', bgClass: 'bg-slate-900' },
      { name: 'Dark Heather Grey', hex: '#334155', bgClass: 'bg-slate-700' },
      { name: 'Desert Olive', hex: '#3f6212', bgClass: 'bg-lime-800' }
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    featuredImage: malePostureImg,
    badge: 'Warmup & Travel',
    tagline: 'Double-knit fleece tailored with articulated knee darts and taped zipper security pockets.',
    description: 'Slim through the calves with generous room through the quads and glutes for lifters with real leg mass. Features waterproof bonded zippers for your keys and phone.',
    athleteReviewBySimeon: 'Most joggers are cut too skinny for lifters with big quads. These were designed with thigh taper that fits muscular legs perfectly.',
    keySpecs: ['Articulated knee construction', 'Taped zipper security pockets', 'Cuffed ribbed ankle bands', 'Custom metal-tipped drawstring'],
    materials: '66% Cotton / 34% Polyester Double-Knit Tech Fleece',
    inStock: true
  },
  {
    id: 'sim-m-07',
    name: 'Simeon Core Compression Pro Spats / Training Tights',
    category: 'mens_activewear',
    categoryLabel: "Men's Performance",
    brandSubline: 'Simeon Custom Pro',
    priceNaira: 29000,
    originalPriceNaira: 35000,
    gender: "Men's Athletic",
    modelAmbassador: "Coach Simeon Lead Male Ambassador (Real Facial Beard)",
    modelPosture: "Leg Extension & Quad Flex",
    brandLogoPlacement: "SF Orange Monogram on Right Shin & Jacquard Waistband",
    colorways: [
      { name: 'Black Shadow', hex: '#020617', bgClass: 'bg-slate-950' },
      { name: 'Cobalt Blue', hex: '#1d4ed8', bgClass: 'bg-blue-700' },
      { name: 'Gunmetal Grey', hex: '#374151', bgClass: 'bg-gray-700' }
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    featuredImage: maleModelImg,
    badge: 'Joint Support',
    tagline: 'Heavy compression tights designed to warm knee tendons and support hamstring elasticity.',
    description: 'Wear them under training shorts on heavy squat days. Stabilizes knee joints, warms synovial fluid, and minimizes delayed onset muscle soreness (DOMS).',
    athleteReviewBySimeon: 'I wear these under my shorts every single leg workout. Keeps your knees lubricated and warm between heavy squat sets.',
    keySpecs: ['Graduated hamstring compression', 'Dual-layer knee reinforcement', 'Flatlock seams for zero friction'],
    materials: '84% Polyester / 16% Spandex TitanGrip',
    inStock: true
  },
  {
    id: 'sim-m-08',
    name: 'Simeon Raglan Seamless Muscle-Fit Short Sleeve Tee',
    category: 'mens_activewear',
    categoryLabel: "Men's Performance",
    brandSubline: 'Simeon Custom Pro',
    priceNaira: 27000,
    originalPriceNaira: 32000,
    gender: "Men's Athletic",
    modelAmbassador: "Coach Simeon Lead Male Ambassador (Real Facial Beard)",
    modelPosture: "Overhead Barbell Military Press",
    brandLogoPlacement: "SF Orange High-Density Logo on Chest",
    colorways: [
      { name: 'Simeon Signature Orange', hex: '#ea580c', bgClass: 'bg-orange-600' },
      { name: 'Stealth Black', hex: '#111827', bgClass: 'bg-gray-900' },
      { name: 'Military Olive', hex: '#4d7c0f', bgClass: 'bg-lime-700' }
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    featuredImage: malePostureImg,
    badge: 'Upper Body Focus',
    tagline: 'Diagonal raglan sleeve seams that accentuate shoulder caps and prevent seam irritation.',
    description: 'Cut specifically for broad shoulders. The diagonal raglan seams flow across the collarbone, giving your deltoids an impressive 3D boulder appearance.',
    athleteReviewBySimeon: 'The sleeves hug your biceps without choking them, and the torso has a subtle taper that makes your waist look smaller.',
    keySpecs: ['Raglan sleeve freedom of motion', 'Anti-cling sweat transport', 'Curved split athletic hem'],
    materials: '88% Polyester / 12% Elastane AirKnit',
    inStock: true
  },
  {
    id: 'sim-m-09',
    name: 'Simeon Quarter-Zip Heavy Duty Warmup Pullover',
    category: 'mens_activewear',
    categoryLabel: "Men's Performance",
    brandSubline: 'Simeon Custom Pro',
    priceNaira: 43000,
    originalPriceNaira: 50000,
    gender: "Men's Athletic",
    modelAmbassador: "Coach Simeon Lead Male Ambassador (Real Facial Beard)",
    modelPosture: "Outdoor Hill Sprint & Pre-Workout Warmup",
    brandLogoPlacement: "Embroidered SF Orange Chest Shield",
    colorways: [
      { name: 'Charcoal Black', hex: '#1e293b', bgClass: 'bg-slate-800' },
      { name: 'Midnight Navy', hex: '#0f172a', bgClass: 'bg-slate-900' },
      { name: 'Stone Khaki', hex: '#57534e', bgClass: 'bg-stone-600' }
    ],
    sizes: ['M', 'L', 'XL', 'XXL'],
    featuredImage: maleModelImg,
    badge: 'Athlete Outerwear',
    tagline: 'Mid-weight technical thermal pullover with chin guard and thumbhole sleeves.',
    description: 'Keep your chest and neck protected when traveling to early morning workouts. Features high-grade reverse-coil zipper and moisture-wicking fleece backing.',
    athleteReviewBySimeon: 'Looks razor sharp for coaching sessions and keeps you warm in air-conditioned training facilities.',
    keySpecs: ['Reverse-coil zipper with chin guard', 'Thumbholes for locked-in sleeves', 'Brushed interior grid for warmth'],
    materials: '90% Polyester / 10% Spandex Thermal Grid',
    inStock: true
  },
  {
    id: 'sim-m-10',
    name: 'Simeon Sleeveless Hooded Iron Lifter Vest',
    category: 'mens_activewear',
    categoryLabel: "Men's Performance",
    brandSubline: 'Simeon Custom Pro',
    priceNaira: 36000,
    originalPriceNaira: 42000,
    gender: "Men's Athletic",
    modelAmbassador: "Coach Simeon Lead Male Ambassador (Real Facial Beard)",
    modelPosture: "Heavy Dumbbell Shrugs & Trap Flex",
    brandLogoPlacement: "Bold SF Orange Monogram on Left Chest & Hood Embroidery",
    colorways: [
      { name: 'Jet Black', hex: '#000000', bgClass: 'bg-black' },
      { name: 'Crimson Red', hex: '#b91c1c', bgClass: 'bg-red-700' },
      { name: 'Steel Grey', hex: '#64748b', bgClass: 'bg-slate-500' }
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    featuredImage: malePostureImg,
    badge: 'Hooded Lifter',
    tagline: 'Deep cut sleeveless hoodie designed to keep your head in the zone while lifting heavy.',
    description: 'Pull the hood up, put your headphones or smart eyewear on, and block out the entire gym. Roomy armholes allow unrestricted overhead mobility.',
    athleteReviewBySimeon: 'The hood blocks outside distractions when you are psyching yourself up for a personal record attempt.',
    keySpecs: ['Roomy athletic hood', 'Kangaroo pocket with inner phone zipper', 'Wide dropped armhole cut'],
    materials: '80% French Terry Cotton / 20% Polyester',
    inStock: true
  },
  {
    id: 'sim-m-11',
    name: 'Simeon Hybrid Gym & Sprint Boardshorts',
    category: 'mens_activewear',
    categoryLabel: "Men's Performance",
    brandSubline: 'Simeon Custom Pro',
    priceNaira: 31000,
    originalPriceNaira: 37000,
    gender: "Men's Athletic",
    modelAmbassador: "Coach Simeon Lead Male Ambassador (Real Facial Beard)",
    modelPosture: "Sprint Stride & Agility Jump",
    brandLogoPlacement: "SF Orange Logo on Left Thigh",
    colorways: [
      { name: 'Obsidian Black', hex: '#030712', bgClass: 'bg-gray-950' },
      { name: 'Ocean Navy', hex: '#1e40af', bgClass: 'bg-blue-800' },
      { name: 'Sunset Orange Accent', hex: '#ea580c', bgClass: 'bg-orange-600' }
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    featuredImage: maleModelImg,
    badge: 'Quick Dry',
    tagline: 'Ultra-light water-repellent shorts that double for intense gym training and swimming.',
    description: 'Dries in under 10 minutes. Fitted with a secure silicone drawcord and side splits that allow 180-degree hip expansion for martial arts or sprints.',
    athleteReviewBySimeon: 'From heavy squats to an ice bath or swimming recovery, these shorts do it all effortlessly.',
    keySpecs: ['DWR hydrophobic coating', 'Deep side mobility splits', 'Triple-reinforced crotch seam'],
    materials: '92% Hydro-Nylon / 8% Spandex',
    inStock: true
  },
  {
    id: 'sim-m-12',
    name: 'Simeon Reinforced Knee Heavy Squat Sweatpants',
    category: 'mens_activewear',
    categoryLabel: "Men's Performance",
    brandSubline: 'Simeon Custom Pro',
    priceNaira: 44000,
    originalPriceNaira: 51000,
    gender: "Men's Athletic",
    modelAmbassador: "Coach Simeon Lead Male Ambassador (Real Facial Beard)",
    modelPosture: "Deep 200kg Barbell Squat Stance",
    brandLogoPlacement: "SF Orange Monogram on Hip & Knee Reinforcement",
    colorways: [
      { name: 'Onyx Black', hex: '#0a0a0a', bgClass: 'bg-neutral-950' },
      { name: 'Ash Melange', hex: '#94a3b8', bgClass: 'bg-slate-400' }
    ],
    sizes: ['M', 'L', 'XL', 'XXL'],
    featuredImage: malePostureImg,
    badge: 'Heavy Duty',
    tagline: 'Double-thick knee panels designed to resist barbell knurling friction on heavy deadlifts and squats.',
    description: 'Standard sweatpants get shredded when you drag heavy deadlift bars up your shins. These pants feature heavy-duty nylon knee overlays that shield your shins and keep the bar gliding smooth.',
    athleteReviewBySimeon: 'If you deadlift heavy, you know the barbell knurling cuts through standard sweatpants. These protect your shins completely.',
    keySpecs: ['Abrasion-resistant shin & knee panels', 'Heavy 400GSM cotton fleece', 'Zippered ankle gussets'],
    materials: 'Main: 100% Cotton Fleece; Panels: 100% Ballistic Cordura Nylon',
    inStock: true
  },
  {
    id: 'sim-m-13',
    name: 'Simeon Pro Athlete Breathable Speed Singlet',
    category: 'mens_activewear',
    categoryLabel: "Men's Performance",
    brandSubline: 'Simeon Custom Pro',
    priceNaira: 24000,
    originalPriceNaira: 29000,
    gender: "Men's Athletic",
    modelAmbassador: "Coach Simeon Lead Male Ambassador (Real Facial Beard)",
    modelPosture: "100m Track Sprint Stride",
    brandLogoPlacement: "Reflective SF Chest Insignia",
    colorways: [
      { name: 'Simeon Neon Orange', hex: '#f97316', bgClass: 'bg-orange-500' },
      { name: 'Stealth Black', hex: '#111827', bgClass: 'bg-gray-900' },
      { name: 'Pure White', hex: '#ffffff', bgClass: 'bg-white' }
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    featuredImage: maleModelImg,
    badge: 'Speed Racing',
    tagline: 'Featherweight running singlet engineered for zero nipple chafing during marathon training.',
    description: 'Weighs just 85 grams. Crafted from micro-honeycomb mesh that floats on the skin, preventing any friction during long-distance road endurance runs.',
    athleteReviewBySimeon: 'The lightest running top you will ever put on. Sweat evaporates immediately.',
    keySpecs: ['Bonded seamless edges', 'Sub-90g featherlight construction', 'Honeycomb micro-mesh weave'],
    materials: '100% Micro-Honeycomb Recycled Polyester',
    inStock: true
  },
  {
    id: 'sim-m-14',
    name: 'Simeon Heavy French Terry Boxy Gym Hoodie',
    category: 'mens_activewear',
    categoryLabel: "Men's Performance",
    brandSubline: 'Simeon Custom Pro',
    priceNaira: 48000,
    originalPriceNaira: 56000,
    gender: "Men's Athletic",
    modelAmbassador: "Coach Simeon Lead Male Ambassador (Real Facial Beard)",
    modelPosture: "Pre-Workout Warmup with Shaker Bottle",
    brandLogoPlacement: "High-Density Embroidered SF Orange Monogram on Chest",
    colorways: [
      { name: 'Pitch Black', hex: '#020617', bgClass: 'bg-slate-950' },
      { name: 'Washed Olive', hex: '#365314', bgClass: 'bg-lime-900' },
      { name: 'Oatmeal Heather', hex: '#e7e5e4', bgClass: 'bg-stone-200' }
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL', '3XL'],
    featuredImage: maleModelImg,
    badge: 'Heavyweight Champion',
    tagline: '500GSM unbrushed French Terry cotton. The heavyweight lifter silhouette.',
    description: 'Heavier, sturdier, and built for a lifetime. Thick double-layered hood stands upright on the neck without drawstrings for a clean modern profile.',
    athleteReviewBySimeon: 'The 500GSM weight provides unmatched warmth during cool mornings and makes any physique look wide and powerful.',
    keySpecs: ['500GSM 100% French Terry cotton', 'Oversized crossover double hood', 'Zero drawstring clean aesthetic'],
    materials: '100% Sustainable French Terry Cotton',
    inStock: true
  },
  {
    id: 'sim-m-15',
    name: 'Simeon Thermal Base-Layer Winter Long Sleeve',
    category: 'mens_activewear',
    categoryLabel: "Men's Performance",
    brandSubline: 'Simeon Custom Pro',
    priceNaira: 35000,
    originalPriceNaira: 41000,
    gender: "Men's Athletic",
    modelAmbassador: "Coach Simeon Lead Male Ambassador (Real Facial Beard)",
    modelPosture: "Dumbbell Lateral Raise & Deltoid Flex",
    brandLogoPlacement: "Orange SF Crest on Mock Neck & Wrist Cuff",
    colorways: [
      { name: 'Obsidian Black', hex: '#000000', bgClass: 'bg-black' },
      { name: 'Graphite Grey', hex: '#374151', bgClass: 'bg-gray-700' }
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    featuredImage: malePostureImg,
    badge: 'Thermal Lock',
    tagline: 'Micro-fleece brushed interior that retains body temperature during air-conditioned workouts.',
    description: 'Delivers warmth without bulk. Sleek enough to wear beneath a t-shirt or as an athletic standalone statement piece.',
    athleteReviewBySimeon: 'Perfect for international travel to cold climates or training in aggressively air-conditioned gyms.',
    keySpecs: ['Micro-brushed thermal inner pile', 'Mock-neck draft barrier', 'Ergonomic 4-way stretch'],
    materials: '86% Polyester / 14% Spandex ThermalLock',
    inStock: true
  },

  // ==========================================
  // SECTION 3: ELITE FOOTWEAR & SNEAKERS (Nike, Adidas, Trainers, AF1, Jordan) (18 Designs)
  // ==========================================
  {
    id: 'sim-shoe-01',
    name: "Nike Air Force 1 '07 Simeon Custom Pro Edition",
    category: 'footwear_sneakers',
    categoryLabel: 'Footwear & Shoes',
    brandSubline: 'Nike x Simeon',
    priceNaira: 145000,
    originalPriceNaira: 165000,
    gender: "Unisex Athlete",
    modelAmbassador: "Both Ambassadors",
    modelPosture: "Gym Bench Footwear Stance & Victory Pose",
    brandLogoPlacement: "Metallic Orange SF Lace Dubrae & Embossed SF Heel Counter",
    colorways: [
      { name: 'Triple Chalk White', hex: '#ffffff', bgClass: 'bg-white border border-slate-300' },
      { name: 'Triple Stealth Black', hex: '#000000', bgClass: 'bg-black' },
      { name: 'White with Gym Red & SF Orange Accents', hex: '#b91c1c', bgClass: 'bg-red-700' },
      { name: 'Black with Metallic Gold SF Trim', hex: '#eab308', bgClass: 'bg-amber-500' }
    ],
    sizes: ['UK 6 (US 7)', 'UK 7 (US 8)', 'UK 8 (US 9)', 'UK 8.5 (US 9.5)', 'UK 9 (US 10)', 'UK 10 (US 11)', 'UK 11 (US 12)'],
    featuredImage: shoesImg,
    badge: 'Iconic Streetwear',
    tagline: 'The timeless Air Force 1 silhouette customized with Coach Simeon’s signature orange monogram.',
    description: 'Crisp full-grain leather edges with Nike Air encapsulated cushioning under the heel. Customized with bespoke metallic orange SF lace dubraes and precision laser-engraved heel stamps.',
    athleteReviewBySimeon: 'The AF1 is the ultimate streetwear and gym sneaker. Looks incredible paired with our heavyweight black socks and dropped-arm stringers.',
    keySpecs: ['Encapsulated Nike Air-Sole unit', 'Stitched leather overlays for durability', 'Perforations on toe box for breathability', 'Custom metallic orange SF dubrae tags'],
    materials: '100% Genuine Full-Grain Leather Upper / Solid Rubber Cupsole',
    inStock: true
  },
  {
    id: 'sim-shoe-02',
    name: 'Air Jordan 1 Retro High OG Simeon "Bred Fire" Edition',
    category: 'footwear_sneakers',
    categoryLabel: 'Footwear & Shoes',
    brandSubline: 'Air Jordan x Simeon',
    priceNaira: 185000,
    originalPriceNaira: 215000,
    gender: "Unisex Athlete",
    modelAmbassador: "Both Ambassadors",
    modelPosture: "High Box Jump & Barbell Squat Stance",
    brandLogoPlacement: "Woven SF Orange Tongue Tab & Custom Insole Graphic",
    colorways: [
      { name: 'Bred (Black / Gym Red / White)', hex: '#dc2626', bgClass: 'bg-red-600' },
      { name: 'Royal Blue & Black', hex: '#1d4ed8', bgClass: 'bg-blue-700' },
      { name: 'Shadow Grey & Black', hex: '#4b5563', bgClass: 'bg-gray-600' }
    ],
    sizes: ['UK 7 (US 8)', 'UK 8 (US 9)', 'UK 8.5 (US 9.5)', 'UK 9 (US 10)', 'UK 10 (US 11)', 'UK 11 (US 12)'],
    featuredImage: shoesImg,
    badge: 'Legendary Jordan',
    tagline: 'High-top basketball heritage reimagined for elite gym performance and street dominance.',
    description: 'Features genuine tumbled leather and high ankle collars for maximum stability during heavy standing barbell presses and squats.',
    athleteReviewBySimeon: 'The flat sole of the Jordan 1 makes it one of the best powerlifting and deadlift shoes in the world, with zero squish under 200kg weights.',
    keySpecs: ['Flat rubber outsole for deadlift ground contact', 'Full-grain tumbled leather panels', 'Air-Sole unit in the heel', 'Custom Simeon orange nylon tongue pull'],
    materials: 'Premium Tumbled Leather / Rubber Outsole',
    inStock: true
  },
  {
    id: 'sim-shoe-03',
    name: 'Air Jordan 4 Retro Simeon "Gym Cement" Edition',
    category: 'footwear_sneakers',
    categoryLabel: 'Footwear & Shoes',
    brandSubline: 'Air Jordan x Simeon',
    priceNaira: 195000,
    originalPriceNaira: 230000,
    gender: "Unisex Athlete",
    modelAmbassador: "Coach Simeon Lead Male Ambassador (Real Facial Beard)",
    modelPosture: "Gym Bench Rest with Duffle Bag",
    brandLogoPlacement: "Orange SF Monogram on Molded Heel Tab & Eyelet Wings",
    colorways: [
      { name: 'White Cement with SF Orange Hits', hex: '#e2e8f0', bgClass: 'bg-slate-200' },
      { name: 'Black Cat Matte Edition', hex: '#0f172a', bgClass: 'bg-slate-900' },
      { name: 'Military Blue & Grey', hex: '#2563eb', bgClass: 'bg-blue-600' }
    ],
    sizes: ['UK 7 (US 8)', 'UK 8 (US 9)', 'UK 8.5 (US 9.5)', 'UK 9 (US 10)', 'UK 10 (US 11)', 'UK 11 (US 12)'],
    featuredImage: shoesImg,
    badge: 'Hype Collector',
    tagline: 'Visible Air cushioning with supportive mesh side netting and molded TPU lace wings.',
    description: 'One of the most revered sneaker silhouettes of all time. Enhanced with bespoke Simeon Fitness branding for the modern athletic connoisseur.',
    athleteReviewBySimeon: 'Unbeatable street presence and rock-solid lateral stability inside the gym.',
    keySpecs: ['Dual Air-Sole units (heel & forefoot)', 'Molded TPU support wings', 'Side quarter panel netting for airflow'],
    materials: 'Full Grain Leather / Molded TPU / PU Midsole',
    inStock: true
  },
  {
    id: 'sim-shoe-04',
    name: 'Nike Metcon 9 Pro Cross-Trainer (Simeon Volt Edition)',
    category: 'footwear_sneakers',
    categoryLabel: 'Footwear & Shoes',
    brandSubline: 'Nike x Simeon',
    priceNaira: 135000,
    originalPriceNaira: 155000,
    gender: "Unisex Athlete",
    modelAmbassador: "Both Ambassadors",
    modelPosture: "CrossFit Rope Climb & Dumbbell Snatch",
    brandLogoPlacement: "Laser-Etched SF Orange Logo on Hyperlift Heel Plate",
    colorways: [
      { name: 'Volt Orange & Stealth Black', hex: '#ea580c', bgClass: 'bg-orange-600' },
      { name: 'Triple Carbon Black', hex: '#18181b', bgClass: 'bg-zinc-900' },
      { name: 'Chalk White & Metallic Gold', hex: '#eab308', bgClass: 'bg-amber-500' }
    ],
    sizes: ['UK 6 (US 7)', 'UK 7 (US 8)', 'UK 8 (US 9)', 'UK 9 (US 10)', 'UK 10 (US 11)', 'UK 11 (US 12)'],
    featuredImage: shoesImg,
    badge: 'Number 1 Gym Trainer',
    tagline: 'Enlarged Hyperlift plate in the heel for unshakeable stability on heavy squats and Olympic lifts.',
    description: 'The gold standard in cross-training footwear. Features a dual-density foam core for comfortable cardio sprints combined with an impenetrable heel base.',
    athleteReviewBySimeon: 'If you want one single shoe to handle 150kg squats, rope climbs, burpees, and sled pushes, the Metcon 9 is unmatched.',
    keySpecs: ['Enlarged Hyperlift heel plate', 'Extended rubber rope wrap sidewalls', 'Lace lock tab prevents untying', 'Reinforced haptic toe wrap'],
    materials: 'Breathable Engineered Mesh Upper / Dual-Density Foam / Sticky Rubber',
    inStock: true
  },
  {
    id: 'sim-shoe-05',
    name: 'Adidas Ultraboost Light Simeon Performance Runners',
    category: 'footwear_sneakers',
    categoryLabel: 'Footwear & Shoes',
    brandSubline: 'Adidas x Simeon',
    priceNaira: 140000,
    originalPriceNaira: 165000,
    gender: "Unisex Athlete",
    modelAmbassador: "Lead Female Ambassador (Real Facial Updo)",
    modelPosture: "High-Speed Treadmill Sprint & Jump Rope",
    brandLogoPlacement: "Orange SF Monogram on Primeknit Tongue & Continental Rubber Midsole",
    colorways: [
      { name: 'Core Black & Solar Orange', hex: '#ea580c', bgClass: 'bg-orange-600' },
      { name: 'Cloud White & Silver Metallic', hex: '#f8fafc', bgClass: 'bg-slate-100' },
      { name: 'Lucid Cyan & Night Indigo', hex: '#0284c7', bgClass: 'bg-sky-600' }
    ],
    sizes: ['UK 5 (US 6)', 'UK 6 (US 7)', 'UK 7 (US 8)', 'UK 8 (US 9)', 'UK 9 (US 10)', 'UK 10 (US 11)'],
    featuredImage: shoesImg,
    badge: '30% Lighter Boost',
    tagline: 'Lightest Boost midsole foam ever engineered with Continental Rubber grip.',
    description: '30% lighter than standard Boost. Provides explosive energy return with every stride, absorbing joint impact and protecting knees on asphalt and treadmill runs.',
    athleteReviewBySimeon: 'Feels like running on resilient trampoline clouds. If your knees ache after long road runs, switch to these immediately.',
    keySpecs: ['Light Boost capsule cushioning', 'Linear Energy Point (LEP) system', 'Continental Better Rubber outsole', 'Primeknit+ adaptive textile upper'],
    materials: 'Primeknit+ Upper (50% Parley Ocean Plastic) / Light Boost Midsole',
    inStock: true
  },
  {
    id: 'sim-shoe-06',
    name: 'Adidas Adizero Boston 12 Speed Marathon Runners',
    category: 'footwear_sneakers',
    categoryLabel: 'Footwear & Shoes',
    brandSubline: 'Adidas x Simeon',
    priceNaira: 130000,
    originalPriceNaira: 150000,
    gender: "Unisex Athlete",
    modelAmbassador: "Both Ambassadors",
    modelPosture: "Outdoor 5K Sprint Finish",
    brandLogoPlacement: "SF Orange Wing Emblem on Heel Pull",
    colorways: [
      { name: 'Lucid Cyan & Solar Red', hex: '#ef4444', bgClass: 'bg-red-500' },
      { name: 'Black Metallic & White', hex: '#0f172a', bgClass: 'bg-slate-900' }
    ],
    sizes: ['UK 6 (US 7)', 'UK 7 (US 8)', 'UK 8 (US 9)', 'UK 9 (US 10)', 'UK 10 (US 11)'],
    featuredImage: shoesImg,
    badge: 'Marathon Tested',
    tagline: 'EnergyRods 2.0 glass-fiber infused stiffness for race day propulsion.',
    description: 'Engineered for fast tempo training and race days. Lightstrike Pro foam layered with fiberglass EnergyRods propels your stride forward effortlessly.',
    athleteReviewBySimeon: 'The energy propels your foot forward on every step. Shaves seconds off your kilometre pace.',
    keySpecs: ['EnergyRods 2.0 propulsion', 'Lightstrike Pro dual cushioning', 'Continental lightweight race rubber'],
    materials: 'Engineered Light Mesh / Glass-Fiber Rods',
    inStock: true
  },
  {
    id: 'sim-shoe-07',
    name: 'Adidas Dropset 2 Strength Training Shoes',
    category: 'footwear_sneakers',
    categoryLabel: 'Footwear & Shoes',
    brandSubline: 'Adidas x Simeon',
    priceNaira: 118000,
    originalPriceNaira: 138000,
    gender: "Unisex Athlete",
    modelAmbassador: "Coach Simeon Lead Male Ambassador (Real Facial Beard)",
    modelPosture: "Heavy Leg Press & Dumbbell Lunges",
    brandLogoPlacement: "Orange SF Monogram on TPU Sidewall",
    colorways: [
      { name: 'Olive Strata & Core Black', hex: '#4d7c0f', bgClass: 'bg-lime-700' },
      { name: 'Pure Black & Solar Orange', hex: '#ea580c', bgClass: 'bg-orange-600' }
    ],
    sizes: ['UK 7 (US 8)', 'UK 8 (US 9)', 'UK 9 (US 10)', 'UK 10 (US 11)', 'UK 11 (US 12)'],
    featuredImage: shoesImg,
    badge: 'Strength Focus',
    tagline: 'Dual-density midsole with 6mm heel-to-toe drop for grounded barbell stability.',
    description: 'Stiff heel foam prevents compression on heavy squats, while softer forefoot EVA allows natural foot flexion on jumps and box work.',
    athleteReviewBySimeon: 'Locked-down heel feel with zero lateral wobble when repping out heavy squats.',
    keySpecs: ['Airflow airflow window through outsole', 'TPU sidewall stability clip', 'Traxion high-grip rubber'],
    materials: 'Breathable Textile Upper / Dual-Density EVA Midsole',
    inStock: true
  },
  {
    id: 'sim-shoe-08',
    name: 'Air Jordan 11 Retro Low Simeon "Concord Gym" Edition',
    category: 'footwear_sneakers',
    categoryLabel: 'Footwear & Shoes',
    brandSubline: 'Air Jordan x Simeon',
    priceNaira: 210000,
    originalPriceNaira: 245000,
    gender: "Unisex Athlete",
    modelAmbassador: "Both Ambassadors",
    modelPosture: "Victory Flex & Post-Workout Photoshoot",
    brandLogoPlacement: "Embroidered SF Orange Jumpman on Heel Tab",
    colorways: [
      { name: 'Concord (White / Patent Black)', hex: '#0f172a', bgClass: 'bg-slate-900' },
      { name: 'Bred (Black Patent / Red Outsole)', hex: '#b91c1c', bgClass: 'bg-red-700' }
    ],
    sizes: ['UK 7 (US 8)', 'UK 8 (US 9)', 'UK 9 (US 10)', 'UK 10 (US 11)', 'UK 11 (US 12)'],
    featuredImage: shoesImg,
    badge: 'Luxury Sportswear',
    tagline: 'Patent leather luxury paired with full-length carbon fiber shank plate.',
    description: 'The highest expression of basketball luxury. The full-length carbon fiber plate gives supreme arch rigidity for lifters who demand style and strength.',
    athleteReviewBySimeon: 'The shine of the patent leather in gym lighting is unmatched. Absolute royalty.',
    keySpecs: ['Full-length composite carbon fiber shank', 'Glossy patent leather mudguard', 'Translucent icy rubber pods'],
    materials: 'Patent Leather Upper / Carbon Fiber Shank / Translucent Rubber',
    inStock: true
  },
  {
    id: 'sim-shoe-09',
    name: 'Nike Invincible 3 Super-Cushioned Road Trainers',
    category: 'footwear_sneakers',
    categoryLabel: 'Footwear & Shoes',
    brandSubline: 'Nike x Simeon',
    priceNaira: 155000,
    originalPriceNaira: 178000,
    gender: "Unisex Athlete",
    modelAmbassador: "Lead Female Ambassador (Real Facial Updo)",
    modelPosture: "Aerobic Jogging & Recovery Stride",
    brandLogoPlacement: "SF Orange Insole & Heel Clip Stamp",
    colorways: [
      { name: 'Pure Platinum & Electric Lime', hex: '#84cc16', bgClass: 'bg-lime-500' },
      { name: 'Stealth Black & Cool Grey', hex: '#1e293b', bgClass: 'bg-slate-800' }
    ],
    sizes: ['UK 5 (US 6)', 'UK 6 (US 7)', 'UK 7 (US 8)', 'UK 8 (US 9)', 'UK 9 (US 10)'],
    featuredImage: shoesImg,
    badge: 'Maximum Cushioning',
    tagline: 'Max-stack Nike ZoomX foam providing the highest bounce and impact dampening in running.',
    description: 'Designed specifically to keep athletes injury-free by mitigating the pounding forces of road running on knees, shins, and lower back.',
    athleteReviewBySimeon: 'The thickest stack of ZoomX foam Nike makes. Takes all impact shock off your lower back.',
    keySpecs: ['Maximum stack ZoomX foam', 'Wider base for enhanced stability', 'Evolved Flyknit upper zones'],
    materials: 'Engineered Flyknit / ZoomX Pebax Foam',
    inStock: true
  },
  {
    id: 'sim-shoe-10',
    name: 'Simeon Elite Olympic Squat & Power Lifter 1.0',
    category: 'footwear_sneakers',
    categoryLabel: 'Footwear & Shoes',
    brandSubline: 'Simeon Custom Pro',
    priceNaira: 125000,
    originalPriceNaira: 145000,
    gender: "Unisex Athlete",
    modelAmbassador: "Coach Simeon Lead Male Ambassador (Real Facial Beard)",
    modelPosture: "Deep Olympic Clean & Snatch Squat",
    brandLogoPlacement: "Molded 3D SF Orange Monogram on Heavy Dual Metatarsal Straps",
    colorways: [
      { name: 'Matte Carbon & Simeon Orange', hex: '#ea580c', bgClass: 'bg-orange-600' },
      { name: 'Olympic Chalk White & Gold', hex: '#eab308', bgClass: 'bg-amber-500' }
    ],
    sizes: ['UK 7 (US 8)', 'UK 8 (US 9)', 'UK 9 (US 10)', 'UK 10 (US 11)', 'UK 11 (US 12)'],
    featuredImage: shoesImg,
    badge: 'Olympic Lifting Spec',
    tagline: '21mm elevated non-compressible TPU heel wedge for deep upright squat mechanics.',
    description: 'Engineered exclusively for heavy squats and Olympic lifts. The elevated solid TPU heel allows lifters with tight ankle mobility to achieve deep, upright squats with pristine spinal alignment.',
    athleteReviewBySimeon: 'The elevated solid heel completely fixes poor ankle dorsiflexion. Your torso stays upright and your chest stays high on 200kg squats.',
    keySpecs: ['21mm solid non-compressible TPU heel wedge', 'Dual metatarsal lock-down straps', 'Honeycomb grip rubber sole'],
    materials: 'Reinforced Synthetic Leather / Hard TPU Wedge / Anti-Slip Rubber',
    inStock: true
  },
  {
    id: 'sim-shoe-11',
    name: 'Nike Air Force 1 Low "Blackout Stealth" Simeon Edition',
    category: 'footwear_sneakers',
    categoryLabel: 'Footwear & Shoes',
    brandSubline: 'Nike x Simeon',
    priceNaira: 145000,
    originalPriceNaira: 165000,
    gender: "Unisex Athlete",
    modelAmbassador: "Both Ambassadors",
    modelPosture: "Casual Gym Arrival with Sports Bag",
    brandLogoPlacement: "High-Gloss Stealth SF Orange Tongue & Lace Dubrae",
    colorways: [
      { name: 'Triple Matte Black', hex: '#0a0a0a', bgClass: 'bg-neutral-950' },
      { name: 'Black with Orange Contrast Stitch', hex: '#ea580c', bgClass: 'bg-orange-600' }
    ],
    sizes: ['UK 6 (US 7)', 'UK 7 (US 8)', 'UK 8 (US 9)', 'UK 9 (US 10)', 'UK 10 (US 11)', 'UK 11 (US 12)'],
    featuredImage: shoesImg,
    badge: 'Stealth Edition',
    tagline: 'The iconic black-on-black Air Force 1 with subtle Coach Simeon orange branding.',
    description: 'Impenetrable dark aesthetic that never shows gym chalk, mud, or wear. Pairs effortlessly with black joggers and hoodies.',
    athleteReviewBySimeon: 'The classic triple black AF1 is timeless. Bulletproof durability that lasts years.',
    keySpecs: ['Nike Air unit in midsole', 'Non-scuffing black leather', 'Perforated vamp for airflow'],
    materials: 'Full Leather Upper / Rubber Cupsole',
    inStock: true
  },
  {
    id: 'sim-shoe-12',
    name: 'Nike Pegasus 40 Daily Road Runner (Simeon Squad Edition)',
    category: 'footwear_sneakers',
    categoryLabel: 'Footwear & Shoes',
    brandSubline: 'Nike x Simeon',
    priceNaira: 120000,
    originalPriceNaira: 140000,
    gender: "Unisex Athlete",
    modelAmbassador: "Lead Female Ambassador (Real Facial Updo)",
    modelPosture: "Morning Jog Stride in Sunshine",
    brandLogoPlacement: "SF Orange Emblem on Lateral Quarter Panel",
    colorways: [
      { name: 'Thunder Blue & Bright Crimson', hex: '#ef4444', bgClass: 'bg-red-500' },
      { name: 'Triple Chalk White', hex: '#f8fafc', bgClass: 'bg-slate-100' }
    ],
    sizes: ['UK 5 (US 6)', 'UK 6 (US 7)', 'UK 7 (US 8)', 'UK 8 (US 9)', 'UK 9 (US 10)'],
    featuredImage: shoesImg,
    badge: 'Workhorse Runner',
    tagline: 'Dual Zoom Air units (forefoot and heel) paired with responsive Nike React foam.',
    description: 'The world’s most trusted daily trainer for over four decades. Delivers smooth heel-to-toe transitions whether running 2km or 20km.',
    athleteReviewBySimeon: 'The workhorse of distance running. Highly reliable bounce that lasts over 800 kilometers.',
    keySpecs: ['Dual Zoom Air units', 'Nike React foam midsole', 'Redesigned midfoot strap for locked-in feel'],
    materials: 'Engineered Single-Layer Mesh / React Foam',
    inStock: true
  },
  {
    id: 'sim-shoe-13',
    name: 'Adidas 4DFWD 3 3D-Lattice High-Tech Runners',
    category: 'footwear_sneakers',
    categoryLabel: 'Footwear & Shoes',
    brandSubline: 'Adidas x Simeon',
    priceNaira: 165000,
    originalPriceNaira: 190000,
    gender: "Unisex Athlete",
    modelAmbassador: "Coach Simeon Lead Male Ambassador (Real Facial Beard)",
    modelPosture: "Forward Sprint Acceleration",
    brandLogoPlacement: "SF Orange Heel Counter Plate",
    colorways: [
      { name: 'Core Black & Carbon Red', hex: '#dc2626', bgClass: 'bg-red-600' },
      { name: 'Cloud White & Solar Green', hex: '#22c55e', bgClass: 'bg-green-500' }
    ],
    sizes: ['UK 7 (US 8)', 'UK 8 (US 9)', 'UK 9 (US 10)', 'UK 10 (US 11)'],
    featuredImage: shoesImg,
    badge: '3D Printed Tech',
    tagline: '3D-printed bowtie lattice midsole compresses forward upon impact to redirect vertical force into horizontal momentum.',
    description: 'Cutting-edge biomechanical engineering. Every footstrike compresses forward, pulling you into your next stride with effortless mechanical efficiency.',
    athleteReviewBySimeon: 'The 3D-printed lattice turns downward foot pressure into forward speed. Futuristic sensation.',
    keySpecs: ['4D 3D-printed lattice midsole', 'Continental rubber forefoot zone', 'Sock-like Primeknit upper'],
    materials: 'Primeknit+ Textile / Bio-Based 3D Printed Resin / Continental Rubber',
    inStock: true
  },
  {
    id: 'sim-shoe-14',
    name: 'Simeon Minimalist Barefoot Deadlift & Squat Slippers',
    category: 'footwear_sneakers',
    categoryLabel: 'Footwear & Shoes',
    brandSubline: 'Simeon Custom Pro',
    priceNaira: 48000,
    originalPriceNaira: 58000,
    gender: "Unisex Athlete",
    modelAmbassador: "Coach Simeon Lead Male Ambassador (Real Facial Beard)",
    modelPosture: "Sumo Deadlift Setup with Maximum Grip",
    brandLogoPlacement: "SF Orange High-Tension Midfoot Strap",
    colorways: [
      { name: 'Pitch Black & Orange Strap', hex: '#ea580c', bgClass: 'bg-orange-600' },
      { name: 'All Black Stealth', hex: '#000000', bgClass: 'bg-black' }
    ],
    sizes: ['UK 6 (US 7)', 'UK 7 (US 8)', 'UK 8 (US 9)', 'UK 9 (US 10)', 'UK 10 (US 11)', 'UK 11 (US 12)'],
    featuredImage: shoesImg,
    badge: 'Powerlifting Secret',
    tagline: 'Zero-drop 2mm ultra-thin sticky rubber sole that minimizes deadlift pull distance.',
    description: 'Approved for international powerlifting competition. Every millimeter of sole thickness forces you to pull a deadlift farther. These 2mm slippers drop you directly onto the floor for instant power transfer.',
    athleteReviewBySimeon: 'Decreases the distance the barbell has to travel off the floor. Maximum ground feel and zero squish.',
    keySpecs: ['2mm ultra-thin non-compressible sole', 'High-friction honeycomb rubber', 'Dual metatarsal support straps'],
    materials: 'High-Stretch Neoprene / Natural Rubber',
    inStock: true
  },
  {
    id: 'sim-shoe-15',
    name: 'Air Jordan 1 Low Simeon "Shadow Fire" Edition',
    category: 'footwear_sneakers',
    categoryLabel: 'Footwear & Shoes',
    brandSubline: 'Air Jordan x Simeon',
    priceNaira: 148000,
    originalPriceNaira: 170000,
    gender: "Unisex Athlete",
    modelAmbassador: "Both Ambassadors",
    modelPosture: "Seated Gym Bench Rest",
    brandLogoPlacement: "Embroidered SF Orange Wings Logo on Heel",
    colorways: [
      { name: 'Black / Light Smoke Grey / Orange Accent', hex: '#64748b', bgClass: 'bg-slate-500' },
      { name: 'Gym Red / White', hex: '#b91c1c', bgClass: 'bg-red-700' }
    ],
    sizes: ['UK 6 (US 7)', 'UK 7 (US 8)', 'UK 8 (US 9)', 'UK 9 (US 10)', 'UK 10 (US 11)'],
    featuredImage: shoesImg,
    badge: 'Casual Classic',
    tagline: 'Low-cut Jordan 1 heritage that transitions from gym squat racks to weekend social outings.',
    description: 'Ankle mobility freedom with low collar profile. Smooth leather overlays and encapsulated Nike Air cushioning provide daily comfort.',
    athleteReviewBySimeon: 'The low profile gives your ankles complete freedom during deep lunges and squats.',
    keySpecs: ['Encapsulated Air-Sole unit', 'Genuine leather upper', 'Solid rubber cupsole'],
    materials: 'Leather & Synthetic Upper / Rubber Sole',
    inStock: true
  },
  {
    id: 'sim-shoe-16',
    name: 'Nike Air Max 270 React (Simeon Sunset Edition)',
    category: 'footwear_sneakers',
    categoryLabel: 'Footwear & Shoes',
    brandSubline: 'Nike x Simeon',
    priceNaira: 138000,
    originalPriceNaira: 160000,
    gender: "Unisex Athlete",
    modelAmbassador: "Lead Female Ambassador (Real Facial Updo)",
    modelPosture: "Gym Stair Climber & Glute Burn",
    brandLogoPlacement: "SF Orange Monogram on Heel Air Bubble & Tongue",
    colorways: [
      { name: 'Sunset Gradient (Orange / Crimson / Black)', hex: '#ea580c', bgClass: 'bg-orange-600' },
      { name: 'Triple Blackout', hex: '#030712', bgClass: 'bg-gray-950' }
    ],
    sizes: ['UK 5 (US 6)', 'UK 6 (US 7)', 'UK 7 (US 8)', 'UK 8 (US 9)', 'UK 9 (US 10)'],
    featuredImage: shoesImg,
    badge: 'Max Heel Air',
    tagline: 'Massive 32mm Nike Air 270 unit in the heel combined with full-length React foam.',
    description: 'Provides towering heel elevation and all-day walking comfort. The sunset colorway mirrors Coach Simeon’s signature fiery orange branding.',
    athleteReviewBySimeon: 'Insane heel cushion when walking all day. The color gradient turns heads everywhere.',
    keySpecs: ['32mm max volume 270 Air unit', 'Full-length Nike React foam', 'No-sew synthetic overlays'],
    materials: 'Breathable Mesh / React Foam / Max Air Unit',
    inStock: true
  },
  {
    id: 'sim-shoe-17',
    name: 'Adidas Forum Low Simeon Basketball Edition',
    category: 'footwear_sneakers',
    categoryLabel: 'Footwear & Shoes',
    brandSubline: 'Adidas x Simeon',
    priceNaira: 115000,
    originalPriceNaira: 135000,
    gender: "Unisex Athlete",
    modelAmbassador: "Both Ambassadors",
    modelPosture: "Pre-Workout Locker Room Posture",
    brandLogoPlacement: "Removable SF Orange Cross-Strap Monogram",
    colorways: [
      { name: 'Cloud White with Core Black Stripes', hex: '#1e293b', bgClass: 'bg-slate-800' },
      { name: 'White with Royal Blue & SF Orange', hex: '#2563eb', bgClass: 'bg-blue-600' }
    ],
    sizes: ['UK 6 (US 7)', 'UK 7 (US 8)', 'UK 8 (US 9)', 'UK 9 (US 10)', 'UK 10 (US 11)'],
    featuredImage: shoesImg,
    badge: 'Retro Icon',
    tagline: '1984 hardwood classic fitted with removable ankle cross-strap and rubber cupsole.',
    description: 'Chunky 80s aesthetic with premium leather construction. The cross-ankle strap locks the midfoot down securely during lateral gym drills.',
    athleteReviewBySimeon: 'The strap provides vintage basketball swagger and keeps your foot firmly planted on floor lifts.',
    keySpecs: ['Removable hook-and-loop ankle strap', 'Heavy-duty rubber cupsole', 'Coated leather upper'],
    materials: 'Coated Leather Upper / Textile Lining / Rubber Sole',
    inStock: true
  },
  {
    id: 'sim-shoe-18',
    name: 'Simeon Speed Track Pro Spikes (Neon Volt)',
    category: 'footwear_sneakers',
    categoryLabel: 'Footwear & Shoes',
    brandSubline: 'Simeon Custom Pro',
    priceNaira: 95000,
    originalPriceNaira: 115000,
    gender: "Unisex Athlete",
    modelAmbassador: "Both Ambassadors",
    modelPosture: "Starting Block Sprint Acceleration",
    brandLogoPlacement: "SF Orange Bolt on Lightweight Spike Plate",
    colorways: [
      { name: 'Volt Neon & Blaze Orange', hex: '#f97316', bgClass: 'bg-orange-500' },
      { name: 'Stealth Black & Chrome', hex: '#0f172a', bgClass: 'bg-slate-900' }
    ],
    sizes: ['UK 6 (US 7)', 'UK 7 (US 8)', 'UK 8 (US 9)', 'UK 9 (US 10)', 'UK 10 (US 11)'],
    featuredImage: shoesImg,
    badge: 'Track & Sprint',
    tagline: 'Rigid Pebax spike plate with 6 removable pins engineered for explosive 60m and 100m acceleration.',
    description: 'Built for track sprinters who want uncompromised traction out of the starting blocks. Minimalist upper keeps overall weight below 120 grams.',
    athleteReviewBySimeon: 'The spike plate digs hard into track surfaces for instant forward drive.',
    keySpecs: ['6-pin Pebax spike plate', 'Ultra-snug sprint chassis', 'Spike wrench and extra pins included'],
    materials: 'Micro-Ripstop Synthetic / Pebax Spike Plate',
    inStock: true
  },

  // ==========================================
  // SECTION 4: ATHLEISURE & IRON CLUB PUMP COVERS (8 Designs)
  // ==========================================
  {
    id: 'sim-pump-01',
    name: 'Simeon 480GSM Boxy Heavyweight Streetwear Hoodie',
    category: 'iron_club_pump',
    categoryLabel: 'Iron Club & Athleisure',
    brandSubline: 'Simeon Custom Pro',
    priceNaira: 52000,
    originalPriceNaira: 62000,
    gender: "Unisex Athlete",
    modelAmbassador: "Both Ambassadors",
    modelPosture: "Crossed Arms Victory Flex",
    brandLogoPlacement: "3D Puff Print SF Orange Crest on Chest & Back Script",
    colorways: [
      { name: 'Pitch Black', hex: '#030712', bgClass: 'bg-gray-950' },
      { name: 'Heather Grey', hex: '#64748b', bgClass: 'bg-slate-500' },
      { name: 'Simeon Orange', hex: '#ea580c', bgClass: 'bg-orange-600' }
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL', '3XL'],
    featuredImage: actionImg,
    badge: 'Heavy 480GSM',
    tagline: 'Thick, structured, and cozy. Custom cut for the athletic silhouette.',
    description: 'Heavyweight organic cotton drape cut with dropped shoulders and double-needle stitching throughout. Designed to last a decade.',
    athleteReviewBySimeon: 'Our most luxurious hoodie yet. Heavy enough to wear in cold weather or keep you focused before a lift.',
    keySpecs: ['480GSM organic cotton fleece', 'Double-needle structural seams', 'Puff-print SF insignia'],
    materials: '100% Organic Heavy Cotton',
    inStock: true
  },
  {
    id: 'sim-pump-02',
    name: 'Simeon Acid-Wash Vintage Heavy Oversized Tee',
    category: 'iron_club_pump',
    categoryLabel: 'Iron Club & Athleisure',
    brandSubline: 'Simeon Custom Pro',
    priceNaira: 29000,
    originalPriceNaira: 35000,
    gender: "Unisex Athlete",
    modelAmbassador: "Both Ambassadors",
    modelPosture: "Dumbbell Shrug & Trap Flare",
    brandLogoPlacement: "Vintage Distressed SF Orange Monogram",
    colorways: [
      { name: 'Acid Wash Mineral Black', hex: '#262626', bgClass: 'bg-neutral-800' },
      { name: 'Acid Wash Olive Drab', hex: '#3f6212', bgClass: 'bg-lime-800' }
    ],
    sizes: ['M', 'L', 'XL', 'XXL', '3XL'],
    featuredImage: actionImg,
    badge: 'Vintage Mineral',
    tagline: 'Individual mineral acid-wash dye technique giving each shirt a unique textured finish.',
    description: 'Heavy 280GSM cotton treated with mineral acid wash. Features dropped shoulders, thick collar, and vintage gym iron aesthetics.',
    athleteReviewBySimeon: 'Every shirt has its own unique fade pattern. The ultimate gym pump cover.',
    keySpecs: ['Mineral wash one-of-a-kind finish', 'Dropped shoulder boxy fit', '280GSM heavy cotton'],
    materials: '100% Ringspun Washed Cotton',
    inStock: true
  },
  {
    id: 'sim-pump-03',
    name: 'Simeon Cargo Tech Utility Track Pants',
    category: 'iron_club_pump',
    categoryLabel: 'Iron Club & Athleisure',
    brandSubline: 'Simeon Custom Pro',
    priceNaira: 46000,
    originalPriceNaira: 54000,
    gender: "Unisex Athlete",
    modelAmbassador: "Both Ambassadors",
    modelPosture: "Athletic Stance with Gym Shaker",
    brandLogoPlacement: "SF Orange Heat-Pressed Emblem on Cargo Flap",
    colorways: [
      { name: 'Stealth Black', hex: '#09090b', bgClass: 'bg-zinc-950' },
      { name: 'Khaki Sand', hex: '#78716c', bgClass: 'bg-stone-500' }
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    featuredImage: actionImg,
    badge: 'Utility Cargo',
    tagline: 'Water-resistant stretch ripstop equipped with 6 secure utility pockets.',
    description: 'Features expandable pleated cargo pockets, tactical D-ring clip, and adjustable bungee toggles at the ankles to adjust between loose and tapered silhouettes.',
    athleteReviewBySimeon: 'Stores your phone, keys, lifting straps, and smart eyewear with total ease.',
    keySpecs: ['6 multi-pocket storage layout', 'Ankle bungee cord adjusters', 'DWR water-resistant ripstop'],
    materials: '94% Nylon Ripstop / 6% Spandex',
    inStock: true
  },
  {
    id: 'sim-pump-04',
    name: 'Simeon Coach Varsity Athletic Bomber Jacket',
    category: 'iron_club_pump',
    categoryLabel: 'Iron Club & Athleisure',
    brandSubline: 'Simeon Custom Pro',
    priceNaira: 68000,
    originalPriceNaira: 80000,
    gender: "Unisex Athlete",
    modelAmbassador: "Both Ambassadors",
    modelPosture: "Coach Simeon Sideline Stance",
    brandLogoPlacement: "Large Chenille SF Orange Letterman Patch on Chest",
    colorways: [
      { name: 'Black Wool with White Faux Leather Sleeves', hex: '#0f172a', bgClass: 'bg-slate-900' },
      { name: 'Navy Wool with Orange Sleeves', hex: '#ea580c', bgClass: 'bg-orange-600' }
    ],
    sizes: ['M', 'L', 'XL', 'XXL'],
    featuredImage: actionImg,
    badge: 'Letterman Exclusive',
    tagline: 'Melton wool blend body with supple faux leather sleeves and custom snap buttons.',
    description: 'Statement varsity outerwear celebrating Nigerian athletic excellence. Features quilted diamond satin lining and heavy striped ribbed cuffs.',
    athleteReviewBySimeon: 'The centerpiece of our collection. When you walk into the venue wearing this, everyone knows you mean business.',
    keySpecs: ['Heavyweight wool blend chassis', 'Chenille luxury towel SF patch', 'Diamond-quilted interior satin lining'],
    materials: '70% Wool / 30% Poly Body with Faux Leather Sleeves',
    inStock: true
  },
  {
    id: 'sim-pump-05',
    name: 'Simeon French Terry Relaxed Lounge Shorts',
    category: 'iron_club_pump',
    categoryLabel: 'Iron Club & Athleisure',
    brandSubline: 'Simeon Custom Pro',
    priceNaira: 32000,
    originalPriceNaira: 38000,
    gender: "Unisex Athlete",
    modelAmbassador: "Both Ambassadors",
    modelPosture: "Relaxed Post-Workout Recline",
    brandLogoPlacement: "SF Orange Monogram on Left Hem",
    colorways: [
      { name: 'Oatmeal Heather', hex: '#d6d3d1', bgClass: 'bg-stone-300' },
      { name: 'Pitch Black', hex: '#18181b', bgClass: 'bg-zinc-900' }
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    featuredImage: actionImg,
    badge: 'Daily Comfort',
    tagline: '350GSM loopback French Terry cut with raw raw hems and thick ribbed waistband.',
    description: 'Ultimate loungewear for recovery days and rest periods. Extremely soft on the skin with deep front pockets.',
    athleteReviewBySimeon: 'What I wear on Sundays after a brutal week of training. Pure comfort.',
    keySpecs: ['350GSM French Terry loopback', 'Raw cut vintage edge', 'Deep welt hand pockets'],
    materials: '100% Combed Cotton Loopback',
    inStock: true
  },
  {
    id: 'sim-pump-06',
    name: 'Simeon Waterproof Performance Rain Poncho',
    category: 'iron_club_pump',
    categoryLabel: 'Iron Club & Athleisure',
    brandSubline: 'Simeon Custom Pro',
    priceNaira: 38000,
    originalPriceNaira: 45000,
    gender: "Unisex Athlete",
    modelAmbassador: "Both Ambassadors",
    modelPosture: "Outdoor Monsoon Running Stance",
    brandLogoPlacement: "Reflective SF Monogram on Chest",
    colorways: [
      { name: 'Stealth Black', hex: '#020617', bgClass: 'bg-slate-950' },
      { name: 'Clear Frost with Orange Accents', hex: '#ea580c', bgClass: 'bg-orange-600' }
    ],
    sizes: ['One Size (Unisex Overfit)'],
    featuredImage: actionImg,
    badge: 'Weather Shield',
    tagline: '10,000mm waterproof rating with taped seams for tropical Nigerian downpours.',
    description: 'Keeps your workout clothes and gear bone-dry when navigating unexpected Lagos or Abuja rainstorms.',
    athleteReviewBySimeon: 'Folds tiny into your gym bag. You will thank yourself when rain starts pouring after your workout.',
    keySpecs: ['10,000mm hydrostatic head waterproof', 'Heat-taped seams', 'Adjustable storm hood'],
    materials: '100% Polyurethane Coated Polyester',
    inStock: true
  },
  {
    id: 'sim-pump-07',
    name: 'Simeon Heavyweight Vintage Crewneck Sweatshirt',
    category: 'iron_club_pump',
    categoryLabel: 'Iron Club & Athleisure',
    brandSubline: 'Simeon Custom Pro',
    priceNaira: 44000,
    originalPriceNaira: 50000,
    gender: "Unisex Athlete",
    modelAmbassador: "Both Ambassadors",
    modelPosture: "Barbell Curl Rest Stance",
    brandLogoPlacement: "Embroidered SF Orange Chest Monogram",
    colorways: [
      { name: 'Charcoal Black', hex: '#171717', bgClass: 'bg-neutral-900' },
      { name: 'Bone Cream', hex: '#f5f5f4', bgClass: 'bg-stone-100' }
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    featuredImage: actionImg,
    badge: 'Timeless Essential',
    tagline: 'Clean, no-hood fleece sweater featuring a vintage V-insert neck detail.',
    description: 'Thick elastic ribbed cuffs and hem hold the sweater in place on your waist. Perfect for layering over gym tees.',
    athleteReviewBySimeon: 'Clean and sharp. Wear it out to lunch or straight into the squat rack.',
    keySpecs: ['V-notch vintage athletic collar', '400GSM brushed cotton fleece', 'Anti-shrink preshrunk wash'],
    materials: '80% Cotton / 20% Polyester',
    inStock: true
  },
  {
    id: 'sim-pump-08',
    name: 'Simeon Graphic Back-Script Muscle Cutoff',
    category: 'iron_club_pump',
    categoryLabel: 'Iron Club & Athleisure',
    brandSubline: 'Simeon Custom Pro',
    priceNaira: 26000,
    originalPriceNaira: 32000,
    gender: "Unisex Athlete",
    modelAmbassador: "Both Ambassadors",
    modelPosture: "Rear Lat Spread & Deltoid Separation",
    brandLogoPlacement: "SF Orange Chest Shield & 'SIMEON FITNESS' Arch Graphic",
    colorways: [
      { name: 'Washed Black', hex: '#1c1917', bgClass: 'bg-stone-900' },
      { name: 'Pure White', hex: '#ffffff', bgClass: 'bg-white' }
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    featuredImage: actionImg,
    badge: 'Iron Club Print',
    tagline: 'Raw edge cutoff sleeves showcasing upper shoulder striations.',
    description: 'Cutoff sleeve edges curl naturally after the first wash, delivering an authentic 90s powerhouse gym aesthetic.',
    athleteReviewBySimeon: 'Lets air circulate right around your ribs and back while looking formidable.',
    keySpecs: ['Raw cut armhole curl', '240GSM ringspun cotton', 'Fade-resistant screenprint'],
    materials: '100% Ringspun Cotton',
    inStock: true
  },

  // ==========================================
  // SECTION 5: GYM ACCESSORIES & PRO GEAR (8 Designs)
  // ==========================================
  {
    id: 'sim-gear-01',
    name: 'Simeon Heavyweight Athletic Crew Socks (3-Pack)',
    category: 'accessories_gear',
    categoryLabel: 'Accessories & Gear',
    brandSubline: 'Simeon Custom Pro',
    priceNaira: 16500,
    originalPriceNaira: 20000,
    gender: "Unisex Athlete",
    modelAmbassador: "Both Ambassadors",
    modelPosture: "Footwear & Calf Muscle Flex",
    brandLogoPlacement: "High-Density Woven SF Orange Monogram on Ribbed Ankle Collar",
    colorways: [
      { name: 'Triple Chalk White with SF Orange Logo', hex: '#ffffff', bgClass: 'bg-white border border-slate-300' },
      { name: 'Triple Stealth Black with SF Orange Logo', hex: '#09090b', bgClass: 'bg-zinc-950' },
      { name: 'Mixed Pack (2 White / 1 Black)', hex: '#ea580c', bgClass: 'bg-orange-600' }
    ],
    sizes: ['Standard (Fits UK 6 - 12 / EU 39 - 46)'],
    featuredImage: maleModelImg,
    badge: 'Essential 3-Pack',
    tagline: 'Cushioned terry footbed with high-tension arch band and anti-slip ribbed calf grip.',
    description: 'The exact socks worn by our lead male model in the gym bench photo! Features thick terry loop padding along the heel and sole to absorb shock, while the woven SF monogram provides crisp athletic luxury.',
    athleteReviewBySimeon: 'Notice the crisp socks in my gym photoshoot. The arch band prevents slipping inside your sneakers, and the ankle ribbing never sags down your calf.',
    keySpecs: ['Heavy cushioned terry bottom', 'Midfoot arch compression band', 'Anti-blister seamless toe closure', '3 pairs included in luxury zip pack'],
    materials: '75% Combed Cotton / 20% Polyester / 5% Elastane',
    inStock: true
  },
  {
    id: 'sim-gear-02',
    name: 'Simeon Pro 45L Tactical Gym & Shoe Duffle Bag',
    category: 'accessories_gear',
    categoryLabel: 'Accessories & Gear',
    brandSubline: 'Simeon Custom Pro',
    priceNaira: 42000,
    originalPriceNaira: 49000,
    gender: "Unisex Athlete",
    modelAmbassador: "Coach Simeon Lead Male Ambassador (Real Facial Beard)",
    modelPosture: "Gym Bench Setup with Shaker & Duffle",
    brandLogoPlacement: "Molded Rubber SF Orange Patch on Front Pocket & Strap Pad",
    colorways: [
      { name: 'Matte Stealth Black', hex: '#0f172a', bgClass: 'bg-slate-900' },
      { name: 'Tactical Army Olive', hex: '#365314', bgClass: 'bg-lime-900' }
    ],
    sizes: ['45 Litres Capacity (55cm x 28cm x 30cm)'],
    featuredImage: maleModelImg,
    badge: 'Coaches Pick',
    tagline: 'Waterproof 900D Oxford nylon with ventilated shoe tunnel and insulated wet gear compartment.',
    description: 'Seen beside Coach Simeon on the weight bench! Holds 2 pairs of sneakers (Air Force 1 / Metcons), gym belt, knee sleeves, change of clothes, and 2 shaker bottles with room to spare.',
    athleteReviewBySimeon: 'The isolated ventilated shoe tunnel keeps sweaty footwear away from clean clothes. Indestructible 900D material.',
    keySpecs: ['Isolated shoe compartment with metal ventilation eyelets', 'Insulated waterproof shaker holder', 'Heavy-duty military grade Molle webbing'],
    materials: '900D Waterproof Ballistic Oxford Nylon',
    inStock: true
  },
  {
    id: 'sim-gear-03',
    name: 'Simeon 900ml Matte Black Insulated Stainless Steel Shaker',
    category: 'accessories_gear',
    categoryLabel: 'Accessories & Gear',
    brandSubline: 'Simeon Custom Pro',
    priceNaira: 19500,
    originalPriceNaira: 24000,
    gender: "Unisex Athlete",
    modelAmbassador: "Both Ambassadors",
    modelPosture: "Hydration Intake on Workout Bench",
    brandLogoPlacement: "Laser-Engraved SF Orange Monogram & Graduated Ounce Markings",
    colorways: [
      { name: 'Matte Obsidian Black', hex: '#000000', bgClass: 'bg-black' },
      { name: 'Brushed Stainless Steel', hex: '#cbd5e1', bgClass: 'bg-slate-300' }
    ],
    sizes: ['900ml / 32oz Volume'],
    featuredImage: femaleModelImg,
    badge: 'Ice Cold 24 Hours',
    tagline: 'Double-wall vacuum insulation that keeps water and hydration electrolytes icy cold for 24 hours.',
    description: 'The shaker held by our lead fitness models in their official brand photos. Replaces smelly plastic shakers forever with medical-grade 304 stainless steel that never retains protein odor.',
    athleteReviewBySimeon: 'Plastic shaker cups get smelly in the Nigerian heat. This double-wall stainless steel shaker keeps water literally freezing cold all day and never smells.',
    keySpecs: ['Double-wall vacuum insulated (24hr cold / 12hr hot)', 'Zero protein odor retention', 'Leak-proof screw cap with carry loop', 'Silent whisking grid insert'],
    materials: '18/8 Food-Grade Pro 304 Stainless Steel / BPA-Free Tritan Lid',
    inStock: true
  },
  {
    id: 'sim-gear-04',
    name: 'Simeon 10mm Heavy Duty Leather Powerlifting Lever Belt',
    category: 'accessories_gear',
    categoryLabel: 'Accessories & Gear',
    brandSubline: 'Simeon Custom Pro',
    priceNaira: 58000,
    originalPriceNaira: 68000,
    gender: "Unisex Athlete",
    modelAmbassador: "Coach Simeon Lead Male Ambassador (Real Facial Beard)",
    modelPosture: "Heavy Squat & Deadlift Intra-Abdominal Bracing",
    brandLogoPlacement: "Debossed SF Monogram on Rear Back Support & Matte Black Steel Lever",
    colorways: [
      { name: 'Matte Black Leather with Orange Stitching', hex: '#ea580c', bgClass: 'bg-orange-600' },
      { name: 'All Black Murdered-Out', hex: '#0f172a', bgClass: 'bg-slate-900' }
    ],
    sizes: ['S (26-32")', 'M (32-37")', 'L (36-41")', 'XL (40-45")'],
    featuredImage: malePostureImg,
    badge: 'Max Bracing',
    tagline: '10mm thickness genuine cowhide leather with quick-snap aircraft alloy steel lever mechanism.',
    description: 'Locks onto your core with a single flick of the lever. Delivers rigid 360-degree intra-abdominal wall support to protect the lower spine on 200kg+ squat and deadlift attempts.',
    athleteReviewBySimeon: 'A lever belt is an investment for life. This provides an unyielding wall for your abs to push against, instantly adding 10-20kg to your squat.',
    keySpecs: ['10mm competition spec thickness', 'Aircraft grade alloy steel quick-release lever', 'Vegetable-tanned genuine cowhide leather', 'Reduces spinal compressive shear'],
    materials: 'Genuine 4-Layer Cowhide Leather / Cast Zinc Alloy Lever',
    inStock: true
  },
  {
    id: 'sim-gear-05',
    name: 'Simeon Heavy Elastic Wrist Wraps & Lifting Straps Pack',
    category: 'accessories_gear',
    categoryLabel: 'Accessories & Gear',
    brandSubline: 'Simeon Custom Pro',
    priceNaira: 18500,
    originalPriceNaira: 22000,
    gender: "Unisex Athlete",
    modelAmbassador: "Coach Simeon Lead Male Ambassador (Real Facial Beard)",
    modelPosture: "Dumbbell Incline Bench & Heavy Shrugs",
    brandLogoPlacement: "SF Orange Woven Rubber Label",
    colorways: [
      { name: 'Black with Double Orange Stripes', hex: '#ea580c', bgClass: 'bg-orange-600' },
      { name: 'Pure Stealth Black', hex: '#000000', bgClass: 'bg-black' }
    ],
    sizes: ['18-inch Wrist Wraps + 24-inch Lifting Straps (Pair Set)'],
    featuredImage: malePostureImg,
    badge: 'Heavy Pull Set',
    tagline: 'Reinforced thumb-loop wrist stabilizers combined with neoprene-padded cotton lifting straps.',
    description: 'Stabilizes the wrist joint against hyperextension on heavy bench presses, while the lasso lifting straps eliminate grip fatigue on heavy deadlifts and dumbbell rows.',
    athleteReviewBySimeon: 'When your grip gives out before your back does, these straps let you keep pulling for maximum lat growth.',
    keySpecs: ['18-inch high-elasticity wrist wraps', 'Heavy-duty thumb loop and industrial velcro', 'Neoprene-padded lasso lifting straps for zero wrist bruising'],
    materials: 'Cotton-Rubber Elastic Core / Neoprene Padding',
    inStock: true
  },
  {
    id: 'sim-gear-06',
    name: 'Simeon Heavy Gym Microfiber Anti-Microbial Towel',
    category: 'accessories_gear',
    categoryLabel: 'Accessories & Gear',
    brandSubline: 'Simeon Custom Pro',
    priceNaira: 14000,
    originalPriceNaira: 17000,
    gender: "Unisex Athlete",
    modelAmbassador: "Both Ambassadors",
    modelPosture: "Bench Cleanup & Sweat Wipe",
    brandLogoPlacement: "SF Orange Monogram Embroidery",
    colorways: [
      { name: 'Charcoal Grey with Orange Border', hex: '#ea580c', bgClass: 'bg-orange-600' },
      { name: 'Onyx Black', hex: '#000000', bgClass: 'bg-black' }
    ],
    sizes: ['Large (100cm x 50cm)'],
    featuredImage: actionImg,
    badge: 'Hygiene Pro',
    tagline: 'Absorbs 5x its weight in sweat and dries 3x faster than standard cotton bath towels.',
    description: 'Fitted with a corner zipper pocket that keeps your locker key or phone safe while resting on gym equipment benches.',
    athleteReviewBySimeon: 'Gym hygiene is paramount. Keep sweat off the equipment and stay fresh throughout your workout.',
    keySpecs: ['Corner zip security pocket', 'Silver-ion anti-bacterial weave', 'Corner hanging loop'],
    materials: '80% Polyester / 20% Polyamide Microfiber',
    inStock: true
  },
  {
    id: 'sim-gear-07',
    name: 'Simeon Structured Pro Athletic Snapback Hat',
    category: 'accessories_gear',
    categoryLabel: 'Accessories & Gear',
    brandSubline: 'Simeon Custom Pro',
    priceNaira: 18000,
    originalPriceNaira: 22000,
    gender: "Unisex Athlete",
    modelAmbassador: "Both Ambassadors",
    modelPosture: "Outdoor Sun Running & Warmup",
    brandLogoPlacement: "3D Embroidered Orange SF Monogram on Crown",
    colorways: [
      { name: 'Pitch Black with Orange SF', hex: '#ea580c', bgClass: 'bg-orange-600' },
      { name: 'Pure White with Black SF', hex: '#000000', bgClass: 'bg-black' }
    ],
    sizes: ['One Size Fits All (Adjustable Snapback)'],
    featuredImage: maleModelImg,
    badge: 'Street Swag',
    tagline: 'Structured 6-panel athletic cap with laser-perforated back vents and moisture-absorbing sweatband.',
    description: 'Keep the sun and sweat out of your eyes during outdoor workouts or post-gym errands.',
    athleteReviewBySimeon: 'The inner sweatband prevents sweat from dripping into your eyes during hot outdoor runs.',
    keySpecs: ['Laser-cut side ventilation holes', 'Internal moisture-wicking sweatband', 'Structured front buckram crown'],
    materials: '100% Performance Breathable Poly-Twill',
    inStock: true
  },
  {
    id: 'sim-gear-08',
    name: 'Simeon Canvas Gym Tote & Meal Prep Shaker Bag',
    category: 'accessories_gear',
    categoryLabel: 'Accessories & Gear',
    brandSubline: 'Simeon Custom Pro',
    priceNaira: 28000,
    originalPriceNaira: 34000,
    gender: "Unisex Athlete",
    modelAmbassador: "Lead Female Ambassador (Real Facial Updo)",
    modelPosture: "Holding Shaker & Gym Tote Bag",
    brandLogoPlacement: "Screen-Printed Orange SF Monogram",
    colorways: [
      { name: 'Natural Canvas Cream', hex: '#e7e5e4', bgClass: 'bg-stone-200' },
      { name: 'Black Denim', hex: '#18181b', bgClass: 'bg-zinc-900' }
    ],
    sizes: ['Medium 25L Tote'],
    featuredImage: femaleModelImg,
    badge: 'Chic Carryall',
    tagline: 'Heavyweight 16oz cotton canvas with dual bottle compartments and padded shoulder drop.',
    description: 'Effortless lifestyle tote designed to carry your shaker, resistance bands, lifting belt, and healthy Nigerian post-workout meals.',
    athleteReviewBySimeon: 'Light, stylish, and carries everything you need for quick morning gym sessions.',
    keySpecs: ['16oz heavy cotton canvas', 'Dual internal bottle sleeves', 'Zippered interior phone pocket'],
    materials: '100% Organic Heavyweight Canvas',
    inStock: true
  }
];

// Diverse, non-duplicate editorial photoshoot image distribution across real model facials & categories
const FEMALE_EDITORIAL_SHOOTS = [
  femaleAcidwashImg,
  femaleContourCropImg,
  femalePostureImg,
  femaleModelImg,
  actionImg
];

const MALE_EDITORIAL_SHOOTS = [
  maleStringerImg,
  malePumpCoverImg,
  malePostureImg,
  maleModelImg,
  actionImg
];

const SNEAKER_EDITORIAL_SHOOTS = [
  sneakerShootImg,
  shoesImg
];

export const SIMEON_BRAND_PRODUCTS: SimeonProduct[] = RAW_SIMEON_BRAND_PRODUCTS.map((prod, index) => {
  let photo = prod.featuredImage;

  if (prod.category === 'womens_activewear') {
    photo = FEMALE_EDITORIAL_SHOOTS[index % FEMALE_EDITORIAL_SHOOTS.length];
  } else if (prod.category === 'mens_activewear' || prod.category === 'iron_club_pump') {
    photo = MALE_EDITORIAL_SHOOTS[index % MALE_EDITORIAL_SHOOTS.length];
  } else if (prod.category === 'footwear_sneakers') {
    photo = SNEAKER_EDITORIAL_SHOOTS[index % SNEAKER_EDITORIAL_SHOOTS.length];
  } else if (prod.gender.includes('Women')) {
    photo = FEMALE_EDITORIAL_SHOOTS[index % FEMALE_EDITORIAL_SHOOTS.length];
  } else if (prod.gender.includes('Men')) {
    photo = MALE_EDITORIAL_SHOOTS[index % MALE_EDITORIAL_SHOOTS.length];
  } else {
    photo = (index % 2 === 0) 
      ? MALE_EDITORIAL_SHOOTS[index % MALE_EDITORIAL_SHOOTS.length] 
      : FEMALE_EDITORIAL_SHOOTS[index % FEMALE_EDITORIAL_SHOOTS.length];
  }

  const derivedBrand = prod.brand || (
    prod.brandSubline.includes('Nike') ? 'Nike' :
    prod.brandSubline.includes('Adidas') ? 'Adidas' :
    prod.brandSubline.includes('Jordan') ? 'Air Jordan' :
    prod.brandSubline.includes('Air Force') ? 'Air Force 1' :
    prod.brandSubline.includes('Trainer') ? 'Trainer Shoes' :
    'Simeon Fitness'
  );

  return {
    ...prod,
    featuredImage: photo,
    brand: derivedBrand
  };
});
