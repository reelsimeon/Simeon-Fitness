import { WorkoutRoutine } from '../types';

export const WORKOUT_ROUTINES: WorkoutRoutine[] = [
  {
    id: 'w-1',
    title: 'Naija Morning Power Energizer',
    description: 'No equipment, no generator needed. A 7-minute full-body calorie torch that fires up your metabolism and awakens your central nervous system.',
    durationMinutes: 7,
    level: 'Beginner',
    caloriesEstimate: 75,
    category: 'Morning Energy',
    exercises: [
      {
        id: 'e-1',
        name: 'High Knees & Arm Pumps',
        durationSeconds: 35,
        restSeconds: 15,
        instructions: 'Drive your knees upward towards hip level while pumping your arms with energy. Land softly on the balls of your feet.',
        focusArea: 'Cardio & Calves',
        tip: 'Keep your core braced and breathe rhythmically through your nose and mouth.'
      },
      {
        id: 'e-2',
        name: 'Bodyweight Prison Squats',
        durationSeconds: 40,
        restSeconds: 15,
        instructions: 'Feet shoulder-width apart, hands behind your head or together at your chest. Lower down until your thighs are parallel to the floor.',
        focusArea: 'Quadriceps, Glutes & Hamstrings',
        tip: 'Drive your knees out slightly and press through your heels.'
      },
      {
        id: 'e-3',
        name: 'Push-Ups (Floor or Incline)',
        durationSeconds: 35,
        restSeconds: 15,
        instructions: 'Lower your chest smoothly until it is 2 inches above the ground. If standard push-ups are tough, drop to your knees or use a sturdy chair.',
        focusArea: 'Chest, Shoulders & Triceps',
        tip: 'Keep your body in a dead-straight line like a wooden plank.'
      },
      {
        id: 'e-4',
        name: 'Mountain Climbers',
        durationSeconds: 35,
        restSeconds: 15,
        instructions: 'In a tall plank position, alternate driving your knees rapidly toward your chest without bouncing your hips high in the air.',
        focusArea: 'Core, Hip Flexors & Heart Rate',
        tip: 'Maintain shoulder stability directly over your palms.'
      },
      {
        id: 'e-5',
        name: 'Glute Bridge Holds & Pulses',
        durationSeconds: 40,
        restSeconds: 15,
        instructions: 'Lie on your back, knees bent, feet flat. Drive your hips to the ceiling, squeeze your glutes hard at the apex, and hold.',
        focusArea: 'Glutes & Posterior Chain',
        tip: 'Counteracts hours of sitting in traffic and chairs.'
      },
      {
        id: 'e-6',
        name: 'Shadow Boxing Jabs & Footwork',
        durationSeconds: 35,
        restSeconds: 15,
        instructions: 'Assume a boxing stance. Throw crisp, controlled jabs and crosses while staying light on your feet.',
        focusArea: 'Upper Body Agility & Cardio',
        tip: 'Exhale sharply with each punch to engage deep core muscles.'
      },
      {
        id: 'e-7',
        name: 'Forearm Plank Finisher',
        durationSeconds: 40,
        restSeconds: 10,
        instructions: 'Rest on your forearms, elbows under shoulders, glutes locked, abs drawn tight toward your spine.',
        focusArea: 'Entire Core & Mental Toughness',
        tip: 'Do not let your lower back sag; breathe slowly.'
      }
    ]
  },
  {
    id: 'w-2',
    title: 'Core & Flat Belly Sculptor',
    description: 'Target your transverse abdominis, obliques, and lower abdominal wall to pull your waist in and strengthen spine stability.',
    durationMinutes: 8,
    level: 'Intermediate',
    caloriesEstimate: 85,
    category: 'Core & Belly',
    exercises: [
      {
        id: 'e-201',
        name: 'Dead Bug Arm & Leg Extensions',
        durationSeconds: 40,
        restSeconds: 15,
        instructions: 'Lie on your back with arms raised and knees at 90 degrees. Lower opposite arm and leg slowly without arching your lower back.',
        focusArea: 'Deep Transverse Abdominis',
        tip: 'Press your lower back firmly into the floor throughout.'
      },
      {
        id: 'e-202',
        name: 'Bicycle Crunches',
        durationSeconds: 40,
        restSeconds: 15,
        instructions: 'Rotate your torso to bring opposite elbow to opposite knee. Smooth and controlled, not fast.',
        focusArea: 'Obliques & Rectus Abdominis',
        tip: 'Do not yank on your neck; lead with your shoulder blade.'
      },
      {
        id: 'e-203',
        name: 'Low Flutter Kicks',
        durationSeconds: 35,
        restSeconds: 15,
        instructions: 'Hands under your tailbone for support. Hover your legs 6 inches off the ground and alternate small up-and-down flutter kicks.',
        focusArea: 'Lower Abs & Hip Flexors',
        tip: 'Point your toes and keep core engaged tight.'
      },
      {
        id: 'e-204',
        name: 'Side Plank Reach (Right)',
        durationSeconds: 30,
        restSeconds: 10,
        instructions: 'Stack your feet or stagger them. Lift your hips into a side plank and reach your top arm toward the sky.',
        focusArea: 'Right Oblique & Quadratus Lumborum',
        tip: 'Keep your body in a straight diagonal plane.'
      },
      {
        id: 'e-205',
        name: 'Side Plank Reach (Left)',
        durationSeconds: 30,
        restSeconds: 15,
        instructions: 'Switch sides and hold your left side plank with hips elevated high.',
        focusArea: 'Left Oblique & Stability',
        tip: 'Engage your glutes and brace your abdomen.'
      },
      {
        id: 'e-206',
        name: 'Bird-Dog Extensions',
        durationSeconds: 40,
        restSeconds: 15,
        instructions: 'On all fours, extend opposite arm and leg simultaneously until parallel to floor. Hold for 2 seconds, return and alternate.',
        focusArea: 'Core Anti-Rotation & Spinal Erector',
        tip: 'Prevents and remedies lower back aches.'
      }
    ]
  },
  {
    id: 'w-3',
    title: 'Commuter De-Stressor & Mobility Reset',
    description: 'Designed specifically to relieve lower back pain, neck stiffness, and tight hips caused by long commutes, sitting, or stress.',
    durationMinutes: 6,
    level: 'Beginner',
    caloriesEstimate: 40,
    category: 'Mobility & Posture',
    exercises: [
      {
        id: 'e-301',
        name: 'Cat-Cow Spinal Waves',
        durationSeconds: 45,
        restSeconds: 15,
        instructions: 'On hands and knees: inhale and arch your back looking up gently (cow), then exhale and round your spine tucking chin to chest (cat).',
        focusArea: 'Full Spine & Thoracic Mobility',
        tip: 'Move with your breath gently and rhythmically.'
      },
      {
        id: 'e-302',
        name: 'Half-Kneeling Hip Flexor Stretch',
        durationSeconds: 45,
        restSeconds: 15,
        instructions: 'One knee on the ground, other foot forward. Tuck your pelvis underneath and lean slightly forward until you feel a deep stretch in the front hip.',
        focusArea: 'Psoas & Hip Flexors',
        tip: 'Squeeze the glute on the trailing leg to deepen the release.'
      },
      {
        id: 'e-303',
        name: 'Doorway Chest & Pec Opener',
        durationSeconds: 40,
        restSeconds: 15,
        instructions: 'Place forearms against a doorframe or wall at 90 degrees. Step forward gently to open up tight chest and anterior shoulder muscles.',
        focusArea: 'Pectorals & Rounded Shoulders',
        tip: 'Breathe into your ribs and feel your posture straighten.'
      },
      {
        id: 'e-304',
        name: 'Cobra Stretch into Child’s Pose',
        durationSeconds: 50,
        restSeconds: 10,
        instructions: 'Lie prone, press gently up into a relaxed cobra stretch, then push your hips back onto your heels into child’s pose.',
        focusArea: 'Lower Back, Lats & Hips',
        tip: 'Allows spinal decompression and relaxes the nervous system.'
      }
    ]
  },
  {
    id: 'w-4',
    title: 'Full Body Iron Calisthenics',
    description: 'Progressive strength conditioning using only your bodyweight. Builds dense muscle, athletic posture, and durable joints.',
    durationMinutes: 10,
    level: 'Advanced',
    caloriesEstimate: 120,
    category: 'No-Equipment Strength',
    exercises: [
      {
        id: 'e-401',
        name: 'Tempo Squats (3 Sec Down)',
        durationSeconds: 45,
        restSeconds: 15,
        instructions: 'Take 3 full seconds to descend into your squat, pause for 1 second at bottom, explode up with power.',
        focusArea: 'Quad Hypertrophy & Control',
        tip: 'Time under tension triggers deep muscle fiber recruitment.'
      },
      {
        id: 'e-402',
        name: 'Diamond Push-Ups',
        durationSeconds: 40,
        restSeconds: 20,
        instructions: 'Place index fingers and thumbs together forming a diamond under your chest. Lower down and press up.',
        focusArea: 'Triceps & Inner Chest',
        tip: 'Drop to knees if full diamond push-ups are too difficult.'
      },
      {
        id: 'e-403',
        name: 'Alternating Reverse Lunges',
        durationSeconds: 45,
        restSeconds: 15,
        instructions: 'Step backwards into a 90-degree lunge, keeping front knee tracking safely above ankle. Push through front heel to return.',
        focusArea: 'Glutes, Hamstrings & Balance',
        tip: 'Reverse lunges are much friendlier on knees than forward lunges.'
      },
      {
        id: 'e-404',
        name: 'Pike Push-Ups for Boulder Shoulders',
        durationSeconds: 40,
        restSeconds: 20,
        instructions: 'Hips elevated in an inverted V-shape. Lower head diagonally toward floor between hands, press back up.',
        focusArea: 'Deltoids & Upper Traps',
        tip: 'Simulates an overhead shoulder press with bodyweight.'
      },
      {
        id: 'e-405',
        name: 'Wall Sit Isometric Hold',
        durationSeconds: 45,
        restSeconds: 15,
        instructions: 'Back flat against a wall, slide down until thighs are horizontal like a chair. Hold still without resting hands on knees.',
        focusArea: 'Quadriceps Endurance & Mental Grit',
        tip: 'Breathe deeply and steady your mind.'
      },
      {
        id: 'e-406',
        name: 'Burpee Leap Finisher',
        durationSeconds: 40,
        restSeconds: 10,
        instructions: 'Drop down, kick feet back to plank, drop chest to floor, jump feet back to hands, explode upward with hands overhead.',
        focusArea: 'Full Body Anaerobic Power',
        tip: 'Give this final exercise everything you have!'
      }
    ]
  },
  {
    id: 'w-5',
    title: 'Dumbbell & Water-Keg Strength Forge',
    description: 'Use a pair of hex dumbbells or two 5L water kegs. Build functional muscle, improve posture, and tone shoulders and legs.',
    durationMinutes: 12,
    level: 'Intermediate',
    caloriesEstimate: 120,
    category: 'Dumbbell & Keg Strength',
    exercises: [
      {
        id: 'e-501',
        name: 'Goblet Squats with Weight',
        durationSeconds: 45,
        restSeconds: 20,
        instructions: 'Hold one dumbbell or full water gallon against your chest. Squat deep keeping your torso tall and drive up through heels.',
        focusArea: 'Quads, Glutes & Upper Back',
        tip: 'Keep elbows tucked inside your knees to maintain spinal alignment.'
      },
      {
        id: 'e-502',
        name: 'Bent-Over Dumbbell Rows',
        durationSeconds: 45,
        restSeconds: 20,
        instructions: 'Hinge forward at 45 degrees. Pull weights toward your hip pockets while pulling shoulder blades firmly together.',
        focusArea: 'Lats, Rhomboids & Biceps',
        tip: 'Do not round your lower back. Keep neck in line with spine.'
      },
      {
        id: 'e-503',
        name: 'Overhead Shoulder Press',
        durationSeconds: 40,
        restSeconds: 20,
        instructions: 'Press dumbbells vertically from shoulder level to overhead lockout. Lower with slow 2-second eccentric control.',
        focusArea: 'Deltoids & Triceps',
        tip: 'Squeeze your glutes to protect your lower back from overarching.'
      },
      {
        id: 'e-504',
        name: 'Romanian Deadlift (RDL)',
        durationSeconds: 45,
        restSeconds: 20,
        instructions: 'Holding weights in front of thighs, hinge hips straight back with soft knees. Feel stretch in hamstrings and return.',
        focusArea: 'Hamstrings, Glutes & Lower Back',
        tip: 'Weights should travel straight down close to your shins.'
      },
      {
        id: 'e-505',
        name: 'Farmer Walk / High March Hold',
        durationSeconds: 45,
        restSeconds: 15,
        instructions: 'Hold weights at your sides with chest proud. March in place driving knees high without swinging torso.',
        focusArea: 'Grip Strength, Traps & Core Bracing',
        tip: 'Imagine balancing a book on your head while marching.'
      }
    ]
  },
  {
    id: 'w-6',
    title: 'Resistance Loop Band Full-Body Sculpt',
    description: 'Joint-friendly constant tension workout targeting glutes, shoulders, back, and core using elastic resistance loop bands.',
    durationMinutes: 10,
    level: 'Beginner',
    caloriesEstimate: 90,
    category: 'Resistance Band & Cardio',
    exercises: [
      {
        id: 'e-601',
        name: 'Banded Chest Pull-Aparts',
        durationSeconds: 40,
        restSeconds: 15,
        instructions: 'Hold band horizontally at shoulder height. Pull arms apart until band touches chest, pinch upper back, return slowly.',
        focusArea: 'Rear Delts, Rhomboids & Posture',
        tip: 'Do not let shoulders shrug up toward your ears.'
      },
      {
        id: 'e-602',
        name: 'Banded Squat & Monster Steps',
        durationSeconds: 45,
        restSeconds: 20,
        instructions: 'Band looped above knees. Squat into quarter position and take 4 steps right, then 4 steps left maintaining band tension.',
        focusArea: 'Gluteus Medius, Quads & Hips',
        tip: 'Keep knees driven outward against the band at all times.'
      },
      {
        id: 'e-603',
        name: 'Banded Standing Bicep & Hammer Curls',
        durationSeconds: 40,
        restSeconds: 15,
        instructions: 'Step on the band with feet. Grasp ends and curl upward towards shoulders, pausing for 1 second at top squeeze.',
        focusArea: 'Biceps & Forearms',
        tip: 'Resist the elastic snap on the way down for maximum muscle tone.'
      },
      {
        id: 'e-604',
        name: 'Banded Good Mornings (Hip Hinge)',
        durationSeconds: 45,
        restSeconds: 20,
        instructions: 'Loop band around feet and behind neck/traps. Hinge forward at hips keeping back flat, stand tall and squeeze glutes.',
        focusArea: 'Hamstrings & Lower Back',
        tip: 'Control the stretch at the bottom without bending knees too much.'
      },
      {
        id: 'e-605',
        name: 'Jump Rope or Ghost Skipping Finisher',
        durationSeconds: 45,
        restSeconds: 10,
        instructions: 'Skip with a jump rope or simulate rapid wrist turns while light on toes. Maintain swift rhythmic bounces.',
        focusArea: 'Calves, Cardiovascular Stamina & Agility',
        tip: 'Breathe steadily and keep your core lightly pulled inward.'
      }
    ]
  }
];

