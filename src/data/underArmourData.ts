import { UnderArmourProduct } from '../types';

export const UNDER_ARMOUR_PRODUCTS: UnderArmourProduct[] = [
  {
    id: 'ua-project-rock-tank',
    name: 'Under Armour Project Rock "Iron Paradise" Drop Arm Tank',
    category: 'compression_tops',
    categoryLabel: 'Tops & Tanks',
    priceNaira: 32000,
    originalPriceNaira: 38000,
    gender: "Men's Athletic",
    colorways: [
      { name: 'Simeon Fiery Orange', hex: '#ea580c', bgClass: 'bg-orange-600' },
      { name: 'Iron Stealth Black', hex: '#1e293b', bgClass: 'bg-slate-900' },
      { name: 'Pure Chalk White', hex: '#f8fafc', bgClass: 'bg-slate-100' }
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    featuredImage: 'https://images.unsplash.com/photo-1581655353564-df123a1eb820?auto=format&fit=crop&w=800&q=80',
    badge: 'Coach Simeon Pick',
    tagline: 'Deep drop armholes designed for maximum lat flare and unrestricted range of motion.',
    description: 'Engineered in partnership with Dwayne "The Rock" Johnson. Ultra-soft charged cotton with 4-way stretch, crafted specifically for the iron lifter who wants total shoulder freedom and zero friction on heavy pulls.',
    athleteReviewBySimeon: 'This is my staple photoshoot and heavy back workout tank. The armhole drop is cut precisely so your lats don’t bunch up on pulldowns, and the orange colorway pops on stage and in gym lighting.',
    keySpecs: [
      '4-way stretch material moves better in every direction',
      'Charged Cotton® has the comfort of cotton, but dries much faster',
      'Raw edge armhole cutouts for athletic aesthetic',
      'Official Project Rock Brahma Bull icon on chest'
    ],
    materials: '60% Cotton / 40% Polyester Quick-Dry Blend',
    inStock: true
  },
  {
    id: 'ua-heatgear-compression-top',
    name: 'Under Armour HeatGear® Sonic Armor Compression Shirt',
    category: 'compression_tops',
    categoryLabel: 'Compression',
    priceNaira: 28500,
    originalPriceNaira: 34000,
    gender: "Men's Athletic",
    colorways: [
      { name: 'Simeon Blaze Orange', hex: '#f97316', bgClass: 'bg-orange-500' },
      { name: 'Midnight Carbon', hex: '#0f172a', bgClass: 'bg-slate-950' },
      { name: 'Cobalt Blue', hex: '#2563eb', bgClass: 'bg-blue-600' }
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    featuredImage: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=800&q=80',
    badge: 'Muscle Support',
    tagline: 'Second-skin locked-in feel that supports muscle recovery and keeps you cool.',
    description: 'The original performance baselayer that made Under Armour famous. HeatGear® fabric delivers superior coverage without weighing you down, wicking sweat away from the body in hot gym environments.',
    athleteReviewBySimeon: 'If you want to showcase your muscle separation and vascularity while keeping sweat off your workout bench, this is it. It hugs the chest and shoulders tightly and accentuates the V-taper waist.',
    keySpecs: [
      'Ergonomic flatlock seams prevent chafing during cardio and lifts',
      'Strategic mesh underarm panels for targeted ventilation',
      'Anti-odor technology prevents the growth of odor-causing microbes',
      'UPF 30+ UV protection for outdoor training'
    ],
    materials: '84% Polyester / 16% Elastane with Mesh Inserts',
    inStock: true
  },
  {
    id: 'ua-isochill-running-tee',
    name: 'Under Armour Iso-Chill Laser Perforated Athletic Tee',
    category: 'compression_tops',
    categoryLabel: 'Performance Tops',
    priceNaira: 35000,
    originalPriceNaira: 40000,
    gender: "Unisex Athlete",
    colorways: [
      { name: 'Lagos Sunset Orange', hex: '#fb923c', bgClass: 'bg-orange-400' },
      { name: 'Stealth Grey', hex: '#475569', bgClass: 'bg-slate-600' },
      { name: 'Arctic Ice', hex: '#e2e8f0', bgClass: 'bg-slate-200' }
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    featuredImage: 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=800&q=80',
    badge: 'Cooling Tech',
    tagline: 'Specially designed titanium fibers that actually feel cool to the touch on hot skin.',
    description: 'Iso-Chill fabric pulls heat away from the body, making this the best choice for intense Nigerian afternoon workouts where indoor gym air conditioning may be limited.',
    athleteReviewBySimeon: 'Running in the Nigerian heat requires gear that doesn’t trap humidity. Iso-Chill feels literally icy on your skin the moment breeze hits it.',
    keySpecs: [
      'Iso-Chill ribbon fibers dissipate heat rapidly',
      'Laser-cut back perforations for continuous air circulation',
      'Modified raglan sleeve prevents shoulder seam digging'
    ],
    materials: '90% Nylon / 10% Elastane CoolWeave',
    inStock: true
  },
  {
    id: 'ua-project-rock-6-shoes',
    name: 'Under Armour Project Rock 6 Pro Training Shoes',
    category: 'shoes_footwear',
    categoryLabel: 'Footwear & Shoes',
    priceNaira: 115000,
    originalPriceNaira: 135000,
    gender: "Unisex Athlete",
    colorways: [
      { name: 'Black / Simeon Orange Accent', hex: '#ea580c', bgClass: 'bg-orange-600' },
      { name: 'Triple Carbon Black', hex: '#020617', bgClass: 'bg-slate-950' },
      { name: 'Stone Grey / Volt Gold', hex: '#eab308', bgClass: 'bg-amber-500' }
    ],
    sizes: ['UK 7 (US 8)', 'UK 8 (US 9)', 'UK 8.5 (US 9.5)', 'UK 9 (US 10)', 'UK 10 (US 11)', 'UK 11 (US 12)'],
    featuredImage: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80',
    badge: 'Elite Heavy Lifting',
    tagline: 'UA Clone upper for custom precision fit with TriBase flat stability base.',
    description: 'The pinnacle cross-training shoe. Built to withstand 300kg deadlifts and high-impact box jumps. Features UA Clone technology that expands and contracts around your foot shape for locked-down stability.',
    athleteReviewBySimeon: 'My number one shoe for heavy squatting and machine leg pressing! The heel does not compress like squishy running shoes do, giving you 100% force transfer directly into the floor.',
    keySpecs: [
      'UA TriBase™ maximizes ground contact and promotes natural foot motion',
      'UA HOVR™ responsive cushioning absorbs impact and returns energy',
      'Durable outsole rubber wraps up the sides for rope climb grip',
      'External TPU heel clip locks down the ankle'
    ],
    materials: 'Mesh & Synthetic Upper with Vulcanized Rubber Sole',
    inStock: true
  },
  {
    id: 'ua-tribase-reign-5-shoes',
    name: 'Under Armour TriBase Reign 5 Ground-Contact Lifters',
    category: 'shoes_footwear',
    categoryLabel: 'Footwear & Shoes',
    priceNaira: 98000,
    originalPriceNaira: 110000,
    gender: "Men's Athletic",
    colorways: [
      { name: 'Simeon Tangerine / Iron Grey', hex: '#f97316', bgClass: 'bg-orange-500' },
      { name: 'Matte Military Khaki', hex: '#57534e', bgClass: 'bg-stone-600' },
      { name: 'Pure Stealth Black', hex: '#0f172a', bgClass: 'bg-slate-900' }
    ],
    sizes: ['UK 7.5', 'UK 8', 'UK 8.5', 'UK 9', 'UK 9.5', 'UK 10', 'UK 10.5', 'UK 11'],
    featuredImage: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=800&q=80',
    badge: 'Ground Lock',
    tagline: 'Low, flat, and wide triangular base for pure kinetic stability on barbell lifts.',
    description: 'Designed for the athlete who values bare ground feel. With only a 2mm heel-to-toe drop, it gives your feet an ultra-stable platform for Olympic squats, deadlifts, and kettlebell swings.',
    athleteReviewBySimeon: 'The TriBase triangular sole grips the rubber gym floor like glue. You feel grounded, centered, and fully capable of generating maximum hip drive.',
    keySpecs: [
      '2mm heel-to-toe offset for near-barefoot biomechanics',
      'Engineered mesh upper with strategic zoned overlays',
      'Full-length Micro G® foam midsole for cushioned response',
      'Reinforced toe bumper protects during burpees and push-ups'
    ],
    materials: 'Zoned Knit Upper / High-Abrasion Rubber',
    inStock: true
  },
  {
    id: 'ua-hovr-phantom-3-shoes',
    name: 'Under Armour HOVR™ Phantom 3 High-Energy Running Shoes',
    category: 'shoes_footwear',
    categoryLabel: 'Footwear & Shoes',
    priceNaira: 105000,
    originalPriceNaira: 120000,
    gender: "Unisex Athlete",
    colorways: [
      { name: 'Hyper Orange & White Flash', hex: '#ea580c', bgClass: 'bg-orange-600' },
      { name: 'Jet Black / Radiant Amber', hex: '#d97706', bgClass: 'bg-amber-600' },
      { name: 'Platinum Grey', hex: '#94a3b8', bgClass: 'bg-slate-400' }
    ],
    sizes: ['UK 6.5', 'UK 7', 'UK 8', 'UK 8.5', 'UK 9', 'UK 10', 'UK 10.5', 'UK 11'],
    featuredImage: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=800&q=80',
    badge: 'Bounce & Energy',
    tagline: 'Zero-gravity feel with ultra-plush collar wrap for sprint cardio and street running.',
    description: 'When it is time for treadmill sprints, HIIT intervals, or city road miles, the HOVR Phantom 3 provides cloud-like energy return with a knit sock-like collar.',
    athleteReviewBySimeon: 'These are the most comfortable sneakers I own for all-day gym coaching, road running, and travel. You step into them and your feet immediately feel energized.',
    keySpecs: [
      'Responsive UA HOVR™ cushioning eliminates impact on knee joints',
      'Soft, stretchy UA IntelliKnit upper for breathable, second-skin fit',
      'Molded midfoot panel for added structure and plush interior cushioning',
      'Ultra-breathable SpeedForm® 2.0 sockliner provides softer underfoot support'
    ],
    materials: 'IntelliKnit Textile / Energy Webbed Midsole',
    inStock: true
  },
  {
    id: 'ua-launch-elite-shorts',
    name: 'Under Armour Launch Elite 7" 2-in-1 Compression Gym Shorts',
    category: 'shorts_pants',
    categoryLabel: 'Shorts & Pants',
    priceNaira: 38000,
    originalPriceNaira: 44000,
    gender: "Men's Athletic",
    colorways: [
      { name: 'Iron Black / Orange Liner', hex: '#ea580c', bgClass: 'bg-orange-600' },
      { name: 'Charcoal Grey', hex: '#334155', bgClass: 'bg-slate-700' },
      { name: 'Army Olive Green', hex: '#3f6212', bgClass: 'bg-lime-800' }
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    featuredImage: 'https://images.unsplash.com/photo-1591195853828-11db59a44f6b?auto=format&fit=crop&w=800&q=80',
    badge: 'Best Seller',
    tagline: 'Built-in compressive liner stops quad friction while exterior 4-way stretch moves freely.',
    description: 'The ultimate 2-in-1 workout shorts. The inner Iso-Chill compression shorts eliminate chafing during heavy squats and sprints, while the lightweight woven outer shell stays breathable.',
    athleteReviewBySimeon: 'No athlete likes thigh friction during cardio or deep lunges. This 2-in-1 keeps everything snug and compressed, with a secure phone pocket inside the liner that never bounces.',
    keySpecs: [
      'Ultralight, stretch-woven fabric for totally unrestricted movement',
      'Built-in Iso-Chill compression short liner disperses body heat',
      'Center-back expandable Speedpocket is water-resistant & holds phone safely',
      '4-way stretch material moves better in every direction'
    ],
    materials: 'Outer: 100% Polyester / Liner: 84% Nylon, 16% Elastane',
    inStock: true
  },
  {
    id: 'ua-unstoppable-cargo-pants',
    name: 'Under Armour Unstoppable Tapered Athlete Cargo Pants',
    category: 'shorts_pants',
    categoryLabel: 'Shorts & Pants',
    priceNaira: 48000,
    originalPriceNaira: 56000,
    gender: "Unisex Athlete",
    colorways: [
      { name: 'Stealth Black', hex: '#09090b', bgClass: 'bg-zinc-950' },
      { name: 'Graphite Grey', hex: '#52525b', bgClass: 'bg-zinc-600' },
      { name: 'Desert Sand', hex: '#d4d4d8', bgClass: 'bg-zinc-300' }
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    featuredImage: 'https://images.unsplash.com/photo-1552902865-b72c031ac5ea?auto=format&fit=crop&w=800&q=80',
    badge: 'Street to Gym',
    tagline: 'Water-repellent stretch woven pants with tapered ankles for sleek athletic physique.',
    description: 'If you’ve got developed quads and calves, standard jeans do not fit. The UA Unstoppable Cargo is tailored specifically for athletic physiques with room in the thighs and a sleek taper at the ankles.',
    athleteReviewBySimeon: 'I wear these when walking into the gym, on flights, and for casual lifestyle shoots. The stretch woven fabric is indestructible and repels water droplets in Lagos rain.',
    keySpecs: [
      'UA Storm technology repels water without sacrificing breathability',
      'Stretch-woven fabric is tough but lightweight',
      'Encased elastic waistband with internal drawcord',
      'Secure, zip hand pockets and snap-closure cargo pockets'
    ],
    materials: '87% Polyester / 13% Elastane UA Storm Weave',
    inStock: true
  },
  {
    id: 'ua-rival-fleece-hoodie',
    name: 'Under Armour Rival Fleece Heavyweight Athlete Gym Hoodie',
    category: 'hoodies_outerwear',
    categoryLabel: 'Hoodies & Sweats',
    priceNaira: 42000,
    originalPriceNaira: 49000,
    gender: "Unisex Athlete",
    colorways: [
      { name: 'Simeon Fiery Orange', hex: '#ea580c', bgClass: 'bg-orange-600' },
      { name: 'Pitch Black', hex: '#18181b', bgClass: 'bg-zinc-900' },
      { name: 'Heather Grey', hex: '#a1a1aa', bgClass: 'bg-zinc-400' }
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    featuredImage: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=800&q=80',
    badge: 'Pump Cover',
    tagline: 'Ultra-soft, mid-weight cotton-blend fleece with brushed interior for extra warmth.',
    description: 'The classic heavyweight pump cover. Keep your muscles warm and joints lubricated during your initial warm-up sets, then shed it off to reveal your stage-ready physique.',
    athleteReviewBySimeon: 'Warm muscles lift heavier and don’t tear. I keep my Rival Fleece on until I finish my first two heavy working sets. It has the perfect boxy gym drop fit.',
    keySpecs: [
      'Raglan sleeves accentuate upper chest and trap width',
      'Front kangaroo pocket with double-stitched durability',
      'Ribbed cuffs and bottom hem keep body heat sealed',
      'Brushed fleece interior feels like luxury against skin'
    ],
    materials: '80% Cotton / 20% Polyester Heavyweight Fleece',
    inStock: true
  },
  {
    id: 'ua-women-heatgear-set',
    name: 'Under Armour Women’s HeatGear® Ankle Leggings & Mid Bra Set',
    category: 'shorts_pants',
    categoryLabel: 'Women’s Athletic',
    priceNaira: 54000,
    originalPriceNaira: 62000,
    gender: "Women's Athletic",
    colorways: [
      { name: 'Sunset Terracotta Orange', hex: '#ea580c', bgClass: 'bg-orange-600' },
      { name: 'Midnight Onyx', hex: '#0f172a', bgClass: 'bg-slate-900' },
      { name: 'Rosewood Mauve', hex: '#9d174d', bgClass: 'bg-pink-800' }
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    featuredImage: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=800&q=80',
    badge: 'Squad Favorite',
    tagline: 'High-waisted non-slip waistband with medium-impact compressive sports bra.',
    description: 'Engineered for women who train with intense commitment. 100% squat-proof opacity, zero roll-down waistband, and moisture-wicking compression that keeps you supported.',
    athleteReviewBySimeon: 'Curated for the female members of Simeon Fitness VIP Squad. Completely squat-proof, buttery soft, and holds its shape through hundreds of wash cycles.',
    keySpecs: [
      'High-rise no-slip waistband stays put through every burpee and squat',
      'Super-light HeatGear® fabric delivers superior coverage without weighing you down',
      'Side drop-in pocket fits iPhone 15 Pro Max snugly',
      'Medium-support sports bra with removable breathable cups'
    ],
    materials: '87% Polyester / 13% Elastane Squat-Proof Knit',
    inStock: true
  },
  {
    id: 'ua-blitzing-cap-set',
    name: 'Under Armour Blitzing 3.0 Curved Brim Cap & Wristband Set',
    category: 'gym_accessories',
    categoryLabel: 'Accessories',
    priceNaira: 19500,
    originalPriceNaira: 24000,
    gender: "Unisex Athlete",
    colorways: [
      { name: 'Simeon Orange Accent / Black', hex: '#ea580c', bgClass: 'bg-orange-600' },
      { name: 'Triple Pitch Black', hex: '#09090b', bgClass: 'bg-zinc-950' },
      { name: 'Chalk White', hex: '#f8fafc', bgClass: 'bg-slate-100' }
    ],
    sizes: ['M/L Flexible Stretch Fit', 'L/XL Stretch Fit'],
    featuredImage: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=800&q=80',
    badge: 'Gym Essentials',
    tagline: 'Pre-curved visor with built-in HeatGear sweatband to keep sweat out of your eyes.',
    description: 'Keeps your eyes locked on the barbell and sweat off your brow. Comes paired with heavy-duty Under Armour elastic wrist wraps for joint support during heavy bench and overhead presses.',
    athleteReviewBySimeon: 'The Blitzing cap blocks out distractions and overhead gym glare. Put your brim down, plug in your Bluetooth smart glasses, and lock into the zone.',
    keySpecs: [
      'Microthread fabric uses re-engineered fibers designed for superior stretch & breathability',
      'Foam front panel backing for added comfort',
      'Embroidered Under Armour front icon',
      'Includes dual elastic 3-inch wrist sweatbands'
    ],
    materials: '100% Polyester Performance Microthread',
    inStock: true
  }
];
