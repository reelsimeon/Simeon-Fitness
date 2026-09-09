import { FitnessTip } from '../types';

export const FITNESS_TIPS: FitnessTip[] = [
  // NIGERIAN LIVING & DIET
  {
    id: 'tip-1',
    title: 'Master the "Half-Plate Veggie" Swallow Rule',
    category: 'nigerian_living',
    summary: 'You do not have to quit swallow (eba, amala, semo, pounded yam) to lose fat or build a lean physique.',
    detailedAdvice: 'The major challenge with Nigerian swallow meals is portion skew. Many people take a giant mound of eba or pounded yam with a small pool of oil-laden soup. Flip the ratio: make your soup (like Efo Riro, Afang, or Edikaikong prepared with moderate palm oil) 50-60% of the plate, and keep the swallow portion to the size of your fist.',
    actionItem: 'Tonight, measure your swallow to the size of your clenched fist, and double the leafy vegetable content.',
    nigerianContext: 'Local leafy greens like Ugwu, Shoko, Tete, and Waterleaf are packed with fiber, potassium, and vitamins that slow glucose absorption.',
    tags: ['Swallow', 'Portion Control', 'Efo Riro', 'Weight Management'],
    isFeatured: true
  },
  {
    id: 'tip-2',
    title: 'Hydration in Tropical Nigerian Heat',
    category: 'hydration',
    summary: 'The Nigerian climate drains moisture and electrolytes faster than you realize.',
    detailedAdvice: 'Between intense sunlight, warm humid air in coastal regions like Lagos/Port Harcourt, and dry Harmattan winds in the North, mild dehydration creeps in easily. Mild dehydration causes fatigue, brain fog, headaches, and phantom hunger (where your brain confuses thirst for food cravings).',
    actionItem: 'Drink one full 500ml glass of water immediately upon waking before taking tea or coffee, and carry a reusable water bottle wherever you go.',
    nigerianContext: 'During dry seasons, aim for at least 3 liters of water daily. Squeeze a fresh lime or add cucumber slices for natural refreshment.',
    tags: ['Water', 'Electrolytes', 'Heat Safety', 'Energy'],
    isFeatured: true
  },
  {
    id: 'tip-3',
    title: 'Moi-Moi & Boiled Eggs: The Budget Lean Protein Kings',
    category: 'nutrition',
    summary: 'You do not need expensive imported protein shakes to build lean muscle and burn fat in Nigeria.',
    detailedAdvice: 'Steamed bean pudding (Moi-Moi) without excessive oil, boiled eggs, crayfish, and local fish like Mackerel (Titus) or Catfish provide premier amino acid profiles. Protein boosts satiety, repairs muscle tissue after home workouts, and elevates resting metabolic rate through the thermic effect of food.',
    actionItem: 'Add 2 boiled eggs or a wrap of warm moi-moi to your breakfast or lunch today instead of pastries or meat pies.',
    nigerianContext: 'Moi-Moi wrapped in natural leaves (Ewe eran) even retains natural flavor and avoids microplastics from boiling in nylon.',
    tags: ['Protein', 'Beans', 'Eggs', 'Muscle Building']
  },
  {
    id: 'tip-4',
    title: 'Beating Lagos & Commuter Traffic Stiffness',
    category: 'workout',
    summary: 'Long hours sitting in Danfo, BRT, or gridlock tighten your hip flexors and compress your lumbar spine.',
    detailedAdvice: 'Prolonged sitting shortens your hip flexors, deactivates your gluteal muscles (glute amnesia), and stresses your lower back. Consistent micro-movement resets your posture and revives blood circulation.',
    actionItem: 'As soon as you arrive at home or the office, do 15 deep bodyweight glute bridges and a 60-second standing quad stretch.',
    nigerianContext: 'Sitting for 2-3 hours in daily traffic causes chronic back ache. Regular evening stretches prevent chronic disc compression.',
    tags: ['Posture', 'Commute', 'Stretching', 'Back Health']
  },
  {
    id: 'tip-5',
    title: 'Bust the Myth: "Big Belly is a Sign of Good Living"',
    category: 'mythbusters',
    summary: 'Cultural complacency around visceral belly fat conceals serious cardiovascular and metabolic dangers.',
    detailedAdvice: 'In many Nigerian circles, gaining a protruded stomach after marriage or promotion is jokingly hailed as "enjoyment" or "good living". Medically, visceral belly fat surrounds your vital internal organs (liver, pancreas, intestines), dramatically raising the risk of hypertension, type-2 diabetes, and fatty liver disease.',
    actionItem: 'Measure your waistline at the navel. For men, aim below 94cm (37in); for women, aim below 80cm (31.5in).',
    nigerianContext: 'Replacing sweet carbonated soft drinks (minerals) with chilled water or unsweetened hibiscus (zobo) drops liquid sugar drastically.',
    tags: ['Visceral Fat', 'Belly Fat', 'Hypertension', 'Longevity']
  },
  {
    id: 'tip-6',
    title: 'The 10-Minute Morning "Generator-Free" Workout',
    category: 'workout',
    summary: 'No power? No gym membership? You do not need any equipment to spark your metabolism.',
    detailedAdvice: 'Bodyweight calisthenics—such as squats, push-ups, mountain climbers, and jumping jacks—trigger high oxygen consumption and insulin sensitivity. Doing them first thing in the morning raises your endorphin levels and primes your focus for the entire workday.',
    actionItem: 'Do 3 rounds: 15 bodyweight squats, 10 push-ups (or knee push-ups), and 30 seconds of high knees.',
    nigerianContext: 'Even if the power is out or the generator is off, 10 square feet in your bedroom is all you need for an energizing sweat session.',
    tags: ['Home Workout', 'Calisthenics', 'No Equipment', 'Morning Routine'],
    isFeatured: true
  },
  {
    id: 'tip-7',
    title: 'Tame the Palm Oil & Vegetable Oil Pour',
    category: 'nutrition',
    summary: 'Red palm oil has wonderful Vitamin A and antioxidants, but free-pouring adds hundreds of hidden calories.',
    detailedAdvice: 'One single tablespoon of cooking oil contains 120 calories of pure fat. When cooking soups like Ogbono, Egusi, or stew, free-pouring directly from the bottle often adds 4 to 6 extra tablespoons per serving (nearly 600 unneeded calories).',
    actionItem: 'Use a tablespoon to measure oil instead of pouring straight from the bottle or jug into the pot.',
    nigerianContext: 'Traditional Egusi seeds naturally release rich oils when cooked, so you actually need far less added oil than recipes historically call for.',
    tags: ['Oil Control', 'Cooking Tips', 'Egusi', 'Weight Loss']
  },
  {
    id: 'tip-8',
    title: 'Brisk Walking: Nigeria’s Most Underrated Fat Burner',
    category: 'workout',
    summary: 'You do not need grueling marathon running to shred fat and strengthen your heart.',
    detailedAdvice: 'Zone 2 low-intensity steady-state (LISS) cardio, such as brisk walking for 30 to 45 minutes, burns fatty acids as primary fuel without excessively raising cortisol or spiking insatiable appetite afterwards.',
    actionItem: 'Target 7,000 to 10,000 steps daily. Walk in your estate, inside your compound, or take the stairs at work.',
    nigerianContext: 'Take safe morning walks in your neighborhood between 6:00 AM and 7:00 AM before the equatorial sun gets blistering.',
    tags: ['Walking', 'Steps', 'Zone 2 Cardio', 'Heart Health']
  },
  {
    id: 'tip-9',
    title: 'Unsweetened Zobo: The Nigerian Super Antioxidant',
    category: 'nutrition',
    summary: 'Natural hibiscus calyces brew a potent heart-protecting elixir when you cut out artificial refined sugar.',
    detailedAdvice: 'Hibiscus sabdariffa (Zobo) contains powerful anthocyanins, polyphenols, and vitamin C that clinically assist in lowering blood pressure and reducing oxidative stress. The downfall occurs when people dump cups of refined sugar or artificial flavored syrups into it.',
    actionItem: 'Brew your Zobo using grated fresh ginger, cloves (kanafuru), and sweeten naturally with blended pineapple rind or a touch of honey.',
    nigerianContext: 'Chilled ginger-infused zobo is vastly cheaper than commercial sodas and provides clean cellular hydration.',
    tags: ['Zobo', 'Antioxidants', 'Blood Pressure', 'Natural Drinks']
  },
  {
    id: 'tip-10',
    title: 'Sleep Hygiene in Humid & Noisy Environments',
    category: 'sleep_recovery',
    summary: 'Deep sleep is where fat loss and muscle recovery happen; protect your rest from heat and noise.',
    detailedAdvice: 'Sleep deprivation spikes ghrelin (the hunger hormone) and suppresses leptin (the satiety hormone), making you crave refined carbohydrates and sweet snacks the next day. It also spikes cortisol, storing stubborn lower abdominal fat.',
    actionItem: 'Put screens away 30 minutes before sleep, optimize cross-ventilation, and aim for 7 to 8 hours of uninterrupted rest.',
    nigerianContext: 'If generator noise or street sounds are prevalent, try foam earplugs or a gentle battery-operated fan for continuous white noise.',
    tags: ['Sleep', 'Cortisol', 'Recovery', 'Hormones']
  },
  {
    id: 'tip-11',
    title: 'Tiger Nuts (Aya / Ofio): Nature’s Fiber Snack',
    category: 'nutrition',
    summary: 'Swap packaged biscuits and chin-chin for mineral-rich whole tiger nuts.',
    detailedAdvice: 'Tiger nuts are prebiotic tubers rich in resistant starch, magnesium, and healthy monounsaturated fats. Resistant starch feeds beneficial gut bacteria, stabilizing blood sugar and promoting prolonged fullness.',
    actionItem: 'Keep a small handful of fresh or dried tiger nuts at your workspace for 3:00 PM cravings instead of pastries.',
    nigerianContext: 'Available widely on Nigerian streets from street carts, fresh tiger nuts paired with a few dates (dabino) form an energizing clean snack.',
    tags: ['Tiger Nuts', 'Snacks', 'Gut Health', 'Fiber']
  },
  {
    id: 'tip-12',
    title: 'Consistency Beats Intensity Every Single Time',
    category: 'mindset',
    summary: 'A 15-minute daily workout you actually do beats a 2-hour workout you only do once a month.',
    detailedAdvice: 'Fitness is not a seasonal event; it is an identity. People often burn out by trying to overhaul everything overnight—drastic fasting, impossible workout regimens, giving up all local foods. Gradual micro-habits compound into life-changing physical transformation.',
    actionItem: 'Commit to just 15 minutes of physical movement today. Even if tired, show up for those 15 minutes.',
    nigerianContext: 'Do not wait for "when things get less busy". Nigerian life is always fast-paced; carve out your fitness non-negotiables.',
    tags: ['Consistency', 'Habits', 'Discipline', 'Mindset']
  },
  {
    id: 'tip-13',
    title: 'Bust the Myth: "Sweating More in Nylon / Thick Tracksuits Burns Fat"',
    category: 'mythbusters',
    summary: 'Sweat is your body’s cooling mechanism, not melted body fat.',
    detailedAdvice: 'Exercising in black nylon bags or heavy jackets in the Nigerian heat only dehydrates you, causing acute loss of water and dangerous elevation of core body temperature (heat exhaustion). Fat is oxidized via respiration when you exhale carbon dioxide, not through sweat glands.',
    actionItem: 'Wear breathable, lightweight cotton or dry-fit athletic clothes during workouts and drink water between sets.',
    nigerianContext: 'Avoid the dangerous trend of wrapping nylon around your belly during exercise. It does not burn belly fat and can cause skin rashes and heatstroke.',
    tags: ['Myth', 'Sweat', 'Heat Exhaustion', 'Fat Loss']
  },
  {
    id: 'tip-14',
    title: 'Plantain Wisdom: Boiled Unripe vs Fried Dodo',
    category: 'nutrition',
    summary: 'How you prepare plantain determines whether it stabilizes your energy or spikes your calorie intake.',
    detailedAdvice: 'Unripe green plantain is rich in iron, potassium, and slow-digesting resistant starch with a low glycemic index, making it exceptional for diabetics and weight management. Fried ripe plantain (dodo), while delicious, absorbs substantial oil and sugar.',
    actionItem: 'Boil unripe or semi-ripe plantain with a hearty vegetable soup and fish twice this week instead of deep-fried dodo.',
    nigerianContext: 'Boiled plantain paired with spiced egg sauce or peppered mackerel is filling, nutrient-dense, and keeps you fueled for hours.',
    tags: ['Plantain', 'Glycemic Index', 'Dodo', 'Healthy Cooking']
  },
  {
    id: 'tip-15',
    title: 'Desk Posture: The "Chin Tuck & Shoulder Roll"',
    category: 'workout',
    summary: 'Counteract the "tech-neck" hunch from hours of laptops, smartphones, and driving.',
    detailedAdvice: 'Looking down at phones tilts the cervical spine at an angle that places up to 27kg of strain on the neck muscles. Over months, this causes tension headaches, shoulder knots, and rounded upper back posture.',
    actionItem: 'Every 60 minutes, pull your chin straight back as if making a double chin, hold for 5 seconds, and roll your shoulders backward 10 times.',
    nigerianContext: 'Do this whenever you are caught in static traffic or sitting at your office workstation.',
    tags: ['Posture', 'Neck Pain', 'Ergonomics', 'Mobility']
  },
  {
    id: 'tip-16',
    title: 'Harmattan Season Respiratory & Skin Care',
    category: 'hydration',
    summary: 'Cold dry desert dust demands heightened internal hydration and antioxidant defense.',
    detailedAdvice: 'During Harmattan, the dry Sahara winds strip mucosal linings in your nasal passages and throat, increasing vulnerability to dust allergies and respiratory infections. Dehydration also causes cracked lips and dry skin.',
    actionItem: 'Drink warm water with ginger and lemon in the morning, use pure shea butter (ori) on your skin, and stay hydrated throughout the day.',
    nigerianContext: 'Pure unrefined Nigerian shea butter (Ori / Okwuma) locks in moisture naturally without irritating chemicals.',
    tags: ['Harmattan', 'Hydration', 'Shea Butter', 'Immunity']
  },
  {
    id: 'tip-17',
    title: 'Bust the Myth: "Lifting Heavy Weights Makes Women Look Bulky"',
    category: 'mythbusters',
    summary: 'Resistance training creates a toned, sculpted physique, burns fat 24/7, and preserves bone density.',
    detailedAdvice: 'Women possess only a small fraction of the testosterone levels that men have, making it biologically impossible to get accidentally "huge" without specialized hormones. Weight training tightens the waist, strengthens the glutes, tones arms, and elevates bone density.',
    actionItem: 'Include resistance movements (squats, lunges, push-ups, or dumbbell presses) at least 3 times a week.',
    nigerianContext: 'Encourage sisters, mothers, and friends: weight training keeps joints strong and wards off osteoporosis as we age.',
    tags: ['Women Fitness', 'Strength', 'Toning', 'Bone Density']
  },
  {
    id: 'tip-18',
    title: 'The Power of Garden Egg & Peanut Paste',
    category: 'nutrition',
    summary: 'An authentic Nigerian traditional delicacy that delivers clean fiber and healthy fats.',
    detailedAdvice: 'Garden eggs (anwoma / igba) have near-zero calories, high water content, and soluble fiber that reduces blood cholesterol. Pairing it with a teaspoon of pure groundnut (peanut) paste gives healthy monounsaturated fats and satiety.',
    actionItem: 'Serve garden eggs with groundnut paste as a nutritious evening or mid-day snack.',
    nigerianContext: 'Garden eggs are abundant and very affordable in local Nigerian markets year-round.',
    tags: ['Garden Egg', 'Fiber', 'Low Calorie', 'Snacks']
  },
  {
    id: 'tip-19',
    title: 'The 20-Minute Post-Meal Walk',
    category: 'workout',
    summary: 'A short, gentle stroll after eating significantly blunts post-prandial blood sugar spikes.',
    detailedAdvice: 'When you take a light 15-20 minute stroll after a heavy lunch or dinner, your skeletal muscle contractions draw glucose directly out of your bloodstream without requiring excessive insulin secretion.',
    actionItem: 'After eating dinner, stroll around your compound or neighborhood for 15 minutes before sitting on the couch.',
    nigerianContext: 'A great habit after Sunday family meals or evening dinner to aid digestion and avoid acid reflux.',
    tags: ['Blood Sugar', 'Digestion', 'Walking', 'Metabolism']
  },
  {
    id: 'tip-20',
    title: 'Mental Fitness: Managing Nigeria Daily Stress',
    category: 'mindset',
    summary: 'Chronic daily tension elevates cortisol and drains your mental stamina; practice intentional decompression.',
    detailedAdvice: 'Navigating economic pressure, road traffic, and busy schedules keeps the sympathetic nervous system on high alert. Chronic cortisol causes belly fat storage, brain fog, and short temper. 5 minutes of rhythmic box breathing resets your nervous system.',
    actionItem: 'Breathe in for 4 seconds, hold for 4 seconds, exhale for 4 seconds, hold empty for 4 seconds. Repeat 5 times.',
    nigerianContext: 'Take 5 deep breaths before reacting in high-stress traffic situations or demanding work deadlines.',
    tags: ['Stress', 'Box Breathing', 'Cortisol', 'Calm']
  },
  {
    id: 'tip-21',
    title: 'Prioritize Fish: Mackerel (Titus) Over Fatty Meats',
    category: 'nutrition',
    summary: 'Omega-3 fatty acids in fatty fish protect your heart against arterial plaque and lower triglycerides.',
    detailedAdvice: 'Popular Nigerian dishes often feature red meat with heavy fat cuts or fried tripe (shaki) which contain high saturated fats. Titus (mackerel), sardines, and croaker offer potent EPA and DHA omega-3s that fight systemic inflammation.',
    actionItem: 'Choose grilled, steamed, or pepper-soup Titus fish for your protein intake at least 3 times this week.',
    nigerianContext: 'Titus fish pepper soup with lots of scent leaf and ginger is soothing, low in calories, and heart-healthy.',
    tags: ['Fish', 'Omega-3', 'Heart Health', 'Titus']
  },
  {
    id: 'tip-22',
    title: 'Squats for Longevity and Knee Strength',
    category: 'workout',
    summary: 'Deep functional squats preserve hip mobility, knee cartilage, and independent mobility into old age.',
    detailedAdvice: 'The squat is a foundational human movement pattern. Practicing full range-of-motion bodyweight squats strengthens quadriceps, hamstrings, glutes, and stabilizes tendons around the patella.',
    actionItem: 'Perform 3 sets of 15 bodyweight squats, focusing on chest up, knees tracking over toes, and weight on mid-foot.',
    nigerianContext: 'Think of traditional village squatting postures: our ancestors possessed flexible hips and strong knees from natural movement.',
    tags: ['Squats', 'Mobility', 'Leg Strength', 'Knees']
  },
  {
    id: 'tip-23',
    title: 'Eat Without Screens to Prevent Overeating',
    category: 'mindset',
    summary: 'Scrolling TikTok or watching TV while eating delays the feeling of fullness by up to 20 minutes.',
    detailedAdvice: 'Mindless eating disrupts the leptin signaling loop between your stomach and brain. When distracted by your phone or television, you tend to chew less thoroughly and swallow substantially more food before registering fullness.',
    actionItem: 'Eat at least one meal today with your phone in another room or face down, savoring each mouthful.',
    nigerianContext: 'Chew your food thoroughly and appreciate the complex flavors of Nigerian spices and fresh ingredients.',
    tags: ['Mindful Eating', 'Portion Control', 'Satiety', 'Habits']
  },
  {
    id: 'tip-24',
    title: 'Bust the Myth: "Skipping Breakfast Automatically Burns Fat"',
    category: 'mythbusters',
    summary: 'Starving all morning only to binge on heavy carbs in the afternoon ruins your caloric balance.',
    detailedAdvice: 'Intermittent fasting works only if total daily calories are controlled. Many people skip breakfast, feel ravenous by 2:00 PM, and binge on greasy meat pies, pastries, and oversized lunches, ending up in a caloric surplus.',
    actionItem: 'If you are hungry in the morning, eat a balanced high-protein breakfast like boiled eggs, oats, or moi-moi.',
    nigerianContext: 'Listen to your body. A nourishing morning meal keeps blood sugar steady and prevents office junk-snacking.',
    tags: ['Breakfast', 'Intermittent Fasting', 'Metabolism', 'Myths']
  },
  {
    id: 'tip-25',
    title: 'Free Weight & Dumbbell Mastery: Controlled Eccentrics',
    category: 'workout',
    summary: 'The secret to fast muscle tone and injury-free joints is controlling the descent of the weight.',
    detailedAdvice: 'Many gym-goers throw weights upward using momentum and let them crash down. 60% of muscle fiber hypertrophy and tendon strengthening occurs during the lowering (eccentric) phase. Lower dumbbells or water jugs with a controlled 2 to 3 second cadence.',
    actionItem: 'On your next workout with dumbbells, count: "1-2-3" on the way down, pause for half a second, then press up.',
    nigerianContext: 'Whether using hex dumbbells at a local gym or water kegs at home in your compound, smooth control protects your joints from shocks.',
    tags: ['Dumbbells', 'Equipment', 'Muscle Building', 'Form']
  },
  {
    id: 'tip-26',
    title: 'Loop Resistance Bands: The Ultimate Portable Home Gym',
    category: 'workout',
    summary: 'Elastic bands deliver variable resistance that increases at peak contraction, bulletproofing shoulders and hips.',
    detailedAdvice: 'Unlike free weights where gravity pulls in only one direction, resistance bands challenge muscles through multiple planes of motion. They are lightweight, fit in any bag or backpack, and allow you to train effectively even during travel or power blackouts.',
    actionItem: 'Keep a medium loop band near your desk or bed. Perform 20 band pull-aparts every afternoon to reverse slouching.',
    nigerianContext: 'Anchor your band onto a burglar-proof window bar or door anchor for immediate chest presses and lat rows.',
    tags: ['Resistance Bands', 'Home Workout', 'Mobility', 'Equipment']
  }
];

