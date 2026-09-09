import { EquipmentItem } from '../types';
import dumbbellsImg from '../assets/images/dumbbells_equipment_1788605399879.jpg';
import bandsImg from '../assets/images/resistance_bands_gear_1788605412635.jpg';
import benchImg from '../assets/images/gym_bench_equipment_1788605424421.jpg';
import kettlebellImg from '../assets/images/kettlebell_jump_rope_1788605435221.jpg';

export { dumbbellsImg, bandsImg, benchImg, kettlebellImg };

export const FITNESS_EQUIPMENT: EquipmentItem[] = [
  {
    id: 'dumbbells-barbell',
    name: 'Hex Dumbbells & Barbell',
    category: 'Free Weights',
    image: dumbbellsImg,
    summary: 'The ultimate staple for muscle building, progressive overload, and joint-friendly compound movements.',
    bestFor: 'Hypertrophy (muscle building), bone density, full-body strength, and functional stability.',
    howToUseBasics: [
      'Warm up shoulders, wrists, and hips with bodyweight rotations for 3-5 minutes before picking up heavy weights.',
      'Always lift with a neutral spine — hinge at your hips, brace your core like preparing for a punch, and lift with your legs.',
      'Grip the center of the handle firmly to balance weight distribution evenly across your forearm and wrist.',
      'Control both the lifting (concentric) and lowering (eccentric) phase. Never let the weight drop freely.',
      'Breathe out as you exert force (push or pull), and breathe in as you lower the weight.'
    ],
    exercises: [
      {
        name: 'Goblet Squat',
        targetMuscles: 'Quadriceps, Glutes, Core',
        repsOrTime: '3 sets of 10-12 reps',
        howTo: 'Hold one dumbbell vertically against your chest with both hands under the top plate. Keep feet shoulder-width apart, sit back between your knees, and press firmly through your heels to stand up.',
        proFormTip: 'Keep your elbows inside your knees at the bottom of the squat to maintain an upright chest.'
      },
      {
        name: 'Dumbbell Romanian Deadlift (RDL)',
        targetMuscles: 'Hamstrings, Glutes, Lower Back',
        repsOrTime: '3 sets of 8-10 reps',
        howTo: 'Hold dumbbells in front of your thighs. Keeping a slight bend in your knees, push your hips backward as if touching a wall behind you until you feel a deep hamstring stretch, then drive hips forward.',
        proFormTip: 'Do not round your lower back. Keep the dumbbells grazing close to your shins throughout.'
      },
      {
        name: 'Dumbbell Overhead Shoulder Press',
        targetMuscles: 'Deltoids, Upper Chest, Triceps',
        repsOrTime: '3 sets of 8-10 reps',
        howTo: 'Bring weights to shoulder height with elbows angled at about 45 degrees. Press straight overhead until arms are extended, then lower slowly with control.',
        proFormTip: 'Squeeze your glutes and pull your ribs down so you do not arch your lower back.'
      },
      {
        name: 'Bent-Over Dumbbell Row',
        targetMuscles: 'Lats, Rhomboids, Biceps',
        repsOrTime: '3 sets of 10-12 reps',
        howTo: 'Hinge forward at a 45-degree angle with a flat back. Pull dumbbells towards your pockets, squeezing your shoulder blades together at the top, then lower smoothly.',
        proFormTip: 'Pull with your elbows rather than your wrists to maximize back activation.'
      }
    ],
    beginnerMistakes: [
      'Ego-lifting: Choosing weights too heavy, which causes swinging and momentum instead of true muscle contraction.',
      'Hyperextending wrists: Letting the wrists bend backwards under pressure, stressing the delicate tendons.',
      'Holding breath (Valsalva overuse): Risking dizziness in hot weather. Keep a steady breathing rhythm.'
    ],
    safetyTips: [
      'Always have a clear floor space free from slippers, children, or pets before beginning a set.',
      'If your grip fails, lower the weight in a controlled drop away from your toes.',
      'Start lighter than you think — master the movement pattern before adding weight.'
    ],
    nigerianHomeHack: 'No dumbbells at home? Fill two 5-litre or 10-litre water kegs (gallons) with water or dry sand. Use their sturdy built-in handles for rows, squats, and farmer carries!'
  },
  {
    id: 'resistance-bands',
    name: 'Heavy-Duty Resistance Loop Bands',
    category: 'Bands & Cables',
    image: bandsImg,
    summary: 'Versatile elastic tension bands that challenge muscles through variable resistance — great for home workouts and travel.',
    bestFor: 'Joint-friendly strength, glute activation, pull-up assistance, mobility, and high-rep muscle pumps.',
    howToUseBasics: [
      'Inspect bands before every session for small tears, nicks, or overstretching to prevent unexpected snapping.',
      'Anchor the band securely to a sturdy, immovable object (e.g. solid door frame with strap, burglar-proof bars, or under your feet).',
      'Maintain continuous tension: Never let the band go slack at the start or finish of a repetition.',
      'Control the recoil: The real muscle stimulus happens when you slowly resist the band pulling you back in.',
      'Combine multiple bands or step further away from the anchor to increase tension smoothly.'
    ],
    exercises: [
      {
        name: 'Band Pull-Aparts',
        targetMuscles: 'Rear Deltoids, Upper Back, Posture Muscles',
        repsOrTime: '3 sets of 15-20 reps',
        howTo: 'Hold the band with hands shoulder-width apart at chest level. Pull the band apart horizontally until it touches your sternum, pinching your shoulder blades, then return slowly.',
        proFormTip: 'Keep your shoulders down away from your ears to prevent neck strain.'
      },
      {
        name: 'Banded Squat & Lateral Monster Walk',
        targetMuscles: 'Gluteus Medius, Quads, Hips',
        repsOrTime: '3 sets of 12 steps each direction',
        howTo: 'Place a loop band just above your knees. Drop into a quarter squat and take slow, deliberate diagonal steps sideways against the resistance.',
        proFormTip: 'Never let your knees cave inward. Actively push outward against the band throughout.'
      },
      {
        name: 'Banded Seated Row',
        targetMuscles: 'Latissimus Dorsi, Biceps, Core',
        repsOrTime: '3 sets of 12-15 reps',
        howTo: 'Sit on the floor with legs extended. Loop the band around the soles of your shoes. Sit tall with chest proud and pull the handles/band to your ribs.',
        proFormTip: 'Keep your torso upright; avoid leaning back excessively as you row.'
      },
      {
        name: 'Assisted Pull-Up with Band',
        targetMuscles: 'Lats, Biceps, Forearms, Upper Back',
        repsOrTime: '3 sets of 6-8 reps',
        howTo: 'Loop a heavy resistance band over a pull-up bar. Place one foot or knee inside the loop for lift assistance, and perform full-range pull-ups.',
        proFormTip: 'Drive your elbows down towards your hips to pull your chin comfortably above the bar.'
      }
    ],
    beginnerMistakes: [
      'Snapping release: Allowing the band to yank your limbs back abruptly, risking tendon strain.',
      'Using an anchor with sharp edges: Wrapping bands around rough metal corners or splintered wood cuts the rubber.',
      'Using a band too heavy that ruins posture: If your form breaks, drop down a color/tension level.'
    ],
    safetyTips: [
      'Ensure footwear has good grip so the band does not slip from under your shoes towards your face.',
      'Store bands in a dry place away from direct hot Nigerian afternoon sunlight which degrades latex over time.'
    ],
    nigerianHomeHack: 'Hook your loop band safely onto a sturdy compound gate, window burglar-proofing bar, or bed frame to perform standing chest presses and lat pulldowns with zero gym machines!'
  },
  {
    id: 'adjustable-bench',
    name: 'Adjustable Multi-Angle Workout Bench',
    category: 'Benches & Racks',
    image: benchImg,
    summary: 'The centerpiece of upper-body pressing, seated support, and versatile incline/decline variations.',
    bestFor: 'Targeting specific chest angles (upper, mid, lower), seated shoulder presses, step-ups, and core support.',
    howToUseBasics: [
      'Verify the locking pin is securely clicked into place before sitting or lying down with weights.',
      'Position your 5 points of contact: head, upper back, lower back, and both feet planted firmly flat on the floor.',
      'Adjust angles intentionally: Flat (0°) for overall chest; Incline (30°-45°) for upper pecs; Incline (75°-90°) for shoulders.',
      'Maintain an arch in your upper chest by pinning shoulder blades back and down into the padding.'
    ],
    exercises: [
      {
        name: 'Incline Dumbbell Bench Press (30° Angle)',
        targetMuscles: 'Upper Pectorals, Anterior Deltoids, Triceps',
        repsOrTime: '3 sets of 8-10 reps',
        howTo: 'Lie back on a 30° inclined bench. Press dumbbells up over your upper chest, squeeze pecs together at the top, and lower until dumbbells align with your armpits.',
        proFormTip: 'Avoid excessive 60° incline where the front shoulders take over from your chest.'
      },
      {
        name: 'Bench Dumbbell Step-Up',
        targetMuscles: 'Glutes, Quads, Single-Leg Balance',
        repsOrTime: '3 sets of 8 reps per leg',
        howTo: 'Place one full foot on the flat bench. Drive through that front heel to stand up tall without jumping off the trailing foot.',
        proFormTip: 'Lower yourself under control for 2 full seconds rather than dropping down.'
      },
      {
        name: 'Chest-Supported Incline Row',
        targetMuscles: 'Rhomboids, Middle Traps, Rear Deltoids',
        repsOrTime: '3 sets of 10-12 reps',
        howTo: 'Lie facedown on a 45° incline bench with feet on the floor. Row dumbbells up without any lower back strain or swinging.',
        proFormTip: 'Great for anyone with lower back pain because the bench supports your entire torso weight.'
      },
      {
        name: 'Seated Dumbbell Shoulder Press',
        targetMuscles: 'Shoulders, Triceps',
        repsOrTime: '3 sets of 8-10 reps',
        howTo: 'Set bench to 80-85 degrees. Sit deep into the seat, plant feet firmly, and press dumbbells overhead in a smooth arc.',
        proFormTip: 'The back support prevents spinal arching and ensures 100% focused shoulder work.'
      }
    ],
    beginnerMistakes: [
      'Setting incline too steep for chest workouts: Above 45° turns into a shoulder press rather than a chest builder.',
      'Lifting feet off the ground: Reduces your base of support and invites tipping and lower back compensation.',
      'Bouncing weights off chest: Use muscle control, not momentum or spring rebounds.'
    ],
    safetyTips: [
      'Always clean sweat off the vinyl with a small towel to maintain grip and personal hygiene.',
      'Keep the bench on a level, non-slip surface.'
    ],
    nigerianHomeHack: 'No gym bench? Use a sturdy wooden living room stool, a firm bed edge, or two flat solid cement building blocks covered with a folded thick towel for your presses and step-ups!'
  },
  {
    id: 'kettlebell-jump-rope',
    name: 'Cast Iron Kettlebell & Speed Jump Rope',
    category: 'Conditioning & Agility',
    image: kettlebellImg,
    summary: 'High-octane conditioning duo for scorching calories, building cardiovascular stamina, and bulletproofing hips.',
    bestFor: 'Fat loss, athletic stamina, hip-hinge power, grip strength, and coordination.',
    howToUseBasics: [
      'Kettlebells move from the hips, not the arms: The power originates from explosive hip snap (glute squeeze).',
      'For jump rope, jump only 1 to 2 inches off the ground on the balls of your feet with knees softly bent.',
      'Rotate the rope with your wrists, not your entire arms or shoulders. Keep elbows tucked close to your ribs.',
      'Master the basic two-foot bounce before attempting double-unders or high knees.'
    ],
    exercises: [
      {
        name: 'Kettlebell Russian Swing',
        targetMuscles: 'Glutes, Hamstrings, Core, Shoulders',
        repsOrTime: '4 sets of 15-20 swings',
        howTo: 'Stand with feet wider than shoulder-width. Hike the kettlebell between your legs like a center in American football, then explosively snap your hips forward to propel the bell to chest height.',
        proFormTip: 'Your arms act only as ropes holding the weight; your hips and glutes do 90% of the work.'
      },
      {
        name: 'Kettlebell Goblet Carry (Farmer Walk)',
        targetMuscles: 'Forearms, Traps, Obliques, Core Stability',
        repsOrTime: '3 sets of 45-60 seconds walking',
        howTo: 'Hold the kettlebell firmly against your chest or carry one in each hand at your sides. Walk tall with shoulders back and steady, measured paces.',
        proFormTip: 'Resist leaning forward or sideways. Great for posture improvement and practical daily carry strength.'
      },
      {
        name: 'Speed Jump Rope Intervals',
        targetMuscles: 'Calves, Cardiovascular Engine, Agility',
        repsOrTime: '5 rounds of 45s jumping / 15s rest',
        howTo: 'Maintain an upright posture, eyes forward. Turn wrists rhythmically, keeping jumps light and silent.',
        proFormTip: 'Landing softly absorbs impact and protects knees and ankles from ground shock.'
      },
      {
        name: 'Single-Arm Kettlebell Clean & Press',
        targetMuscles: 'Total Body (Legs, Hips, Core, Shoulder)',
        repsOrTime: '3 sets of 6 reps per arm',
        howTo: 'Pull the kettlebell smoothly from the floor to the "rack" position at your collarbone, then dip slightly and press overhead.',
        proFormTip: 'Keep the bell close to your body like zipping up a jacket so it does not bang painfully into your wrist.'
      }
    ],
    beginnerMistakes: [
      'Squatting the swing: Squatting instead of hip-hinging reduces posterior chain activation.',
      'Jumping too high on the rope: Exhausts your calves prematurely and creates unnecessary joint stress.',
      'Letting the kettlebell pull the spine forward: Always keep lats engaged and chest proud.'
    ],
    safetyTips: [
      'Ensure minimum 2 meters clearance all around when swinging a kettlebell or skipping rope.',
      'Wear supportive sneakers with cushioned forefoot support, especially on concrete compound floors.'
    ],
    nigerianHomeHack: 'A plastic rope or thick electrical conduit wire cut to chest height serves as an awesome speed rope! For kettlebells, a heavy water container filled with wet sand makes an exceptional hip-hinge training tool.'
  }
];
