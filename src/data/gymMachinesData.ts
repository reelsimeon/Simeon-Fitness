import { FitnessMachine } from '../types';

export const GYM_MACHINES: FitnessMachine[] = [
  {
    id: 'cable_crossover',
    name: 'Cable Crossover / Dual Adjustable Pulley',
    category: 'Cable & Pulley',
    primaryMuscle: 'Pectoralis Major (Chest)',
    secondaryMuscles: ['Anterior Deltoids', 'Triceps', 'Core Stabilizers'],
    description: 'The premier functional cable station allowing 360-degree freedom of movement for flies, pressdowns, lateral raises, and woodchoppers.',
    setupInstructions: [
      'Set pulleys to shoulder height for mid-flies, or top notch for high-to-low decline flies.',
      'Select equal weight pin numbers on both towers.',
      'Take 1-2 steps forward into a stable staggered athletic stance.',
      'Maintain a slight 15-degree torso forward lean and soft bend in elbows.'
    ],
    proTips: [
      'Focus on bringing your elbows together rather than just your hands to maximize chest contraction.',
      'Hold the peak squeeze for a full 1-second pause on every single repetition.'
    ],
    safetyWarnings: [
      'Never let the weight stack freefall or slam at the top of the negative.',
      'Inspect carabiners before loading heavy resistance.'
    ],
    calorieBurnPerMin: 7.5,
    iconName: 'cable',
    sampleWeightOptionsKg: [5, 7.5, 10, 12.5, 15, 17.5, 20, 25, 30]
  },
  {
    id: 'leg_press_45',
    name: '45-Degree Incline Leg Press Machine',
    category: 'Plate Loaded',
    primaryMuscle: 'Quadriceps & Glutes',
    secondaryMuscles: ['Hamstrings', 'Adductors', 'Calves'],
    description: 'Heavy compound leg machine designed for safely loading massive lower body volume without spine compression.',
    setupInstructions: [
      'Sit with back and head firmly pressed against the contoured pad.',
      'Place feet shoulder-width apart in the center of the sled plate.',
      'Disengage the side safety handles once feet are braced.',
      'Lower the weight until knees reach a 90-degree angle without your lower back rounding off the seat.'
    ],
    proTips: [
      'High foot placement shifts focus to glutes and hamstrings; low placement emphasizes quads.',
      'DO NOT lock your knees out completely at the top of the press to protect your joints!'
    ],
    safetyWarnings: [
      'Always ensure safety stop pins are locked before loading or unloading Olympic 20kg plates.',
      'Never allow your hips to peel up off the backrest.'
    ],
    calorieBurnPerMin: 10.2,
    iconName: 'leg_press',
    sampleWeightOptionsKg: [40, 80, 120, 160, 200, 240, 280, 320]
  },
  {
    id: 'lat_pulldown',
    name: 'Lat Pulldown Station',
    category: 'Pin-Selectorized',
    primaryMuscle: 'Latissimus Dorsi (Lats / Back)',
    secondaryMuscles: ['Biceps Brachii', 'Rhomboids', 'Rear Deltoids', 'Forearms'],
    description: 'The staple vertical pulling machine for building Simeon-level V-taper wing width and upper back thickness.',
    setupInstructions: [
      'Adjust the thigh roller pads snug against your quads so your body is locked down.',
      'Grip the wide lat bar outside shoulder width with a pronated (overhand) grip.',
      'Keep your chest high and lean back approximately 10 degrees.',
      'Pull the bar down smoothly to your upper collarbone while driving elbows down and back.'
    ],
    proTips: [
      'Think of your hands as hooks; pull with your elbows to disengage overactive biceps.',
      'Let the weight stretch your lats all the way up at the top before starting the next rep.'
    ],
    safetyWarnings: [
      'Never pull the bar behind your neck; this causes extreme rotator cuff and cervical strain.',
      'Do not use excessive body swing to yank the stack.'
    ],
    calorieBurnPerMin: 7.8,
    iconName: 'lat_pulldown',
    sampleWeightOptionsKg: [25, 35, 45, 55, 65, 75, 85, 95]
  },
  {
    id: 'smith_machine',
    name: 'Commercial Smith Machine',
    category: 'Free Weight Rig',
    primaryMuscle: 'Quadriceps, Chest, or Shoulders (Multi-Exercise)',
    secondaryMuscles: ['Glutes', 'Triceps', 'Core'],
    description: 'Fixed-track guided barbell system with integrated safety lockout hooks, ideal for heavy squats, bench presses, and calf raises.',
    setupInstructions: [
      'Rotate the barbell off the lockout pins with a firm wrist twist.',
      'Set safety stopper stoppers at bottom range of motion.',
      'Position feet slightly forward of the bar for squats to optimize quad overload.',
      'Re-rack safely by twisting wrists forward into the nearest safety hook notch.'
    ],
    proTips: [
      'The fixed path lets you push closer to muscular failure without needing a spotter.',
      'Simeon uses this for controlled Incline Smith Presses to sculpt upper chest definition.'
    ],
    safetyWarnings: [
      'Always test the re-rack wrist rotation before adding heavy 20kg plates.',
      'Do not bypass the lower mechanical safety stop bolts.'
    ],
    calorieBurnPerMin: 8.8,
    iconName: 'smith_machine',
    sampleWeightOptionsKg: [20, 40, 60, 80, 100, 120, 140]
  },
  {
    id: 'seated_cable_row',
    name: 'Low Seated Cable Row',
    category: 'Pin-Selectorized',
    primaryMuscle: 'Mid-Back (Rhomboids & Trapezius)',
    secondaryMuscles: ['Lats', 'Erector Spinae', 'Biceps', 'Brachialis'],
    description: 'Horizontal pulling machine essential for mid-back thickness, shoulder health, and upright posture.',
    setupInstructions: [
      'Sit upright on the bench with feet resting against the footrests, knees slightly bent.',
      'Grasp the close-grip V-handle and push back into starting position with upright torso.',
      'Pull the handle into your lower abdomen while squeezing your shoulder blades together.',
      'Control the forward return without collapsing your spine into flexion.'
    ],
    proTips: [
      'Do not rock back and forth excessively; maintain an erect spine and isolate the scapular retraction.',
      'Drive your chest proud into the air as the handles touch your ribcage.'
    ],
    safetyWarnings: [
      'Never round your lower back under load when picking up the handle from the floor.'
    ],
    calorieBurnPerMin: 7.6,
    iconName: 'cable_row',
    sampleWeightOptionsKg: [30, 40, 50, 60, 70, 80, 90]
  },
  {
    id: 'pec_deck_fly',
    name: 'Pec Deck / Rear Delt Fly Machine',
    category: 'Pin-Selectorized',
    primaryMuscle: 'Pectoralis Major & Posterior Deltoids',
    secondaryMuscles: ['Anterior Deltoids', 'Rotator Cuff'],
    description: 'Dual-function machine isolating chest adduction or rear deltoid horizontal abduction with consistent torque curve.',
    setupInstructions: [
      'Adjust seat height so handles are parallel to the mid-chest level.',
      'Adjust lever arms backward for chest fly or forward for rear delt fly.',
      'Grip handles lightly, keeping elbows at shoulder level with a slight fixed bend.',
      'Sweep arms inward in a wide arc until chest contracts firmly.'
    ],
    proTips: [
      'Imagine hugging a huge baobab tree on the inward contraction phase.',
      'Slow down the eccentric negative to 3 full seconds for insane pump.'
    ],
    safetyWarnings: [
      'Do not allow the handles to over-extend past your shoulder joint plane in the stretch.'
    ],
    calorieBurnPerMin: 6.8,
    iconName: 'pec_deck',
    sampleWeightOptionsKg: [20, 30, 40, 50, 60, 70, 80]
  },
  {
    id: 'chest_press_machine',
    name: 'Converging Seated Chest Press',
    category: 'Pin-Selectorized',
    primaryMuscle: 'Chest (Pectorals)',
    secondaryMuscles: ['Triceps', 'Front Delts'],
    description: 'Ergonomically guided pressing machine with converging motion to mimic natural dumbbell mechanics.',
    setupInstructions: [
      'Adjust seat height so horizontal grip handles line up directly with your lower nipples.',
      'Press foot assist lever if equipped to bring handles forward before gripping.',
      'Press forward powerfully without locking your elbows.',
      'Lower smoothly until your chest feels a deep, comfortable stretch.'
    ],
    proTips: [
      'Retract and depress your scapulae into the pad to keep tension off the front shoulder joint.'
    ],
    safetyWarnings: [
      'Avoid bouncing off the bottom pin stops.'
    ],
    calorieBurnPerMin: 8.0,
    iconName: 'chest_press',
    sampleWeightOptionsKg: [25, 40, 55, 70, 85, 100]
  },
  {
    id: 'leg_extension_curl',
    name: 'Seated Leg Extension & Hamstring Curl',
    category: 'Pin-Selectorized',
    primaryMuscle: 'Quadriceps (Extension) / Hamstrings (Curl)',
    secondaryMuscles: ['Knee Stabilizers', 'Tibialis'],
    description: 'Direct knee extension and flexion isolation station for carving teardrop quads and full hamstring bellies.',
    setupInstructions: [
      'Align machine pivot axis directly with your knee joint line.',
      'Position the shin roller pad just above the ankle joint.',
      'Lock back pad so your spine is upright and knees rest naturally over the seat edge.',
      'Extend legs up until quads contract hard, holding for 1 count.'
    ],
    proTips: [
      'Keep your toes pointed straight or slightly pulled back (dorsiflexed) to ignite the VMO teardrop muscle.'
    ],
    safetyWarnings: [
      'Avoid violent kicking or snapping at the top of the movement.'
    ],
    calorieBurnPerMin: 6.5,
    iconName: 'leg_extension',
    sampleWeightOptionsKg: [20, 30, 40, 50, 60, 70, 80, 90]
  },
  {
    id: 'shoulder_press_machine',
    name: 'Overhead Shoulder Press Machine',
    category: 'Pin-Selectorized',
    primaryMuscle: 'Deltoids (Shoulders)',
    secondaryMuscles: ['Triceps', 'Upper Pectorals', 'Traps'],
    description: 'Safe overhead deltoid builder that minimizes spine shear forces while maximizing shoulder hypertrophy.',
    setupInstructions: [
      'Set seat height so handles sit just above collarbone level when seated.',
      'Brace feet on the ground and keep core engaged.',
      'Grip handles with neutral or overhand grip.',
      'Drive handles directly overhead without hyper-arching your lower back.'
    ],
    proTips: [
      'Do not shrug your traps up to your ears; keep shoulder blades packed down.'
    ],
    safetyWarnings: [
      'Never arch lower spine away from the backrest to push excessive weight.'
    ],
    calorieBurnPerMin: 7.2,
    iconName: 'shoulder_press',
    sampleWeightOptionsKg: [15, 25, 35, 45, 55, 65, 75]
  },
  {
    id: 'preacher_curl_machine',
    name: 'Seated Preacher Arm Curl Machine',
    category: 'Pin-Selectorized',
    primaryMuscle: 'Biceps Brachii (Short & Long Head)',
    secondaryMuscles: ['Brachialis', 'Forearm Flexors'],
    description: 'Stops momentum dead in its tracks to isolate peak biceps growth with zero swinging.',
    setupInstructions: [
      'Adjust seat so your armpits rest comfortably over the top bevel of the preacher pad.',
      'Place triceps flat across the padding with elbows aligned to the machine rotational axis.',
      'Grip the revolving handles with palms facing up.',
      'Curl the weight upward toward your forehead, squeezing hard at top.'
    ],
    proTips: [
      'Do not hyperextend your elbows at the bottom; stop 2 degrees before lockout to protect the bicep tendon.'
    ],
    safetyWarnings: [
      'Lower under strict control. The bottom stretch is where tendons are most vulnerable.'
    ],
    calorieBurnPerMin: 5.5,
    iconName: 'bicep_curl',
    sampleWeightOptionsKg: [15, 20, 25, 30, 35, 40, 50]
  },
  {
    id: 'treadmill_commercial',
    name: 'Commercial Incline Treadmill',
    category: 'Cardio',
    primaryMuscle: 'Cardiovascular System & Calves/Glutes',
    secondaryMuscles: ['Core', 'Hamstrings'],
    description: 'Variable speed and incline runner used for Coach Simeon fasted morning walks, interval sprints, and competition conditioning.',
    setupInstructions: [
      'Attach safety clip lanyard to waistband before starting the belt.',
      'Start straddling the side rails at low speed (2-3 km/h).',
      'Step onto belt and increase incline to 8-12% for joint-friendly fat burning.',
      'Maintain an upright posture without clutching the handrails.'
    ],
    proTips: [
      'Simeon’s Secret 12-3-30 Method: 12% Incline, 3.0 mph / 4.8 km/h speed, for 30 minutes! Torches fat while preserving leg muscle mass.'
    ],
    safetyWarnings: [
      'Always use the emergency stop key when doing maximum effort sprints.'
    ],
    calorieBurnPerMin: 11.5,
    iconName: 'treadmill',
    sampleWeightOptionsKg: [0]
  },
  {
    id: 'concept2_rower',
    name: 'Concept2 Indoor Rower',
    category: 'Cardio',
    primaryMuscle: 'Full Body (Legs, Back, Core, Arms)',
    secondaryMuscles: ['Heart & Lungs', 'Forearms'],
    description: 'Air-resistance flywheel rower delivering ferocious calorie expenditure and full-body kinetic chain recruitment.',
    setupInstructions: [
      'Strap feet securely with strap crossing the widest part of your shoe.',
      'Set damper lever to 4-6 for optimal air flywheel resistance.',
      'Sequence: Legs push first, hips swing back, arms pull handle into lower sternum.',
      'Return sequence: Arms extend first, hips hinge forward, knees bend back to catch.'
    ],
    proTips: [
      'Drive with your legs! 60% of rowing power comes from quads and hips, not arms.'
    ],
    safetyWarnings: [
      'Do not round lumbar spine at the catch position.'
    ],
    calorieBurnPerMin: 13.0,
    iconName: 'rower',
    sampleWeightOptionsKg: [0]
  }
];