export const CATEGORY_LABELS: Record<string, { label: string; icon: string; description: string }> = {
  all: { label: 'All Tips', icon: 'Sparkles', description: 'Complete library of daily health & fitness wisdom' },
  nigerian_living: { label: 'Naija Nutrition & Lifestyle', icon: 'UtensilsCrossed', description: 'Local foods, swallow wisdom, and climate-smart living' },
  nutrition: { label: 'Clean Nutrition & Protein', icon: 'Apple', description: 'Building muscle and shredding fat with wholesome foods' },
  workout: { label: 'Workouts & Movement', icon: 'Dumbbell', description: 'Home calisthenics, brisk walks, posture, and strength' },
  hydration: { label: 'Hydration & Heat Safety', icon: 'Droplets', description: 'Water balance in tropical heat and Harmattan' },
  sleep_recovery: { label: 'Sleep & Muscle Recovery', icon: 'Moon', description: 'Restorative rest, cortisol control, and injury prevention' },
  mindset: { label: 'Mindset & Daily Habits', icon: 'Brain', description: 'Consistency, stress management, and mental resilience' },
  mythbusters: { label: 'Myth Busters', icon: 'ShieldAlert', description: 'Debunking fitness fallacies with medical evidence' }
};

export const DAILY_CHALLENGES = [
  {
    id: 'c-1',
    title: 'The 2.5L Naija Hydration Quest',
    description: 'Drink 10 glasses (2.5 liters) of water today. Avoid all sugary carbonated sodas.',
    category: 'Hydration',
    targetCount: '10 Glasses'
  },
  {
    id: 'c-2',
    title: 'Fist-Sized Swallow & Double Veggies',
    description: 'Ensure your lunch or dinner swallow portion does not exceed your fist size, with generous leafy vegetables.',
    category: 'Nutrition',
    targetCount: '1 Meal'
  },
  {
    id: 'c-3',
    title: '30 Push-ups / Knee Push-ups',
    description: 'Break into 3 sets of 10 throughout the day. Build that chest, shoulder, and core strength.',
    category: 'Strength',
    targetCount: '30 Reps'
  },
  {
    id: 'c-4',
    title: '7,000 Brisk Steps',
    description: 'Get moving! Stroll in your compound or neighborhood or take the stairs at your workplace.',
    category: 'Cardio',
    targetCount: '7,000 Steps'
  },
  {
    id: 'c-5',
    title: 'No Added Sugar All Day',
    description: 'Opt for chilled natural water or unsweetened ginger zobo instead of energy drinks or soft drinks.',
    category: 'Clean Living',
    targetCount: 'Full Day'
  },
  {
    id: 'c-6',
    title: 'Morning 7-Minute Power Workout',
    description: 'Complete the Simeon Fitness 7-minute morning energizer before checking social media.',
    category: 'Routine',
    targetCount: '7 Minutes'
  }
];
