import { ExerciseAnimKey } from '../three/exerciseAnimations';
import { MuscleGroupKey, PropKey } from '../three/simeonRig';

export type FitnessDifficulty = 'Beginner' | 'Intermediate' | 'Advanced';

export type DailyGuideSectionId =
  | 'morning_stretching'
  | 'morning_cardio'
  | 'muscle_building'
  | 'abdominal'
  | 'chest'
  | 'shoulders'
  | 'back'
  | 'arms'
  | 'legs'
  | 'weight_loss'
  | 'full_body'
  | 'afternoon_routines'
  | 'evening_stretching'
  | 'recovery_relaxation'
  | 'nutrition_hydration';

export interface DifficultyPrescription {
  sets: string;
  reps: string;
  durationSec: number;
  restSec: number;
  tempoNote: string;
}

export interface DailyGuideExercise {
  id: string;
  sectionId: DailyGuideSectionId;
  name: string;
  shortLabel: string;
  animKey: ExerciseAnimKey;
  props: PropKey[];
  highlightedMuscles: MuscleGroupKey[];
  muscleLabels: string[];
  summary: string;
  startPosition: string;
  finishPosition: string;
  postureCues: string;
  breathingCues: string;
  controlledMovement: string;
  commonMistakes: string[];
  beginnerAlternative: string;
  safetyPrecautions: string;
  voiceScript: string;
  subtitles: [string, string, string, string];
  plans: Record<FitnessDifficulty, DifficultyPrescription>;
}

export interface DailyGuideSection {
  id: DailyGuideSectionId;
  order: number;
  title: string;
  shortTitle: string;
  subtitle: string;
  timeTag: string;
  exercises: DailyGuideExercise[];
}

export const MUSCLE_DISPLAY_NAMES: Record<MuscleGroupKey, string> = {
  chest: 'Chest (Pectorals)',
  shoulders: 'Shoulders (Delts)',
  back: 'Back (Lats & Traps)',
  biceps: 'Biceps',
  triceps: 'Triceps',
  forearms: 'Forearms & Grip',
  abs: 'Abs (Core)',
  obliques: 'Obliques (Waist)',
  glutes: 'Glutes',
  quads: 'Quadriceps',
  hamstrings: 'Hamstrings',
  calves: 'Calves',
  hips: 'Hip Flexors',
  spine: 'Lower Back & Spine'
};

export const DAILY_FITNESS_GUIDE_SECTIONS: DailyGuideSection[] = [
  // 1. MORNING STRETCHING
  {
    id: 'morning_stretching',
    order: 1,
    title: 'Morning Stretching',
    shortTitle: 'Morning Stretch',
    subtitle: 'Wake up joints, spine, and hips before your day starts.',
    timeTag: '06:00 AM',
    exercises: [
      {
        id: 'dg-ms-neck-shoulder',
        sectionId: 'morning_stretching',
        name: 'Neck & Shoulder Mobility Rolls',
        shortLabel: 'Neck & Shoulders',
        animKey: 'neck_shoulder_stretch',
        props: [],
        highlightedMuscles: ['shoulders', 'back'],
        muscleLabels: ['Neck', 'Upper Traps', 'Deltoids'],
        summary: 'Gently releases overnight stiffness from sleep posture and prepares your upper body.',
        startPosition: 'Stand tall, feet hip-width apart, arms relaxed beside thighs, crown of head reaching up.',
        finishPosition: 'Return head to neutral center with shoulders dropped away from your ears.',
        postureCues: 'Keep ribs stacked over hips and chin slightly tucked—never crunch the back of your neck.',
        breathingCues: 'Inhale deeply as shoulders rise; exhale slowly as you drop and open your chest.',
        controlledMovement: 'Move through smooth 3-second arcs with zero jerky snapping.',
        commonMistakes: ['Rolling head backward too forcefully', 'Shrugging ears up and holding tension', 'Holding your breath'],
        beginnerAlternative: 'Perform seated on a sturdy chair with hands resting on your thighs.',
        safetyPrecautions: 'Stop immediately if you feel sharp pinching, dizziness, or tingling down your arm.',
        voiceScript: 'Start your morning smoothly. Inhale tall, tilt gently ear to shoulder, and let every drop of sleep tension melt away.',
        subtitles: [
          'Stand tall with feet grounded and shoulders relaxed.',
          'Inhale gently and tilt ear smoothly toward shoulder.',
          'Pause briefly while lengthening the opposite side.',
          'Exhale slowly back to center and repeat evenly.'
        ],
        plans: {
          Beginner: { sets: '2 Sets', reps: '6 Slow Rolls / Side', durationSec: 45, restSec: 20, tempoNote: 'Gentle 3s arc' },
          Intermediate: { sets: '2 Sets', reps: '8 Slow Rolls / Side', durationSec: 60, restSec: 15, tempoNote: 'Smooth continuous flow' },
          Advanced: { sets: '3 Sets', reps: '10 Controlled Circles', durationSec: 75, restSec: 15, tempoNote: 'Full thoracic reach' }
        }
      },
      {
        id: 'dg-ms-cat-cow',
        sectionId: 'morning_stretching',
        name: 'Cat-Cow Spinal Mobilization',
        shortLabel: 'Cat-Cow',
        animKey: 'cat_cow',
        props: ['mat'],
        highlightedMuscles: ['spine', 'abs', 'back'],
        muscleLabels: ['Spine', 'Lats', 'Core'],
        summary: 'Lubricates every vertebra from tailbone to neck to ease morning lower-back stiffness.',
        startPosition: 'Kneel on a mat with wrists directly beneath shoulders and knees beneath hips.',
        finishPosition: 'Pause in a strong flat tabletop spine with gaze fixed gently at the mat.',
        postureCues: 'Spread fingers wide and press actively into the floor so shoulders stay stable.',
        breathingCues: 'Inhale into Cow (drop belly gently, lift chest); exhale into Cat (round spine high).',
        controlledMovement: 'Initiate every wave from your pelvis and articulate one segment at a time.',
        commonMistakes: ['Moving head faster than the spine', 'Collapsing elbows', 'Rushing through reps'],
        beginnerAlternative: 'Place a folded towel under your knees or practice standing with hands on thighs.',
        safetyPrecautions: 'Keep lower back arches mild and pain-free if managing disc sensitivity.',
        voiceScript: 'Inhale as your chest opens forward into Cow, then exhale and press the mat away rounding high into Cat.',
        subtitles: [
          'Stack wrists under shoulders and knees under hips.',
          'Inhale smoothly, open collarbones and lift tailbone.',
          'Exhale fully, tuck tailbone and dome upper back.',
          'Flow continuously with steady nasal breathing.'
        ],
        plans: {
          Beginner: { sets: '2 Sets', reps: '8 Breath Waves', durationSec: 45, restSec: 20, tempoNote: '4s inhale / 4s exhale' },
          Intermediate: { sets: '3 Sets', reps: '10 Breath Waves', durationSec: 60, restSec: 15, tempoNote: 'Full spinal wave' },
          Advanced: { sets: '3 Sets', reps: '12 Slow Waves', durationSec: 75, restSec: 15, tempoNote: '2s end-range pause' }
        }
      },
      {
        id: 'dg-ms-hamstring-opener',
        sectionId: 'morning_stretching',
        name: 'Standing Hamstring Reach',
        shortLabel: 'Hamstring Reach',
        animKey: 'hamstring_stretch',
        props: ['mat'],
        highlightedMuscles: ['hamstrings', 'glutes', 'spine'],
        muscleLabels: ['Hamstrings', 'Glutes', 'Lower Back'],
        summary: 'Opens the back of the legs and decompresses your lower back for upright daily posture.',
        startPosition: 'Stand tall with soft knees and feet hip-width apart.',
        finishPosition: 'Rise back smoothly stacking vertebrae one at a time until fully upright.',
        postureCues: 'Hinge from the hips with a long spine rather than collapsing the chest.',
        breathingCues: 'Inhale tall before folding; exhale deeper into the stretch.',
        controlledMovement: 'Lower calmly to mid-shin depth and avoid bouncing.',
        commonMistakes: ['Locking knees rigidly backward', 'Bouncing aggressively toward toes', 'Holding breath at bottom'],
        beginnerAlternative: 'Rest hands gently on shins or a chair seat instead of reaching for the floor.',
        safetyPrecautions: 'Keep a slight knee bend and rise slowly to avoid lightheadedness.',
        voiceScript: 'Hinge from your hips with a flat back, exhale as your hamstrings lengthen, and stand tall smoothly.',
        subtitles: [
          'Stand tall with soft knees and braced midline.',
          'Push hips backward slowly as torso folds forward.',
          'Exhale softly and hold calm hamstring stretch.',
          'Squeeze glutes to stack spine upright again.'
        ],
        plans: {
          Beginner: { sets: '2 Sets', reps: '8 Slow Hinges', durationSec: 40, restSec: 20, tempoNote: '3s down / 2s hold' },
          Intermediate: { sets: '3 Sets', reps: '10 Hinges', durationSec: 55, restSec: 15, tempoNote: 'Controlled depth' },
          Advanced: { sets: '3 Sets', reps: '12 Hinges', durationSec: 65, restSec: 15, tempoNote: 'Deep stretch pause' }
        }
      }
    ]
  },

  // 2. MORNING CARDIO
  {
    id: 'morning_cardio',
    order: 2,
    title: 'Morning Cardio',
    shortTitle: 'Morning Cardio',
    subtitle: 'Elevate heart rate, boost oxygen flow, and wake your metabolism.',
    timeTag: '06:20 AM',
    exercises: [
      {
        id: 'dg-mc-treadmill-walk',
        sectionId: 'morning_cardio',
        name: 'Brisk Treadmill Power Walk',
        shortLabel: 'Power Walk',
        animKey: 'walk',
        props: ['treadmill'],
        highlightedMuscles: ['quads', 'calves', 'glutes'],
        muscleLabels: ['Calves', 'Quadriceps', 'Glutes'],
        summary: 'Low-impact morning walk on the Simeon Fitness treadmill to ignite circulation cleanly.',
        startPosition: 'Stand upright centered on the belt with gaze ahead and shoulders loose.',
        finishPosition: 'Slow pace gradually for 60 seconds to let heart rate settle smoothly.',
        postureCues: 'Keep chest proud, slight forward lean from ankles, arms swinging naturally at 90°.',
        breathingCues: 'Rhythmic 3-steps inhale, 3-steps exhale through nose and mouth.',
        controlledMovement: 'Land gently mid-foot beneath your center of gravity without heavy heel stomping.',
        commonMistakes: ['Holding onto front handrails tightly', 'Looking down at your feet', 'Over-striding ahead of hips'],
        beginnerAlternative: 'Walk briskly indoors or around your compound at a steady conversational pace.',
        safetyPrecautions: 'Use the safety clip on treadmills and increase incline/speed gradually.',
        voiceScript: 'Chest proud and arms pumping lightly. Keep your steps crisp beneath your hips and breathe steadily.',
        subtitles: [
          'Center posture tall with eyes forward off the console.',
          'Swing elbows gently front to back at ninety degrees.',
          'Drive off your toes cleanly with every crisp stride.',
          'Hold steady breathing rhythm throughout the interval.'
        ],
        plans: {
          Beginner: { sets: '1 Block', reps: '10 Mins Steady', durationSec: 600, restSec: 60, tempoNote: '4.5 km/h comfortable' },
          Intermediate: { sets: '1 Block', reps: '15 Mins Brisk', durationSec: 900, restSec: 60, tempoNote: '5.5 km/h + 3% incline' },
          Advanced: { sets: '2 Blocks', reps: '12 Mins Power', durationSec: 720, restSec: 45, tempoNote: '6.2 km/h + 6% incline' }
        }
      },
      {
        id: 'dg-mc-jumping-jacks',
        sectionId: 'morning_cardio',
        name: 'Energizer Jumping Jacks',
        shortLabel: 'Jumping Jacks',
        animKey: 'jumping_jack',
        props: [],
        highlightedMuscles: ['calves', 'shoulders', 'hips'],
        muscleLabels: ['Calves', 'Shoulders', 'Cardio Engine'],
        summary: 'Classic full-body aerobic warm-up that rapidly raises core temperature and energy.',
        startPosition: 'Stand tall with feet together and arms resting along thighs.',
        finishPosition: 'Return lightly to center stance while keeping knees slightly soft.',
        postureCues: 'Engage your core lightly so your lower back never arches when arms go overhead.',
        breathingCues: 'Exhale gently as arms sweep up; inhale as feet step or hop back together.',
        controlledMovement: 'Land quietly on the balls of your feet to absorb impact cleanly.',
        commonMistakes: ['Slapping heels heavily on concrete', 'Slouching chest forward', 'Bending arms carelessly'],
        beginnerAlternative: 'Perform low-impact step-jacks by stepping one foot out to the side at a time.',
        safetyPrecautions: 'Train in cushioned running sneakers on flat non-slip flooring.',
        voiceScript: 'Stay light on your toes! Full sweep overhead, crisp landing, steady breath—let’s wake up that metabolism!',
        subtitles: [
          'Start tall with hands beside hips and core engaged.',
          'Sweep arms wide overhead as feet hop cleanly apart.',
          'Land softly on the balls of your feet, knees gentle.',
          'Return smoothly to start with rhythmic breathing.'
        ],
        plans: {
          Beginner: { sets: '3 Sets', reps: '25 Seconds', durationSec: 25, restSec: 30, tempoNote: 'Step or light bounce' },
          Intermediate: { sets: '3 Sets', reps: '40 Seconds', durationSec: 40, restSec: 25, tempoNote: 'Crisp steady pace' },
          Advanced: { sets: '4 Sets', reps: '60 Seconds', durationSec: 60, restSec: 20, tempoNote: 'High tempo cardio' }
        }
      },
      {
        id: 'dg-mc-high-knees',
        sectionId: 'morning_cardio',
        name: 'High Knees & Arm Pumps',
        shortLabel: 'High Knees',
        animKey: 'high_knees',
        props: [],
        highlightedMuscles: ['hips', 'quads', 'abs', 'calves'],
        muscleLabels: ['Hip Flexors', 'Lower Abs', 'Calves'],
        summary: 'Fast piston knee drives that boost cardio endurance, agility, and core activation.',
        startPosition: 'Athletic tall stance with elbows bent at 90 degrees beside ribs.',
        finishPosition: 'Control slowdown into a light march to steady your breathing.',
        postureCues: 'Avoid leaning backward—keep shoulders stacked directly above your pelvis.',
        breathingCues: 'Short sharp rhythmic exhales every two knee drives.',
        controlledMovement: 'Drive each knee to hip height and snap opposite elbow forward.',
        commonMistakes: ['Leaning far back to kick knees high', 'Letting feet slam flat', 'Dropping hands low'],
        beginnerAlternative: 'Perform brisk standing knee-marches with zero hopping.',
        safetyPrecautions: 'If knee or ankle joints feel tender, stick to low-impact marching.',
        voiceScript: 'Drive knees up crisp to hip height! Fast arm pumps, tall chest, silent light feet!',
        subtitles: [
          'Stand tall in athletic posture with elbows bent ninety degrees.',
          'Drive knee upward toward hip height using your core.',
          'Pump opposite arm forward cleanly for balance and speed.',
          'Land quietly on forefoot and switch instantly.'
        ],
        plans: {
          Beginner: { sets: '3 Sets', reps: '20s March/Drive', durationSec: 20, restSec: 35, tempoNote: 'Zero impact option' },
          Intermediate: { sets: '3 Sets', reps: '35 Seconds', durationSec: 35, restSec: 25, tempoNote: 'Moderate-fast run' },
          Advanced: { sets: '4 Sets', reps: '45 Seconds', durationSec: 45, restSec: 20, tempoNote: 'All-out sprint cadence' }
        }
      }
    ]
  },

  // 3. MUSCLE-BUILDING WORKOUTS
  {
    id: 'muscle_building',
    order: 3,
    title: 'Muscle-Building Workouts',
    shortTitle: 'Muscle Build',
    subtitle: 'Compound strength builders using controlled tempo and progressive load.',
    timeTag: 'STRENGTH',
    exercises: [
      {
        id: 'dg-mb-goblet-squat',
        sectionId: 'muscle_building',
        name: 'Weighted Goblet Squat',
        shortLabel: 'Goblet Squat',
        animKey: 'goblet_squat',
        props: ['dumbbells'],
        highlightedMuscles: ['quads', 'glutes', 'abs', 'back'],
        muscleLabels: ['Quads', 'Glutes', 'Upper Back', 'Core'],
        summary: 'Premier strength and hypertrophy builder for lower-body mass and upright core rigidity.',
        startPosition: 'Feet shoulder-width apart, dumbbell cupped flush against your sternum with tucked elbows.',
        finishPosition: 'Stand completely tall, squeeze glutes gently without hyperextending lower back.',
        postureCues: 'Keep chest proud, spine neutral, and track knees over your middle toes.',
        breathingCues: 'Big nasal inhale bracing core before descending; exhale powerfully driving up.',
        controlledMovement: '3 seconds lowering, 1-second pause at bottom depth, strong drive upward.',
        commonMistakes: ['Heels lifting off floor', 'Knees caving inward', 'Rounding upper back forward'],
        beginnerAlternative: 'Perform bodyweight squat sitting to a sturdy bench or chair.',
        safetyPrecautions: 'Stop descending before lower back tucks sharply under.',
        voiceScript: 'Cup the dumbbell tight against your chest! Three seconds down, pause strong at parallel, and drive through your heels!',
        subtitles: [
          'Cup dumbbell tight against sternum with elbows tucked.',
          'Inhale and sit hips back cleanly with knees wide.',
          'Hold 1-second pause with thighs parallel and flat spine.',
          'Exhale hard driving through heels to full lockout.'
        ],
        plans: {
          Beginner: { sets: '3 Sets', reps: '10 Reps', durationSec: 45, restSec: 60, tempoNote: 'Light weight / 3-1-1' },
          Intermediate: { sets: '4 Sets', reps: '12 Reps', durationSec: 55, restSec: 60, tempoNote: 'Moderate load / 3-1-1' },
          Advanced: { sets: '4 Sets', reps: '15 Reps', durationSec: 65, restSec: 75, tempoNote: 'Heavy goblet / 3-2-1' }
        }
      },
      {
        id: 'dg-mb-rdl',
        sectionId: 'muscle_building',
        name: 'Dumbbell Romanian Deadlift (RDL)',
        shortLabel: 'Dumbbell RDL',
        animKey: 'deadlift_rdl',
        props: ['dumbbells'],
        highlightedMuscles: ['hamstrings', 'glutes', 'spine', 'back'],
        muscleLabels: ['Hamstrings', 'Glutes', 'Spinal Erectors'],
        summary: 'Builds strong, athletic hamstrings, glutes, and bulletproof lower-back posture.',
        startPosition: 'Stand tall holding dumbbells directly against the front of your thighs.',
        finishPosition: 'Snap hips smoothly forward to tall standing posture while squeezing glutes.',
        postureCues: 'Think of pushing your hips backward like closing a car door—spine stays iron-flat.',
        breathingCues: 'Inhale bracing abs as weights slide down; exhale driving hips forward.',
        controlledMovement: 'Keep dumbbells grazing thighs down to mid-shin depth.',
        commonMistakes: ['Squatting knees too deeply', 'Letting dumbbells drift far forward', 'Rounding lower back'],
        beginnerAlternative: 'Practice dowel or hands-only hip hinges against a wall.',
        safetyPrecautions: 'Never round your lumbar spine under load; halt the descent once hips stop travelling back.',
        voiceScript: 'Push your hips straight back keeping weights close to your legs! Feel the hamstring stretch, then squeeze glutes tall!',
        subtitles: [
          'Stand proud with shoulders packed down and lats tight.',
          'Shift hips straight back keeping a soft 15° knee bend.',
          'Stop at mid-shin stretch with completely flat back.',
          'Exhale and drive hips forward locking glutes strong.'
        ],
        plans: {
          Beginner: { sets: '3 Sets', reps: '10 Reps', durationSec: 45, restSec: 60, tempoNote: 'Light focus on hinge' },
          Intermediate: { sets: '4 Sets', reps: '10 Reps', durationSec: 55, restSec: 60, tempoNote: '3s eccentric lower' },
          Advanced: { sets: '4 Sets', reps: '12 Reps', durationSec: 65, restSec: 75, tempoNote: 'Heavy controlled RDL' }
        }
      },
      {
        id: 'dg-mb-kb-swing',
        sectionId: 'muscle_building',
        name: 'Power Kettlebell Swing',
        shortLabel: 'KB Swing',
        animKey: 'kettlebell_swing',
        props: ['kettlebell'],
        highlightedMuscles: ['glutes', 'hamstrings', 'back', 'abs'],
        muscleLabels: ['Glutes', 'Hamstrings', 'Posterior Chain'],
        summary: 'Explosive hip-hinge power move fusing muscle building with athletic conditioning.',
        startPosition: 'Hinge hips back gripping the kettlebell handle cleanly with long straight arms.',
        finishPosition: 'Stand tall like a plank at chest height as the bell floats weightlessly.',
        postureCues: 'Power comes strictly from snapping hips—never lift with your front shoulders.',
        breathingCues: 'Short inhale on backswing; forceful exhale at top hip lockout.',
        controlledMovement: 'Wait until forearms touch inner thighs before hinging into the next rep.',
        commonMistakes: ['Squatting instead of hinging', 'Over-arching lower back at the top', 'Muscle-pulling with arms'],
        beginnerAlternative: 'Practice two-hand deadlifts with the kettlebell before adding ballistic swings.',
        safetyPrecautions: 'Ensure clear floor space ahead and keep wrists completely straight.',
        voiceScript: 'It is a hip snap, not a squat! Hike the bell cleanly and snap your glutes tight so it floats to chest height!',
        subtitles: [
          'Set flat back and wide stance gripping kettlebell handle.',
          'Hike bell firmly back high between inner thighs.',
          'Snap hips forward powerfully locking quads and glutes.',
          'Let bell float smoothly to chest height before next hinge.'
        ],
        plans: {
          Beginner: { sets: '3 Sets', reps: '12 Swings', durationSec: 35, restSec: 60, tempoNote: 'Light bell / crisp hinge' },
          Intermediate: { sets: '4 Sets', reps: '16 Swings', durationSec: 45, restSec: 45, tempoNote: 'Powerful hip drive' },
          Advanced: { sets: '5 Sets', reps: '20 Swings', durationSec: 50, restSec: 45, tempoNote: 'Explosive conditioning' }
        }
      }
    ]
  },

  // 4. ABDOMINAL EXERCISES
  {
    id: 'abdominal',
    order: 4,
    title: 'Abdominal Exercises',
    shortTitle: 'Abs & Core',
    subtitle: 'Build a tight, strong midsection and spine-protecting core.',
    timeTag: 'CORE LAB',
    exercises: [
      {
        id: 'dg-ab-plank',
        sectionId: 'abdominal',
        name: 'Forearm Iron Plank',
        shortLabel: 'Forearm Plank',
        animKey: 'plank',
        props: ['mat'],
        highlightedMuscles: ['abs', 'obliques', 'shoulders'],
        muscleLabels: ['Deep Abs', 'Obliques', 'Shoulders'],
        summary: 'Isometric core stabilizer that sculpts your entire waistline and shields lower back.',
        startPosition: 'Forearms flat on mat, elbows directly below shoulders, legs extended straight.',
        finishPosition: 'Lower knees gently to the mat before relaxing core tension.',
        postureCues: 'One razor-straight line from crown of head through heels—no hip sag or high pike.',
        breathingCues: 'Controlled steady 4-second inhales and exhales under abdominal brace.',
        controlledMovement: 'Actively pull elbows mentally toward toes to double core tension.',
        commonMistakes: ['Sagging lower back', 'Pushing hips too high like a tent', 'Holding your breath'],
        beginnerAlternative: 'Perform forearm plank from your knees while maintaining straight torso line.',
        safetyPrecautions: 'End the set immediately if your lower back begins to sag or ache.',
        voiceScript: 'Lock elbows beneath shoulders, squeeze glutes like stone, and breathe smoothly through the burn!',
        subtitles: [
          'Stack elbows right under shoulders with forearms parallel.',
          'Step legs straight back and tighten glutes firmly.',
          'Draw belly button inward keeping spine razor straight.',
          'Maintain steady nasal breaths throughout the hold.'
        ],
        plans: {
          Beginner: { sets: '3 Sets', reps: '25s Hold', durationSec: 25, restSec: 30, tempoNote: 'Knees or toes option' },
          Intermediate: { sets: '3 Sets', reps: '45s Hold', durationSec: 45, restSec: 30, tempoNote: 'Max core brace' },
          Advanced: { sets: '4 Sets', reps: '60s Hold', durationSec: 60, restSec: 25, tempoNote: 'RKC hard tension' }
        }
      },
      {
        id: 'dg-ab-bicycle',
        sectionId: 'abdominal',
        name: 'Bicycle Oblique Crunches',
        shortLabel: 'Bicycle Crunch',
        animKey: 'bicycle_crunch',
        props: ['mat'],
        highlightedMuscles: ['abs', 'obliques', 'hips'],
        muscleLabels: ['Obliques', 'Rectus Abdominis'],
        summary: 'Dynamic rotational crunch targeting both upper abs and side waistline simultaneously.',
        startPosition: 'Lie supine with fingertips gently touching behind ears and knees in tabletop.',
        finishPosition: 'Return head and knees softly to the mat with controlled exhale.',
        postureCues: 'Rotate your entire ribcage—not just your elbows—keeping chin off chest.',
        breathingCues: 'Exhale forcefully on every shoulder-to-knee cross.',
        controlledMovement: 'Hold a brief half-second squeeze on each side rather than cycling recklessly.',
        commonMistakes: ['Yanking hard on your neck', 'Flailing legs without full extension', 'Rushing fast momentum'],
        beginnerAlternative: 'Keep one heel touching the floor lightly between switches.',
        safetyPrecautions: 'Keep lower back glued into the mat to avoid lumbar strain.',
        voiceScript: 'Fingertips light behind your ears—rotate your ribcage so shoulder reaches knee and extend the opposite leg clean!',
        subtitles: [
          'Press lower back flat into mat with tabletop legs.',
          'Exhale and rotate shoulder smoothly toward opposite knee.',
          'Extend the free leg long at forty-five degrees.',
          'Pause briefly and switch sides under total control.'
        ],
        plans: {
          Beginner: { sets: '3 Sets', reps: '12 Total Reps', durationSec: 30, restSec: 30, tempoNote: 'Slow crisp twist' },
          Intermediate: { sets: '3 Sets', reps: '20 Total Reps', durationSec: 45, restSec: 25, tempoNote: '1s side squeeze' },
          Advanced: { sets: '4 Sets', reps: '30 Total Reps', durationSec: 60, restSec: 20, tempoNote: 'Controlled burn' }
        }
      },
      {
        id: 'dg-ab-deadbug',
        sectionId: 'abdominal',
        name: 'Dead Bug Core Extensions',
        shortLabel: 'Dead Bug',
        animKey: 'dead_bug',
        props: ['mat'],
        highlightedMuscles: ['abs', 'hips'],
        muscleLabels: ['Deep Core', 'Hip Stabilizers'],
        summary: 'Anti-extension core drill that flattens the lower belly and teaches spinal stability.',
        startPosition: 'Lie on your back with arms vertical and knees stacked over hips at 90 degrees.',
        finishPosition: 'Return opposite arm and leg cleanly to vertical tabletop.',
        postureCues: 'Zero gap between your lower back and the mat throughout the whole movement.',
        breathingCues: 'Exhale steadily as opposite limbs lengthen away; inhale returning to center.',
        controlledMovement: 'Take 3 full seconds extending out so deep abs do 100% of the work.',
        commonMistakes: ['Arching lower back off floor', 'Rushing arm drop without breath', 'Letting knees drift inward'],
        beginnerAlternative: 'Keep arms vertical and only lower one bent heel gently toward the mat.',
        safetyPrecautions: 'Stop extension before your lower back lifts from the floor.',
        voiceScript: 'Seal your lower back flat to the floor! Reach opposite heel and arm out calmly for three seconds!',
        subtitles: [
          'Set tabletop knees at ninety degrees and arms straight up.',
          'Exhale ribs down to flatten lower spine flush on mat.',
          'Reach opposite arm and heel out smoothly hovering above floor.',
          'Draw limbs cleanly back to starting anchor.'
        ],
        plans: {
          Beginner: { sets: '2 Sets', reps: '8 Total Reps', durationSec: 35, restSec: 30, tempoNote: 'Heel-tap progression' },
          Intermediate: { sets: '3 Sets', reps: '12 Total Reps', durationSec: 45, restSec: 25, tempoNote: '3s slow reach' },
          Advanced: { sets: '4 Sets', reps: '16 Total Reps', durationSec: 55, restSec: 20, tempoNote: 'Full hover pause' }
        }
      }
    ]
  },

  // 5. CHEST WORKOUTS
  {
    id: 'chest',
    order: 5,
    title: 'Chest Workouts',
    shortTitle: 'Chest',
    subtitle: 'Full pectoral strength, definition, and clean pressing mechanics.',
    timeTag: 'PUSH DAY',
    exercises: [
      {
        id: 'dg-ch-pushup',
        sectionId: 'chest',
        name: 'Standard Controlled Push-Up',
        shortLabel: 'Push-Up',
        animKey: 'pushup',
        props: ['mat'],
        highlightedMuscles: ['chest', 'triceps', 'shoulders', 'abs'],
        muscleLabels: ['Chest', 'Front Delts', 'Triceps'],
        summary: 'Coach Simeon’s gold-standard bodyweight chest builder for full upper-body power.',
        startPosition: 'High plank with palms slightly wider than shoulders and core locked rigidly.',
        finishPosition: 'Press floor away until elbows lock softly and shoulder blades spread apart.',
        postureCues: 'Keep elbows angled ~45° from ribs—never flared wide straight out like a T.',
        breathingCues: 'Inhale calmly on descent; exhale powerfully driving chest upward.',
        controlledMovement: 'Lower chest 2 seconds until hovering 2 inches off mat, press strongly up.',
        commonMistakes: ['Flaring elbows to 90°', 'Dropping hips down first', 'Only lowering half-way'],
        beginnerAlternative: 'Perform incline push-ups with hands elevated on a bench or sturdy wall.',
        safetyPrecautions: 'Stop if you feel sharp wrist or front-shoulder discomfort; elevate hands to reduce load.',
        voiceScript: 'Abs tight like steel! Lower smoothly with elbows at forty-five degrees, hover over the mat, and push up strong!',
        subtitles: [
          'Lock high plank with wrists under shoulders and glutes firm.',
          'Inhale and lower chest smoothly keeping elbows at 45 degrees.',
          'Hover chest two inches off mat with zero hip sag.',
          'Exhale hard pushing floor away to full arm extension.'
        ],
        plans: {
          Beginner: { sets: '3 Sets', reps: '8 Incline/Knee', durationSec: 35, restSec: 60, tempoNote: '2-1-1 clean form' },
          Intermediate: { sets: '4 Sets', reps: '12-15 Reps', durationSec: 45, restSec: 50, tempoNote: 'Full chest hover' },
          Advanced: { sets: '4 Sets', reps: '20 Reps', durationSec: 60, restSec: 45, tempoNote: '3s slow negative' }
        }
      },
      {
        id: 'dg-ch-bench-press',
        sectionId: 'chest',
        name: 'Dumbbell Flat Bench Press',
        shortLabel: 'Bench Press',
        animKey: 'bench_press',
        props: ['bench', 'dumbbells'],
        highlightedMuscles: ['chest', 'triceps', 'shoulders'],
        muscleLabels: ['Pectorals', 'Triceps', 'Anterior Delts'],
        summary: 'Deep-range dumbbell press balancing left/right chest strength safely.',
        startPosition: 'Lie flat on bench with shoulder blades squeezed together and feet anchored firmly.',
        finishPosition: 'Press dumbbells slightly inward above mid-chest without clanging weights.',
        postureCues: 'Keep wrists stacked directly above elbows and gentle natural arch in upper back.',
        breathingCues: 'Inhale lowering dumbbells calmly beside chest; exhale strongly pressing up.',
        controlledMovement: '2–3 seconds lowering until elbows dip slightly past torso height.',
        commonMistakes: ['Bouncing weights at the bottom', 'Lifting feet off floor', 'Flaring elbows excessively'],
        beginnerAlternative: 'Perform dumbbell floor press to protect shoulders with automatic depth stop.',
        safetyPrecautions: 'Use manageable weights and always lower dumbbells to thighs before sitting up.',
        voiceScript: 'Shoulder blades pinched into the bench, feet glued down! Lower smooth to chest level and drive strong overhead!',
        subtitles: [
          'Pinch shoulder blades back onto bench and plant both feet.',
          'Inhale lowering dumbbells slowly to mid-chest line.',
          'Pause smoothly keeping wrists stacked above elbows.',
          'Exhale and press weights upward over chest cleanly.'
        ],
        plans: {
          Beginner: { sets: '3 Sets', reps: '10 Reps', durationSec: 45, restSec: 60, tempoNote: 'Light controlled weight' },
          Intermediate: { sets: '4 Sets', reps: '12 Reps', durationSec: 50, restSec: 60, tempoNote: '2-1-1 tempo' },
          Advanced: { sets: '4 Sets', reps: '10 Heavy Reps', durationSec: 55, restSec: 75, tempoNote: '3s slow lower' }
        }
      },
      {
        id: 'dg-ch-chest-fly',
        sectionId: 'chest',
        name: 'Dumbbell Chest Fly',
        shortLabel: 'Chest Fly',
        animKey: 'chest_fly',
        props: ['bench', 'dumbbells'],
        highlightedMuscles: ['chest', 'shoulders'],
        muscleLabels: ['Inner Chest', 'Pectoral Stretch'],
        summary: 'Isolates chest fibers through a wide hugging arc for fuller chest shape.',
        startPosition: 'Lie on bench holding dumbbells overhead with palms facing inward and soft elbows.',
        finishPosition: 'Sweep arms back together like hugging a wide tree barrel.',
        postureCues: 'Maintain the exact same gentle elbow bend from start to finish.',
        breathingCues: 'Inhale opening wide; exhale bringing dumbbells overhead cleanly.',
        controlledMovement: 'Pause when upper arms line up with torso—never over-stretch shoulders.',
        commonMistakes: ['Turning fly into a press mid-rep', 'Dropping elbows far below bench', 'Using heavy momentum'],
        beginnerAlternative: 'Do floor flyes with light weights or resistance band chest crossovers.',
        safetyPrecautions: 'Choose lighter weight than bench press to keep front shoulder capsules safe.',
        voiceScript: 'Keep soft elbows like hugging a giant tree! Open wide slowly for that stretch, then squeeze your chest together!',
        subtitles: [
          'Hold dumbbells above chest with palms facing and soft elbows.',
          'Inhale opening arms wide along a steady horizontal arc.',
          'Pause smoothly at chest level without dropping too deep.',
          'Exhale squeezing pectorals together back at the top.'
        ],
        plans: {
          Beginner: { sets: '3 Sets', reps: '12 Light Reps', durationSec: 45, restSec: 50, tempoNote: 'Focus on hug arc' },
          Intermediate: { sets: '3 Sets', reps: '14 Reps', durationSec: 50, restSec: 45, tempoNote: 'Peak inner squeeze' },
          Advanced: { sets: '4 Sets', reps: '15 Reps', durationSec: 55, restSec: 45, tempoNote: '3s stretch eccentric' }
        }
      }
    ]
  },

  // 6. SHOULDER WORKOUTS
  {
    id: 'shoulders',
    order: 6,
    title: 'Shoulder Workouts',
    shortTitle: 'Shoulders',
    subtitle: 'Build broad, capped, resilient deltoids with clean overhead alignment.',
    timeTag: 'DELT LAB',
    exercises: [
      {
        id: 'dg-sh-overhead-press',
        sectionId: 'shoulders',
        name: 'Strict Overhead Shoulder Press',
        shortLabel: 'Shoulder Press',
        animKey: 'shoulder_press',
        props: ['dumbbells'],
        highlightedMuscles: ['shoulders', 'triceps', 'abs'],
        muscleLabels: ['Front & Side Delts', 'Triceps'],
        summary: 'Core upper-body pressing move building strong, rounded shoulders.',
        startPosition: 'Stand tall holding dumbbells at shoulder height with elbows angled slightly forward.',
        finishPosition: 'Press weights vertically until biceps frame your ears and core stays braced.',
        postureCues: 'Keep ribs tucked down and glutes tight so your lower back never arches.',
        breathingCues: 'Inhale at shoulder rack; exhale powerfully pressing overhead.',
        controlledMovement: 'Lower dumbbells calmly for 2 full seconds back to collarbone height.',
        commonMistakes: ['Leaning lower back backward', 'Flaring elbows straight out', 'Short-cutting bottom depth'],
        beginnerAlternative: 'Sit upright on a supportive bench with back flush against the pad.',
        safetyPrecautions: 'Angle elbows 30–45° forward in the scapular plane to prevent shoulder pinching.',
        voiceScript: 'Squeeze glutes, lock ribs down, and punch straight overhead until biceps frame your ears!',
        subtitles: [
          'Rack dumbbells at shoulders with elbows angled slightly forward.',
          'Brace abs and glutes tightly to protect lower back.',
          'Exhale pressing vertically straight overhead cleanly.',
          'Lower weights smoothly for two seconds to start.'
        ],
        plans: {
          Beginner: { sets: '3 Sets', reps: '10 Reps', durationSec: 45, restSec: 60, tempoNote: 'Seated or light standing' },
          Intermediate: { sets: '4 Sets', reps: '10-12 Reps', durationSec: 50, restSec: 60, tempoNote: 'Strict standing press' },
          Advanced: { sets: '4 Sets', reps: '12 Heavy Reps', durationSec: 55, restSec: 75, tempoNote: '2s pause at rack' }
        }
      },
      {
        id: 'dg-sh-lateral-raise',
        sectionId: 'shoulders',
        name: 'Dumbbell Lateral Raises',
        shortLabel: 'Lateral Raise',
        animKey: 'lateral_raise',
        props: ['dumbbells'],
        highlightedMuscles: ['shoulders'],
        muscleLabels: ['Side Deltoids', 'Upper Traps'],
        summary: 'Sculpts wider V-taper shoulder width by targeting the medial deltoid head.',
        startPosition: 'Hold light dumbbells alongside thighs with a slight elbow bend and tall chest.',
        finishPosition: 'Lift arms smoothly out to sides until wrists align cleanly with shoulder height.',
        postureCues: 'Lead with your elbows and imagine pouring water gently forward at the top.',
        breathingCues: 'Exhale lifting smoothly to shoulder height; inhale resisting downward.',
        controlledMovement: 'Take 3 full seconds lowering without letting weights slam against your hips.',
        commonMistakes: ['Swinging torso backward', 'Shrugging shoulders up to ears', 'Raising hands far above shoulders'],
        beginnerAlternative: 'Perform bent-arm raises or use light water bottles cleanly.',
        safetyPrecautions: 'Use lighter dumbbells so upper traps stay relaxed and joints stay happy.',
        voiceScript: 'No swinging! Lead smoothly with elbows to shoulder height, hold one heartbeat, and lower slowly!',
        subtitles: [
          'Stand tall with light dumbbells hanging by outer thighs.',
          'Sweep elbows outward up to shoulder height calmly.',
          'Pause one full beat with shoulders kept down.',
          'Resist gravity for three seconds lowering to start.'
        ],
        plans: {
          Beginner: { sets: '3 Sets', reps: '12 Light Reps', durationSec: 40, restSec: 45, tempoNote: 'No swing form' },
          Intermediate: { sets: '4 Sets', reps: '15 Reps', durationSec: 50, restSec: 45, tempoNote: '1s top pause' },
          Advanced: { sets: '4 Sets', reps: '18 Reps', durationSec: 60, restSec: 40, tempoNote: 'Slow eccentric burn' }
        }
      },
      {
        id: 'dg-sh-pike-pushup',
        sectionId: 'shoulders',
        name: 'Pike Push-Up',
        shortLabel: 'Pike Push-Up',
        animKey: 'pike_pushup',
        props: ['mat'],
        highlightedMuscles: ['shoulders', 'triceps', 'chest'],
        muscleLabels: ['Anterior Delts', 'Triceps', 'Upper Chest'],
        summary: 'Bodyweight vertical press developing raw shoulder strength without gym weights.',
        startPosition: 'Inverted V position with hips pushed high, heels light, palms shoulder-width.',
        finishPosition: 'Press diagonally backward until head frames between your biceps again.',
        postureCues: 'Look slightly back toward your toes so your head moves forward in a tripod.',
        breathingCues: 'Inhale lowering forward; exhale pressing away hard.',
        controlledMovement: 'Touch or hover head gently ahead of fingertips with tucked elbows.',
        commonMistakes: ['Lowering head straight between hands', 'Bending knees heavily', 'Rushing drop'],
        beginnerAlternative: 'Place hands farther forward or use an elevated bench for less vertical load.',
        safetyPrecautions: 'Stop if wrists feel overloaded; place a rolled towel under palms.',
        voiceScript: 'Hips high into a crisp V! Lower the crown of your head forward past your fingertips and punch away!',
        subtitles: [
          'Lift hips high into inverted V with arms straight.',
          'Shift weight diagonally forward bending elbows tightly.',
          'Hover head ahead of hands forming clean triangle.',
          'Exhale pushing floor away back to high pike.'
        ],
        plans: {
          Beginner: { sets: '3 Sets', reps: '6 Reps', durationSec: 35, restSec: 60, tempoNote: 'Mild pike angle' },
          Intermediate: { sets: '3 Sets', reps: '10 Reps', durationSec: 45, restSec: 60, tempoNote: 'Full diagonal dip' },
          Advanced: { sets: '4 Sets', reps: '12 Reps', durationSec: 55, restSec: 60, tempoNote: '2s tripod hover' }
        }
      }
    ]
  },

  // 7. BACK WORKOUTS
  {
    id: 'back',
    order: 7,
    title: 'Back Workouts',
    shortTitle: 'Back',
    subtitle: 'Build a thick, strong V-taper back and undo rounded desk posture.',
    timeTag: 'PULL DAY',
    exercises: [
      {
        id: 'dg-bk-row',
        sectionId: 'back',
        name: 'Bent-Over Dumbbell Row',
        shortLabel: 'Bent-Over Row',
        animKey: 'row',
        props: ['dumbbells'],
        highlightedMuscles: ['back', 'biceps', 'forearms', 'spine'],
        muscleLabels: ['Lats', 'Rhomboids', 'Biceps'],
        summary: 'Foundational pulling strength exercise carving upper-back thickness and grip power.',
        startPosition: 'Hinge torso to 45° with flat spine, soft knees, dumbbells hanging straight below shoulders.',
        finishPosition: 'Hold weights briefly tight beside lower ribs squeezing shoulder blades hard.',
        postureCues: 'Keep neck neutral in line with your spine—avoid craning head upward.',
        breathingCues: 'Exhale sweeping elbows backward toward hips; inhale lowering under tension.',
        controlledMovement: 'Sweep dumbbells in a J-curve rather than pulling straight vertically.',
        commonMistakes: ['Rounding upper or lower back', 'Standing upright while jerking weights', 'Shrugging traps'],
        beginnerAlternative: 'Support one hand on a sturdy bench for single-arm dumbbell rows.',
        safetyPrecautions: 'Brace your abs continuously to protect the lower back during the hinge.',
        voiceScript: 'Flat strong back at forty-five degrees! Drive elbows toward your hip pockets and squeeze shoulder blades together!',
        subtitles: [
          'Hinge to forty-five degrees with rigid neutral spine.',
          'Sweep elbows back in smooth arc toward hip pockets.',
          'Pause one second pinching shoulder blades firmly together.',
          'Lower dumbbells fully to stretch lats smoothly.'
        ],
        plans: {
          Beginner: { sets: '3 Sets', reps: '10 Reps', durationSec: 45, restSec: 60, tempoNote: 'Focus flat hinge' },
          Intermediate: { sets: '4 Sets', reps: '12 Reps', durationSec: 55, restSec: 60, tempoNote: '1s ribcage squeeze' },
          Advanced: { sets: '4 Sets', reps: '14 Heavy Reps', durationSec: 65, restSec: 75, tempoNote: '3s slow lowering' }
        }
      },
      {
        id: 'dg-bk-pullapart',
        sectionId: 'back',
        name: 'Resistance Band Pull-Apart',
        shortLabel: 'Band Pull-Apart',
        animKey: 'pull_apart',
        props: ['band'],
        highlightedMuscles: ['back', 'shoulders'],
        muscleLabels: ['Rear Delts', 'Mid Traps', 'Rhomboids'],
        summary: 'Corrects rounded shoulders and strengthens upper-back stabilizers anywhere.',
        startPosition: 'Hold resistance band horizontally at shoulder height with slight tension.',
        finishPosition: 'Stretch band across collarbone squeezing upper back firmly.',
        postureCues: 'Keep shoulders dropped away from ears and ribs locked neatly down.',
        breathingCues: 'Exhale spreading hands wide; inhale fighting band elasticity back.',
        controlledMovement: 'Maintain smooth horizontal tension—never let band snap slack.',
        commonMistakes: ['Arching lower back', 'Shrugging shoulders up', 'Letting band recoil rapidly'],
        beginnerAlternative: 'Grip the band wider for lighter resistance.',
        safetyPrecautions: 'Inspect elastic band for small tears before every set.',
        voiceScript: 'Arms long, shoulders down! Pull wide across your collarbone and fight the band snapping back!',
        subtitles: [
          'Hold band straight ahead with light pre-tension.',
          'Exhale and sweep hands horizontally wide apart.',
          'Touch band lightly to chest pinching shoulder blades.',
          'Control smooth two-second return without shrugging.'
        ],
        plans: {
          Beginner: { sets: '3 Sets', reps: '12 Reps', durationSec: 40, restSec: 35, tempoNote: 'Light band' },
          Intermediate: { sets: '3 Sets', reps: '18 Reps', durationSec: 50, restSec: 30, tempoNote: '1s chest pause' },
          Advanced: { sets: '4 Sets', reps: '22 Reps', durationSec: 60, restSec: 30, tempoNote: 'Constant tension' }
        }
      },
      {
        id: 'dg-bk-superman',
        sectionId: 'back',
        name: 'Superman Back Extension',
        shortLabel: 'Superman',
        animKey: 'superman',
        props: ['mat'],
        highlightedMuscles: ['spine', 'back', 'glutes', 'hamstrings'],
        muscleLabels: ['Lower Back', 'Glutes', 'Upper Back'],
        summary: 'Zero-equipment spinal strength builder protecting against lower-back fatigue.',
        startPosition: 'Lie face down on mat with arms extended long overhead and toes pointed.',
        finishPosition: 'Lower chest and thighs gently to mat with smooth exhale.',
        postureCues: 'Keep eyes gazing down at the mat so your neck stays long.',
        breathingCues: 'Exhale lifting chest and thighs softly; inhale lowering cleanly.',
        controlledMovement: 'Focus on length rather than forcing extreme height.',
        commonMistakes: ['Jerking head sharply backward', 'Bending knees heavily', 'Dropping down rapidly'],
        beginnerAlternative: 'Lift opposite arm and leg one pair at a time.',
        safetyPrecautions: 'Keep the lift mild and completely pain-free if you have lower-back sensitivity.',
        voiceScript: 'Reach fingers long ahead and toes behind! Lift softly off the mat squeezing glutes and lower back!',
        subtitles: [
          'Lie flat face down with arms and legs extended long.',
          'Engage glutes and lift chest gently off the mat.',
          'Hold two calm heartbeats keeping gaze straight down.',
          'Lower smoothly under control to starting floor contact.'
        ],
        plans: {
          Beginner: { sets: '3 Sets', reps: '10 Holds', durationSec: 35, restSec: 30, tempoNote: '1s gentle lift' },
          Intermediate: { sets: '3 Sets', reps: '14 Holds', durationSec: 45, restSec: 25, tempoNote: '2s peak hold' },
          Advanced: { sets: '4 Sets', reps: '16 Holds', durationSec: 55, restSec: 25, tempoNote: '3s isometric lock' }
        }
      }
    ]
  },

  // 8. ARM WORKOUTS
  {
    id: 'arms',
    order: 8,
    title: 'Arm Workouts',
    shortTitle: 'Arms',
    subtitle: 'Sculpt defined biceps, horseshoe triceps, and strong forearms.',
    timeTag: 'ARM PUMP',
    exercises: [
      {
        id: 'dg-ar-bicep-curl',
        sectionId: 'arms',
        name: 'Strict Standing Bicep Curl',
        shortLabel: 'Bicep Curl',
        animKey: 'bicep_curl',
        props: ['dumbbells'],
        highlightedMuscles: ['biceps', 'forearms'],
        muscleLabels: ['Biceps', 'Forearms'],
        summary: 'Clean isolation curl building peak bicep shape and arm strength.',
        startPosition: 'Stand tall, dumbbells held with palms facing forward and elbows pinned to ribs.',
        finishPosition: 'Fully straighten elbows at bottom stretch between every rep.',
        postureCues: 'Glue upper arms stationary against your sides so shoulders never swing.',
        breathingCues: 'Exhale curling upward smoothly; inhale resisting 3 seconds downward.',
        controlledMovement: 'Twist pinkies slightly upward at the peak for maximum bicep contraction.',
        commonMistakes: ['Swinging hips to heave weights up', 'Shrugging shoulders forward', 'Half-lower range'],
        beginnerAlternative: 'Stand with your back resting lightly against a wall to eliminate swinging.',
        safetyPrecautions: 'Keep wrists straight and neutral without curling knuckles back.',
        voiceScript: 'Pin those elbows tight to your ribs! Curl high, squeeze your biceps hard at the top, and lower for three full seconds!',
        subtitles: [
          'Pin elbows quietly beside ribs with palms facing forward.',
          'Exhale curling dumbbells smoothly toward front shoulders.',
          'Hold one full second peak squeeze at the top.',
          'Lower slowly for three full seconds to full extension.'
        ],
        plans: {
          Beginner: { sets: '3 Sets', reps: '10 Reps', durationSec: 40, restSec: 45, tempoNote: 'Strict zero-swing' },
          Intermediate: { sets: '4 Sets', reps: '12 Reps', durationSec: 50, restSec: 45, tempoNote: '2-1-3 tempo' },
          Advanced: { sets: '4 Sets', reps: '15 Reps', durationSec: 60, restSec: 40, tempoNote: 'Slow eccentric pump' }
        }
      },
      {
        id: 'dg-ar-hammer-curl',
        sectionId: 'arms',
        name: 'Neutral Hammer Curl',
        shortLabel: 'Hammer Curl',
        animKey: 'hammer_curl',
        props: ['dumbbells'],
        highlightedMuscles: ['biceps', 'forearms'],
        muscleLabels: ['Brachialis', 'Biceps', 'Forearms'],
        summary: 'Builds thicker arm width and iron grip strength through a neutral wrist line.',
        startPosition: 'Hold dumbbells at sides with palms facing inward toward your thighs.',
        finishPosition: 'Return smoothly to neutral dead hang without bouncing.',
        postureCues: 'Chest tall, abs gently braced, wrists completely neutral like holding hammers.',
        breathingCues: 'Exhale lifting smoothly; inhale controlling descent.',
        controlledMovement: 'Keep elbows tucked back underneath shoulders throughout the curl.',
        commonMistakes: ['Rolling shoulders forward at top', 'Flaring elbows out sideways', 'Dropping rapidly'],
        beginnerAlternative: 'Curl one arm at a time for focused stability.',
        safetyPrecautions: 'Gentle on wrists and elbows compared with straight-bar curls.',
        voiceScript: 'Palms face in like gripping hammers! Curl straight upward cleanly and control the negative down!',
        subtitles: [
          'Stand strong holding dumbbells with neutral inward grip.',
          'Curl weights straight forward keeping wrists rigid.',
          'Squeeze outer bicep and forearm peak at top.',
          'Lower slowly back down to full arm hang.'
        ],
        plans: {
          Beginner: { sets: '3 Sets', reps: '10 Reps', durationSec: 40, restSec: 45, tempoNote: 'Light neutral grip' },
          Intermediate: { sets: '3 Sets', reps: '14 Reps', durationSec: 50, restSec: 45, tempoNote: 'Strict alternating/dual' },
          Advanced: { sets: '4 Sets', reps: '16 Reps', durationSec: 60, restSec: 40, tempoNote: '3s slow negative' }
        }
      },
      {
        id: 'dg-ar-tricep-dip',
        sectionId: 'arms',
        name: 'Bench Tricep Dip',
        shortLabel: 'Tricep Dip',
        animKey: 'tricep_dip',
        props: ['bench'],
        highlightedMuscles: ['triceps', 'shoulders', 'chest'],
        muscleLabels: ['Triceps', 'Front Shoulders'],
        summary: 'Powerful bodyweight arm finisher shaping the back of the upper arms.',
        startPosition: 'Grip edge of a sturdy bench behind hips with fingers facing forward and knees bent.',
        finishPosition: 'Press upward smoothly through palms squeezing triceps to full extension.',
        postureCues: 'Keep hips grazing closely down the front edge of the bench—not drifting forward.',
        breathingCues: 'Inhale lowering hips calmly; exhale driving tall.',
        controlledMovement: 'Stop descent when upper arms reach parallel with the floor (90° elbow).',
        commonMistakes: ['Dropping too deep below 90°', 'Letting shoulders shrug into ears', 'Pushing with legs'],
        beginnerAlternative: 'Keep knees bent at 90° with feet flat close to the bench to reduce body weight.',
        safetyPrecautions: 'Avoid deep dips if experiencing anterior shoulder tightness.',
        voiceScript: 'Keep your back close to the bench! Bend elbows straight back to ninety degrees and push strong through your triceps!',
        subtitles: [
          'Plant palms tightly on bench edge with chest tall.',
          'Lower hips smoothly keeping elbows pointed straight back.',
          'Pause briefly when elbows hit crisp ninety degrees.',
          'Exhale pushing straight up squeezing back of arms.'
        ],
        plans: {
          Beginner: { sets: '3 Sets', reps: '8 Bent-Knee', durationSec: 35, restSec: 50, tempoNote: 'Feet closer = easier' },
          Intermediate: { sets: '3 Sets', reps: '12 Reps', durationSec: 45, restSec: 50, tempoNote: 'Controlled 90° depth' },
          Advanced: { sets: '4 Sets', reps: '16 Straight-Leg', durationSec: 55, restSec: 45, tempoNote: '2s bottom pause' }
        }
      }
    ]
  },

  // 9. LEG WORKOUTS
  {
    id: 'legs',
    order: 9,
    title: 'Leg Workouts',
    shortTitle: 'Legs',
    subtitle: 'Build powerful quads, glutes, hamstrings, and resilient knees.',
    timeTag: 'LEG DAY',
    exercises: [
      {
        id: 'dg-lg-squat',
        sectionId: 'legs',
        name: 'Bodyweight Tempo Squat',
        shortLabel: 'Tempo Squat',
        animKey: 'squat',
        props: [],
        highlightedMuscles: ['quads', 'glutes', 'hamstrings', 'calves'],
        muscleLabels: ['Quadriceps', 'Glutes', 'Hamstrings'],
        summary: 'Foundational leg exercise building knee stability, mobility, and clean lower-body power.',
        startPosition: 'Stand feet shoulder-width apart with toes turned slightly outward 10–15°.',
        finishPosition: 'Stand fully tall pressing feet evenly into the floor.',
        postureCues: 'Keep heels glued down, chest lifted proud, and spine neutral.',
        breathingCues: 'Inhale bracing core before sitting back; exhale strongly rising up.',
        controlledMovement: 'Lower for 3 full seconds, pause 1 second at parallel depth, stand crisp.',
        commonMistakes: ['Knees caving inward', 'Bouncing off bottom fast', 'Rising onto toes'],
        beginnerAlternative: 'Squat gently to a sturdy chair seat and stand tall immediately.',
        safetyPrecautions: 'Train barefoot or in flat supportive athletic sneakers for clean balance.',
        voiceScript: 'Feet rooted flat! Three seconds lowering smoothly, pause strong at parallel, and drive tall through your heels!',
        subtitles: [
          'Stand shoulder-width with toes turned slightly out.',
          'Inhale and sit hips back cleanly with tall chest.',
          'Pause one full beat at parallel knee depth.',
          'Exhale pressing floor away to upright lockout.'
        ],
        plans: {
          Beginner: { sets: '3 Sets', reps: '10 Reps', durationSec: 40, restSec: 50, tempoNote: 'Box/chair option' },
          Intermediate: { sets: '4 Sets', reps: '15 Reps', durationSec: 55, restSec: 50, tempoNote: '3-1-1 tempo' },
          Advanced: { sets: '4 Sets', reps: '20 Reps', durationSec: 65, restSec: 45, tempoNote: '3-2-1 burn' }
        }
      },
      {
        id: 'dg-lg-lunge',
        sectionId: 'legs',
        name: 'Alternating Reverse Lunges',
        shortLabel: 'Reverse Lunge',
        animKey: 'lunge',
        props: [],
        highlightedMuscles: ['glutes', 'quads', 'hamstrings'],
        muscleLabels: ['Glutes', 'Quads', 'Single-Leg Balance'],
        summary: 'Knee-friendly single-leg strength move fixing left/right leg imbalances.',
        startPosition: 'Stand tall with hips facing straight ahead and hands framing chest or holding sides.',
        finishPosition: 'Drive through front heel bringing rear foot smoothly back to start.',
        postureCues: 'Aim for clean 90° bend in both knees with torso tall and slight forward athletic lean.',
        breathingCues: 'Inhale stepping back and lowering; exhale standing tall.',
        controlledMovement: 'Hover rear knee 1 inch off floor without slamming it down.',
        commonMistakes: ['Stepping on a narrow tightrope line', 'Slamming back knee into ground', 'Pushing off back toe'],
        beginnerAlternative: 'Hold lightly onto a sturdy wall or chair for extra balance.',
        safetyPrecautions: 'Keep front knee tracking over middle toes rather than collapsing inside.',
        voiceScript: 'Step back wide for stability! Drop both knees to ninety degrees and drive cleanly through your front heel!',
        subtitles: [
          'Start tall with hips square and chest upright.',
          'Step rear foot cleanly back onto ball of foot.',
          'Lower softly into dual ninety-degree knee bends.',
          'Exhale pushing through front heel back to standing.'
        ],
        plans: {
          Beginner: { sets: '3 Sets', reps: '8 / Leg', durationSec: 45, restSec: 50, tempoNote: 'Support optional' },
          Intermediate: { sets: '3 Sets', reps: '12 / Leg', durationSec: 55, restSec: 50, tempoNote: 'Crisp hover' },
          Advanced: { sets: '4 Sets', reps: '14 / Leg', durationSec: 65, restSec: 45, tempoNote: 'Add light dumbbells' }
        }
      },
      {
        id: 'dg-lg-monster-walk',
        sectionId: 'legs',
        name: 'Banded Lateral Monster Walk',
        shortLabel: 'Monster Walk',
        animKey: 'monster_walk',
        props: ['band'],
        highlightedMuscles: ['glutes', 'hips', 'quads'],
        muscleLabels: ['Gluteus Medius', 'Hips', 'Quads'],
        summary: 'Activates outer hip stabilizers and sculpts firm glutes while protecting knees.',
        startPosition: 'Loop resistance band above knees and drop into a quarter squat.',
        finishPosition: 'Maintain constant width between shoes at the end of every side step.',
        postureCues: 'Push knees firmly outward against the elastic band and keep toes pointing forward.',
        breathingCues: 'Steady calm nasal breaths throughout lateral steps.',
        controlledMovement: 'Avoid bobbing head up and down as you step sideways.',
        commonMistakes: ['Letting feet touch together', 'Knees caving inward', 'Turning toes wide outward'],
        beginnerAlternative: 'Use a light loop band and smaller controlled side steps.',
        safetyPrecautions: 'Keep band flat above knees so it never digs directly into kneecaps.',
        voiceScript: 'Stay low in your quarter squat! Push knees outward against the band and keep steady tension every step!',
        subtitles: [
          'Loop band flat just above knees in quarter squat.',
          'Step sideways smoothly keeping constant outward pressure.',
          'Control trailing foot without letting elastic go slack.',
          'Match equal controlled steps left and right.'
        ],
        plans: {
          Beginner: { sets: '2 Sets', reps: '8 Steps / Side', durationSec: 40, restSec: 40, tempoNote: 'Light band' },
          Intermediate: { sets: '3 Sets', reps: '12 Steps / Side', durationSec: 50, restSec: 35, tempoNote: 'Medium band' },
          Advanced: { sets: '4 Sets', reps: '16 Steps / Side', durationSec: 60, restSec: 30, tempoNote: 'Heavy glute burn' }
        }
      }
    ]
  },

  // 10. WEIGHT-LOSS EXERCISES
  {
    id: 'weight_loss',
    order: 10,
    title: 'Weight-Loss Exercises',
    shortTitle: 'Fat Burn',
    subtitle: 'High-output metabolic drills burning calories fast with zero guesswork.',
    timeTag: 'FAT BURN',
    exercises: [
      {
        id: 'dg-wl-mountain-climber',
        sectionId: 'weight_loss',
        name: 'Piston Mountain Climbers',
        shortLabel: 'Mountain Climbers',
        animKey: 'mountain_climber',
        props: ['mat'],
        highlightedMuscles: ['abs', 'hips', 'shoulders', 'quads'],
        muscleLabels: ['Lower Abs', 'Hip Flexors', 'Cardio'],
        summary: 'Total-body calorie torch strengthening core and shoulders at sprint pace.',
        startPosition: 'Strong high plank position with palms pressing firmly beneath shoulders.',
        finishPosition: 'Control knees down smoothly to mat and walk hands back slowly.',
        postureCues: 'Keep hips level with shoulders—avoid bouncing butt upward.',
        breathingCues: 'Fast rhythmic exhales matching your knee drive tempo.',
        controlledMovement: 'Drive knee strictly forward beneath chest without swinging hips sideways.',
        commonMistakes: ['Piking hips sharply upward', 'Shoulders drifting far behind wrists', 'Holding breath'],
        beginnerAlternative: 'Step knees smoothly inward one at a time at slow controlled speed.',
        safetyPrecautions: 'Elevate hands on a sturdy bench if wrists or lower back feel strained.',
        voiceScript: 'Lock your plank flat! Fire knees straight toward your chest like pistons and keep steady exhales!',
        subtitles: [
          'Anchor palms flat directly under strong shoulders.',
          'Drive right knee swiftly inward under your ribcage.',
          'Keep hips low and level during mid-air switch.',
          'Drive alternating knees continuously with rhythmic breath.'
        ],
        plans: {
          Beginner: { sets: '3 Sets', reps: '20s Slow Step', durationSec: 20, restSec: 40, tempoNote: 'Controlled step-ins' },
          Intermediate: { sets: '4 Sets', reps: '35s Piston', durationSec: 35, restSec: 30, tempoNote: 'Brisk steady pace' },
          Advanced: { sets: '5 Sets', reps: '45s Sprint', durationSec: 45, restSec: 20, tempoNote: 'Maximum fat-burn speed' }
        }
      },
      {
        id: 'dg-wl-jump-rope',
        sectionId: 'weight_loss',
        name: 'Speed Jump Rope (or Ghost Skip)',
        shortLabel: 'Jump Rope',
        animKey: 'jump_rope',
        props: ['jump_rope'],
        highlightedMuscles: ['calves', 'forearms', 'quads'],
        muscleLabels: ['Calves', 'Forearms', 'Cardio Engine'],
        summary: 'One of the highest-calorie-burning drills for lean conditioning and footwork.',
        startPosition: 'Stand tall holding handles near hip pockets with elbows tucked closely to ribs.',
        finishPosition: 'Land smoothly into a calm walk to lower heart rate safely.',
        postureCues: 'Turn the rope strictly from your wrists—keep upper arms nearly motionless.',
        breathingCues: 'Smooth rhythmic nasal breaths keeping jaw and shoulders relaxed.',
        controlledMovement: 'Bounce just 1 inch above the floor with quiet elastic knees.',
        commonMistakes: ['Swinging entire arms wide', 'Jumping way too high', 'Landing heavily on flat heels'],
        beginnerAlternative: 'Perform "ghost skipping" without a rope so you build smooth rhythm with zero trips.',
        safetyPrecautions: 'Use cushioned athletic sneakers on shock-absorbing mats or rubber floors.',
        voiceScript: 'Tuck elbows tight to your ribs and spin cleanly from your wrists! Light one-inch bounce—no heavy stomping!',
        subtitles: [
          'Tuck elbows close to ribs with wrists beside hips.',
          'Flick small crisp circles strictly using your wrists.',
          'Clear floor by just one inch on silent forefoot bounce.',
          'Keep shoulders soft and maintain aerobic rhythm.'
        ],
        plans: {
          Beginner: { sets: '3 Sets', reps: '30s Skip/Ghost', durationSec: 30, restSec: 35, tempoNote: 'No-trip ghost option' },
          Intermediate: { sets: '4 Sets', reps: '50s Continuous', durationSec: 50, restSec: 30, tempoNote: '130 RPM rhythm' },
          Advanced: { sets: '5 Sets', reps: '75s HIIT Skip', durationSec: 75, restSec: 25, tempoNote: 'Fast double-cadence' }
        }
      },
      {
        id: 'dg-wl-treadmill-run',
        sectionId: 'weight_loss',
        name: 'Treadmill Interval Jog',
        shortLabel: 'Treadmill Jog',
        animKey: 'run_treadmill',
        props: ['treadmill'],
        highlightedMuscles: ['quads', 'hamstrings', 'calves', 'glutes'],
        muscleLabels: ['Quads', 'Hamstrings', 'Calves'],
        summary: 'Controlled running stride on the Simeon Fitness treadmill boosting aerobic burn.',
        startPosition: 'Start at brisk walking speed and accelerate smoothly into a light jog.',
        finishPosition: 'Drop speed cleanly back to a 2-minute cool-down walk.',
        postureCues: 'Lean gently forward from ankles, keep eyes forward, and drive elbows backward.',
        breathingCues: '2-step inhale / 2-step exhale rhythmic running cadence.',
        controlledMovement: 'Quick light steps landing softly beneath your hips.',
        commonMistakes: ['Over-striding with straight heel strike', 'Clutching side rails', 'Slouching forward'],
        beginnerAlternative: 'Alternate 1 minute brisk walk with 30 seconds gentle jog.',
        safetyPrecautions: 'Attach treadmill safety clip and stay centered on the running belt.',
        voiceScript: 'Stay tall, eyes forward, drive those elbows backward! Light fast footsteps burning clean energy!',
        subtitles: [
          'Keep posture tall with slight forward athletic lean.',
          'Pump bent arms cleanly straight front-to-back.',
          'Land softly beneath your hips on mid-foot.',
          'Hold steady breathing across the full interval.'
        ],
        plans: {
          Beginner: { sets: '3 Rounds', reps: '30s Jog / 60s Walk', durationSec: 30, restSec: 60, tempoNote: 'Easy conversational pace' },
          Intermediate: { sets: '4 Rounds', reps: '60s Jog / 45s Walk', durationSec: 60, restSec: 45, tempoNote: 'Steady 8 km/h' },
          Advanced: { sets: '5 Rounds', reps: '90s Run / 45s Jog', durationSec: 90, restSec: 45, tempoNote: '10 km/h interval' }
        }
      }
    ]
  },

  // 11. FULL-BODY WORKOUTS
  {
    id: 'full_body',
    order: 11,
    title: 'Full-Body Workouts',
    shortTitle: 'Full Body',
    subtitle: 'Complete head-to-toe training hitting strength, power, and cardio together.',
    timeTag: 'TOTAL BODY',
    exercises: [
      {
        id: 'dg-fb-burpee',
        sectionId: 'full_body',
        name: 'Athletic Burpee Leap',
        shortLabel: 'Burpee',
        animKey: 'burpee',
        props: [],
        highlightedMuscles: ['chest', 'quads', 'glutes', 'abs', 'shoulders'],
        muscleLabels: ['Full Body', 'Chest', 'Legs', 'Cardio'],
        summary: 'Unmatched total-body conditioning exercise uniting squat, push-up, and jump.',
        startPosition: 'Stand tall with feet shoulder-width apart and clear space behind you.',
        finishPosition: 'Absorb landing smoothly through soft knees ready for next rep.',
        postureCues: 'Snap feet flat outside your hands before standing up—avoid rounded back lifts.',
        breathingCues: 'Exhale going into plank, inhale briefly, exhale powerfully leaping upward.',
        controlledMovement: 'Control the drop into plank cleanly without collapsing stomach first.',
        commonMistakes: ['Landing sharply on toes only', 'Sagging lower back during plank snap', 'Holding breath'],
        beginnerAlternative: 'Step back one foot at a time into plank and rise tall with calf raise instead of jumping.',
        safetyPrecautions: 'Keep floors dry and non-slip; drop the push-up if fatigued.',
        voiceScript: 'Plant hands clean, hit your rigid plank, snap feet flat forward, and explode sky high!',
        subtitles: [
          'Drop into squat and plant palms firmly shoulder-width.',
          'Shoot feet cleanly back into strong rigid plank line.',
          'Snap feet forward flat beside outer hands.',
          'Explode vertically reaching overhead with soft landing.'
        ],
        plans: {
          Beginner: { sets: '3 Sets', reps: '6 Step-Backs', durationSec: 35, restSec: 60, tempoNote: 'Zero-jump option' },
          Intermediate: { sets: '3 Sets', reps: '10 Full Burpees', durationSec: 45, restSec: 50, tempoNote: 'Crisp steady rhythm' },
          Advanced: { sets: '4 Sets', reps: '15 Explosive', durationSec: 60, restSec: 40, tempoNote: 'Full chest-to-floor' }
        }
      },
      {
        id: 'dg-fb-sumo-squat',
        sectionId: 'full_body',
        name: 'Sumo Squat & Reach',
        shortLabel: 'Sumo Squat',
        animKey: 'sumo_squat',
        props: [],
        highlightedMuscles: ['quads', 'glutes', 'hips', 'abs'],
        muscleLabels: ['Inner Thighs', 'Glutes', 'Quads'],
        summary: 'Wide-stance squat building hip mobility, inner thigh tone, and upright strength.',
        startPosition: 'Stand wide with toes turned outward about 35 degrees and tall chest.',
        finishPosition: 'Drive strongly through outer heels squeezing glutes at lockout.',
        postureCues: 'Track knees out directly along the line of your toes throughout descent.',
        breathingCues: 'Inhale descending; exhale driving tall.',
        controlledMovement: 'Pause 1 full second deep at bottom depth for inner-thigh engagement.',
        commonMistakes: ['Knees collapsing inward', 'Hinging far forward', 'Short-cutting depth'],
        beginnerAlternative: 'Shorten stance slightly and hold a sturdy wall for upright guidance.',
        safetyPrecautions: 'Adjust stance width so hips and knees feel totally natural.',
        voiceScript: 'Wide proud stance, knees track over toes! Sit deep, pause strong, and stand tall squeezing glutes!',
        subtitles: [
          'Set wide stance with toes angled gently outward.',
          'Inhale lowering hips straight down between ankles.',
          'Hold crisp bottom pause with spine tall and proud.',
          'Exhale pressing through heels to full lockout.'
        ],
        plans: {
          Beginner: { sets: '3 Sets', reps: '10 Reps', durationSec: 40, restSec: 45, tempoNote: 'Comfortable depth' },
          Intermediate: { sets: '4 Sets', reps: '14 Reps', durationSec: 50, restSec: 45, tempoNote: '1s bottom pause' },
          Advanced: { sets: '4 Sets', reps: '18 Reps', durationSec: 60, restSec: 40, tempoNote: 'Pulse at bottom' }
        }
      },
      {
        id: 'dg-fb-shadow-box',
        sectionId: 'full_body',
        name: 'Shadow Boxing Combo',
        shortLabel: 'Shadow Box',
        animKey: 'shadow_box',
        props: [],
        highlightedMuscles: ['shoulders', 'obliques', 'back', 'quads'],
        muscleLabels: ['Shoulders', 'Obliques', 'Cardio'],
        summary: 'Fast athletic footwork and rotational punches melting stress and calories.',
        startPosition: 'Guard stance with fists up near cheeks, elbows tucked, soft athletic bounce.',
        finishPosition: 'Snap fists right back to guard position after every punch.',
        postureCues: 'Pivot back heel and rotate hips so obliques power every cross.',
        breathingCues: 'Crisp sharp exhales on every single jab and cross.',
        controlledMovement: 'Stop arm just shy of violently hyper-extending elbow lock.',
        commonMistakes: ['Dropping hands low near chest', 'Standing stiff flat-footed', 'Punching with arms only'],
        beginnerAlternative: 'Plant feet wider and focus on smooth controlled jab-cross rhythm.',
        safetyPrecautions: 'Maintain clear space around you and snap punches controlled.',
        voiceScript: 'Hands guarding your chin! Pivot that rear hip through each punch and breathe out sharp on every snap!',
        subtitles: [
          'Hold high guard stance with light athletic knees.',
          'Snap lead jab forward rotating fist smoothly flat.',
          'Pivot rear heel driving hip torque into the cross.',
          'Pull fists straight back to cheekbone guard.'
        ],
        plans: {
          Beginner: { sets: '3 Sets', reps: '30s Steady', durationSec: 30, restSec: 35, tempoNote: 'Smooth jab-cross' },
          Intermediate: { sets: '4 Sets', reps: '45s Combos', durationSec: 45, restSec: 30, tempoNote: 'Crisp hip torque' },
          Advanced: { sets: '4 Sets', reps: '60s Fast Flow', durationSec: 60, restSec: 25, tempoNote: 'High-speed footwork' }
        }
      }
    ]
  },

  // 12. AFTERNOON FITNESS ROUTINES
  {
    id: 'afternoon_routines',
    order: 12,
    title: 'Afternoon Fitness Routines',
    shortTitle: 'Afternoon',
    subtitle: 'Beat the midday slump with quick desk-break activation & posture resets.',
    timeTag: '02:00 PM',
    exercises: [
      {
        id: 'dg-af-wall-sit',
        sectionId: 'afternoon_routines',
        name: 'Wall Sit Endurance Hold',
        shortLabel: 'Wall Sit',
        animKey: 'wall_sit',
        props: [],
        highlightedMuscles: ['quads', 'glutes', 'abs'],
        muscleLabels: ['Quadriceps', 'Glutes', 'Mental Grit'],
        summary: 'Zero-sweat afternoon leg energizer waking circulation after long sitting hours.',
        startPosition: 'Press shoulders and lower back flat against a sturdy wall, slide to 90° knees.',
        finishPosition: 'Press hands on wall gently to slide safely upward out of the hold.',
        postureCues: 'Keep knees directly over ankles and keep hands off your thighs.',
        breathingCues: 'Deep calm nasal breaths—stay relaxed while quads burn.',
        controlledMovement: 'Hold rock steady without letting knees drift forward or inward.',
        commonMistakes: ['Pushing hands down on knees', 'Sliding too high or too low', 'Holding breath'],
        beginnerAlternative: 'Sit at a shallower 120° angle for shorter 20-second holds.',
        safetyPrecautions: 'Ensure feet wear grippy sneakers on a non-slip floor.',
        voiceScript: 'Pin your back flat on the wall, thighs horizontal, hands off knees! Calm steady breaths—own the burn!',
        subtitles: [
          'Press shoulders and lower spine flush against wall.',
          'Slide smoothly until knees and hips sit at 90 degrees.',
          'Keep hands clear of thighs and drive through heels.',
          'Breathe calmly and hold rock-steady posture.'
        ],
        plans: {
          Beginner: { sets: '3 Sets', reps: '20s Hold', durationSec: 20, restSec: 40, tempoNote: 'Gentle wall angle' },
          Intermediate: { sets: '3 Sets', reps: '40s Hold', durationSec: 40, restSec: 35, tempoNote: 'Strict 90° lock' },
          Advanced: { sets: '4 Sets', reps: '60s Hold', durationSec: 60, restSec: 30, tempoNote: 'Full endurance hold' }
        }
      },
      {
        id: 'dg-af-bird-dog',
        sectionId: 'afternoon_routines',
        name: 'Bird-Dog Spine Stabilizer',
        shortLabel: 'Bird-Dog',
        animKey: 'bird_dog',
        props: ['mat'],
        highlightedMuscles: ['spine', 'glutes', 'abs', 'shoulders'],
        muscleLabels: ['Lower Back', 'Glutes', 'Deep Core'],
        summary: 'Ideal midday posture reset combating hours of sitting and screen hunching.',
        startPosition: 'Tabletop on hands and knees with neutral flat spine.',
        finishPosition: 'Return arm and knee quietly to mat before gliding to opposite side.',
        postureCues: 'Keep hips completely square like balancing a bottle of water across your back.',
        breathingCues: 'Exhale extending long; inhale returning softly to center.',
        controlledMovement: 'Pause 2 full seconds horizontally squeezing glute cleanly.',
        commonMistakes: ['Twisting hips sideways', 'Hyper-arching lower back', 'Looking straight upward'],
        beginnerAlternative: 'Extend just one leg straight back at a time while keeping both palms planted.',
        safetyPrecautions: 'Cushion knees with a folded mat if training on hard tiles.',
        voiceScript: 'Balance a glass of water on your back! Reach opposite hand forward and heel straight behind with zero twist!',
        subtitles: [
          'Start in steady quadruped tabletop with braced midline.',
          'Exhale extending right arm and left heel long.',
          'Freeze two full seconds keeping hips completely level.',
          'Return smoothly and switch pairs under control.'
        ],
        plans: {
          Beginner: { sets: '2 Sets', reps: '8 / Side', durationSec: 40, restSec: 25, tempoNote: '1s reach pause' },
          Intermediate: { sets: '3 Sets', reps: '10 / Side', durationSec: 50, restSec: 25, tempoNote: '2s horizontal lock' },
          Advanced: { sets: '4 Sets', reps: '12 / Side', durationSec: 60, restSec: 20, tempoNote: 'Slow anti-twist' }
        }
      },
      {
        id: 'dg-af-chest-opener',
        sectionId: 'afternoon_routines',
        name: 'Afternoon Chest & Posture Opener',
        shortLabel: 'Chest Opener',
        animKey: 'chest_opener',
        props: [],
        highlightedMuscles: ['chest', 'back', 'shoulders'],
        muscleLabels: ['Chest', 'Rear Delts', 'Posture'],
        summary: 'Instantly opens rounded desk shoulders and restores deep afternoon lung capacity.',
        startPosition: 'Stand tall with arms straight forward at shoulder level.',
        finishPosition: 'Return arms smoothly together keeping shoulder blades relaxed down.',
        postureCues: 'Keep chin softly tucked and ribs flat so opening comes from your chest, not lower back.',
        breathingCues: 'Deep chest-expanding inhale as arms open wide; slow exhale returning.',
        controlledMovement: 'Pause 2 full seconds with arms swept wide and palms open.',
        commonMistakes: ['Shrugging shoulders up', 'Flaring lower ribs outward', 'Rushing back and forth'],
        beginnerAlternative: 'Sit upright on your chair edge while performing gentle open-arm sweeps.',
        safetyPrecautions: 'Open gently within a comfortable pain-free range.',
        voiceScript: 'Open wide across your collarbones and take a huge afternoon breath! Reset that proud athletic posture!',
        subtitles: [
          'Stand tall raising straight arms forward at chest height.',
          'Inhale deeply sweeping hands wide apart.',
          'Hold two seconds opening chest and squeezing upper back.',
          'Exhale softly returning arms to starting line.'
        ],
        plans: {
          Beginner: { sets: '2 Sets', reps: '10 Sweeps', durationSec: 35, restSec: 20, tempoNote: 'Relaxed desk break' },
          Intermediate: { sets: '3 Sets', reps: '12 Sweeps', durationSec: 45, restSec: 15, tempoNote: '2s wide pause' },
          Advanced: { sets: '3 Sets', reps: '15 Sweeps', durationSec: 55, restSec: 15, tempoNote: 'Add light band' }
        }
      }
    ]
  },

  // 13. EVENING STRETCHING
  {
    id: 'evening_stretching',
    order: 13,
    title: 'Evening Stretching',
    shortTitle: 'Evening Stretch',
    subtitle: 'Unwind tight hips, back, and legs to prepare your body for restorative sleep.',
    timeTag: '07:30 PM',
    exercises: [
      {
        id: 'dg-es-hip-flexor',
        sectionId: 'evening_stretching',
        name: 'Half-Kneeling Hip Flexor Melt',
        shortLabel: 'Hip Flexor',
        animKey: 'hip_flexor_stretch',
        props: ['mat'],
        highlightedMuscles: ['hips', 'quads', 'glutes'],
        muscleLabels: ['Hip Flexors', 'Psoas', 'Quads'],
        summary: 'Releases deep front-hip tightness caused by commuting and office sitting.',
        startPosition: 'Half-kneeling 90/90 stance on mat with back knee cushioned.',
        finishPosition: 'Switch sides gently matching the exact same calm hold duration.',
        postureCues: 'Tuck tailbone gently under and squeeze trailing glute BEFORE gliding forward.',
        breathingCues: 'Long calm 4-second exhales melting tightness out of the front hip.',
        controlledMovement: 'Glide forward only 1–2 inches until feeling a smooth clean stretch.',
        commonMistakes: ['Over-arching lower back to lean forward', 'Ignoring trailing glute squeeze', 'Rushing sides'],
        beginnerAlternative: 'Place a pillow under back knee and hold a nearby chair for balance.',
        safetyPrecautions: 'Keep front knee stacked cleanly over ankle.',
        voiceScript: 'Tuck your tailbone under and squeeze that back glute! Glide gently forward and let your hips melt open.',
        subtitles: [
          'Set 90/90 half-kneeling stance with back knee cushioned.',
          'Tuck tailbone under engaging trailing glute firmly.',
          'Glide gently forward raising same-side arm tall.',
          'Hold calm deep exhales softening hip tension.'
        ],
        plans: {
          Beginner: { sets: '2 Sets', reps: '25s / Side', durationSec: 50, restSec: 15, tempoNote: 'Gentle release' },
          Intermediate: { sets: '2 Sets', reps: '35s / Side', durationSec: 70, restSec: 15, tempoNote: 'Deep tuck hold' },
          Advanced: { sets: '3 Sets', reps: '45s / Side', durationSec: 90, restSec: 15, tempoNote: 'Overhead reach' }
        }
      },
      {
        id: 'dg-es-cobra-child',
        sectionId: 'evening_stretching',
        name: 'Cobra to Child’s Pose Flow',
        shortLabel: 'Cobra → Child',
        animKey: 'cobra_child_pose',
        props: ['mat'],
        highlightedMuscles: ['spine', 'back', 'abs', 'hips'],
        muscleLabels: ['Lower Back', 'Lats', 'Hips'],
        summary: 'Gentle evening decompression wave elongating the entire spine before bed.',
        startPosition: 'Lie prone on mat with palms beside lower ribs.',
        finishPosition: 'Sit hips calmly back onto heels walking fingertips forward long.',
        postureCues: 'Keep shoulders dropped away from ears during Cobra lift.',
        breathingCues: 'Inhale gently rising into Cobra; exhale long gliding back into Child’s Pose.',
        controlledMovement: 'Slow unhurried transitions guided entirely by your breath.',
        commonMistakes: ['Shrugging neck into shoulders', 'Forcing steep lumbar arch', 'Rushing back and forth'],
        beginnerAlternative: 'Keep forearms resting on mat for a gentler Baby Cobra lift.',
        safetyPrecautions: 'Keep lower-back extension mild and comfortable.',
        voiceScript: 'Inhale calmly lifting chest into soft Cobra, then exhale drifting all the way back into restful Child’s Pose.',
        subtitles: [
          'Plant palms beside ribs with tops of feet relaxed.',
          'Inhale gently pressing chest forward into Cobra.',
          'Exhale drifting hips backward straight toward heels.',
          'Walk fingertips forward breathing wide into ribs.'
        ],
        plans: {
          Beginner: { sets: '2 Sets', reps: '6 Slow Waves', durationSec: 50, restSec: 20, tempoNote: 'Baby cobra option' },
          Intermediate: { sets: '3 Sets', reps: '8 Slow Waves', durationSec: 70, restSec: 15, tempoNote: 'Full exhale rest' },
          Advanced: { sets: '3 Sets', reps: '10 Slow Waves', durationSec: 85, restSec: 15, tempoNote: '3s end pauses' }
        }
      },
      {
        id: 'dg-es-quad-stretch',
        sectionId: 'evening_stretching',
        name: 'Standing Quad Release',
        shortLabel: 'Quad Stretch',
        animKey: 'quad_stretch',
        props: [],
        highlightedMuscles: ['quads', 'hips'],
        muscleLabels: ['Quadriceps', 'Front Thigh'],
        summary: 'Restores leg flexibility and eases knee pull after squats, runs, or stairs.',
        startPosition: 'Stand tall on one soft leg, draw opposite ankle gently toward glute.',
        finishPosition: 'Lower foot softly to floor and switch legs smoothly.',
        postureCues: 'Keep both knees aligned close together side-by-side.',
        breathingCues: 'Slow continuous breathing keeping face and neck completely relaxed.',
        controlledMovement: 'Avoid yanking ankle hard—feel a gentle soothing pull down front thigh.',
        commonMistakes: ['Letting bent knee drift far outward', 'Arching lower back forward', 'Hopping on standing foot'],
        beginnerAlternative: 'Support free hand lightly against a wall or doorway.',
        safetyPrecautions: 'Stop if kneecap feels compressed or sharp pain occurs.',
        voiceScript: 'Keep knees side-by-side, stand tall, and breathe calmly as the front of your thigh lengthens softly.',
        subtitles: [
          'Root standing foot tall with slight micro-bend in knee.',
          'Catch opposite ankle drawing heel gently toward glute.',
          'Align knees side-by-side with neutral upright pelvis.',
          'Hold smooth slow exhales before switching sides.'
        ],
        plans: {
          Beginner: { sets: '2 Sets', reps: '20s / Leg', durationSec: 40, restSec: 15, tempoNote: 'Wall support ok' },
          Intermediate: { sets: '2 Sets', reps: '30s / Leg', durationSec: 60, restSec: 15, tempoNote: 'Tall balance hold' },
          Advanced: { sets: '3 Sets', reps: '40s / Leg', durationSec: 80, restSec: 15, tempoNote: 'Posterior pelvic tuck' }
        }
      }
    ]
  },

  // 14. RECOVERY & RELAXATION
  {
    id: 'recovery_relaxation',
    order: 14,
    title: 'Recovery & Relaxation',
    shortTitle: 'Recovery',
    subtitle: 'Lower cortisol, speed muscle repair, and reset your nervous system.',
    timeTag: 'REST & REPAIR',
    exercises: [
      {
        id: 'dg-rr-box-breathing',
        sectionId: 'recovery_relaxation',
        name: '4-4-4-4 Box Breathing Reset',
        shortLabel: 'Box Breathing',
        animKey: 'box_breathing',
        props: [],
        highlightedMuscles: ['abs', 'chest'],
        muscleLabels: ['Diaphragm', 'Ribcage', 'Nervous System'],
        summary: 'Proven parasympathetic breathing technique rapidly calming heart rate and stress.',
        startPosition: 'Stand or sit tall with relaxed jaw, dropped shoulders, and hands loose.',
        finishPosition: 'Let breathing return to calm effortless natural rhythm.',
        postureCues: 'Expand belly and lower ribs 360° wide rather than lifting shoulders.',
        breathingCues: 'Inhale 4s · Hold 4s · Exhale 4s · Hold empty 4s.',
        controlledMovement: 'Keep face soft and chest smooth throughout every count.',
        commonMistakes: ['Gasping heavily on inhale', 'Tensing shoulders during holds', 'Rushing the 4-second count'],
        beginnerAlternative: 'Use a gentler 3-3-3-3 count while comfortably seated.',
        safetyPrecautions: 'Return to normal breathing immediately if feeling lightheaded.',
        voiceScript: 'Inhale calm through your nose for four, hold steady for four, exhale long for four, and rest quietly for four.',
        subtitles: [
          'Inhale smoothly through nose expanding belly for four seconds.',
          'Hold air peacefully with shoulders dropped for four seconds.',
          'Exhale steadily releasing all tension for four seconds.',
          'Rest empty calmly for four seconds before next cycle.'
        ],
        plans: {
          Beginner: { sets: '1 Session', reps: '4 Calm Cycles', durationSec: 60, restSec: 0, tempoNote: '3-3-3-3 option' },
          Intermediate: { sets: '1 Session', reps: '6 Calm Cycles', durationSec: 96, restSec: 0, tempoNote: '4-4-4-4 steady' },
          Advanced: { sets: '2 Sessions', reps: '8 Deep Cycles', durationSec: 128, restSec: 30, tempoNote: '5-5-5-5 calm mastery' }
        }
      },
      {
        id: 'dg-rr-glute-bridge',
        sectionId: 'recovery_relaxation',
        name: 'Slow Restorative Glute Bridge',
        shortLabel: 'Glute Bridge',
        animKey: 'glute_bridge',
        props: ['mat'],
        highlightedMuscles: ['glutes', 'hamstrings', 'spine'],
        muscleLabels: ['Glutes', 'Hamstrings', 'Lower Back'],
        summary: 'Gently resets hip alignment and relieves lower-back fatigue after standing or training.',
        startPosition: 'Lie supine with knees bent, feet planted flat hip-width close to glutes.',
        finishPosition: 'Roll spine gently back down one vertebra at a time onto the mat.',
        postureCues: 'Keep ribs softly down—straight line from knees through hips to shoulders.',
        breathingCues: 'Exhale gliding hips gently high; inhale lowering slowly.',
        controlledMovement: 'Take 3 calm seconds pausing gently at top with zero strain.',
        commonMistakes: ['Hyper-arching lower back high', 'Splaying knees wide apart', 'Dropping down rapidly'],
        beginnerAlternative: 'Keep lift gentle halfway to focus purely on relaxed glute activation.',
        safetyPrecautions: 'Stop if hamstrings cramp; draw heels slightly closer to glutes.',
        voiceScript: 'Plant heels firmly, squeeze glutes gently to lift hips level, and roll your spine slowly down onto the mat.',
        subtitles: [
          'Anchor heels hip-width apart close to your glutes.',
          'Exhale gently lifting hips through smooth glute squeeze.',
          'Hold clean straight bridge line for three calm seconds.',
          'Roll down slowly one vertebra at a time.'
        ],
        plans: {
          Beginner: { sets: '2 Sets', reps: '10 Gentle Reps', durationSec: 45, restSec: 30, tempoNote: 'Slow recovery flow' },
          Intermediate: { sets: '3 Sets', reps: '12 Holds', durationSec: 55, restSec: 25, tempoNote: '3s top hold' },
          Advanced: { sets: '3 Sets', reps: '15 Slow Holds', durationSec: 65, restSec: 20, tempoNote: '4s vertebra lower' }
        }
      }
    ]
  },

  // 15. NUTRITION & HYDRATION TIPS
  {
    id: 'nutrition_hydration',
    order: 15,
    title: 'Nutrition & Hydration Tips',
    shortTitle: 'Nutrition',
    subtitle: 'Fuel lean muscle, control local portions, and hydrate smartly every day.',
    timeTag: 'DAILY FUEL',
    exercises: [
      {
        id: 'dg-nh-hydration',
        sectionId: 'nutrition_hydration',
        name: 'Pre & Post Workout Hydration Habit',
        shortLabel: 'Hydration Sip',
        animKey: 'hydration_sip',
        props: ['water_bottle'],
        highlightedMuscles: ['abs'],
        muscleLabels: ['Hydration', 'Recovery', 'Energy'],
        summary: 'Maintain peak energy, prevent cramps, and sharpen focus with timed water intake.',
        startPosition: 'Stand relaxed holding your bottle ready; begin mornings with 500 ml clean water.',
        finishPosition: 'Aim for 2.5 to 3.5 litres spread consistently before 7:30 PM.',
        postureCues: 'Drink upright in steady sips rather than gulping a full litre all at once.',
        breathingCues: 'Pair every workout rest timer beep with 2–3 calm sips of cool water.',
        controlledMovement: 'Add a light pinch of natural sea salt or citrus slice on hot sweaty days.',
        commonMistakes: ['Waiting until extremely thirsty to drink', 'Replacing water with sugary sodas', 'Chugging right before sleeping'],
        beginnerAlternative: 'Place one filled bottle beside your desk or training mat all day.',
        safetyPrecautions: 'Consult your physician if managing specific fluid-restriction conditions.',
        voiceScript: 'Water powers every single rep! Drink five hundred mils on waking, sip calmly between sets, and aim for three litres daily!',
        subtitles: [
          'Start every morning with 500 ml of clean cool water.',
          'Take two to three calm sips during each rest timer.',
          'Balance heavy heat sweat with light natural electrolytes.',
          'Finish daily hydration target smoothly before late night.'
        ],
        plans: {
          Beginner: { sets: 'Daily Goal', reps: '2.0 Litres (8 Cups)', durationSec: 30, restSec: 0, tempoNote: 'Steady hourly sips' },
          Intermediate: { sets: 'Daily Goal', reps: '2.8 Litres (11 Cups)', durationSec: 30, restSec: 0, tempoNote: 'Add pre-workout 400ml' },
          Advanced: { sets: 'Daily Goal', reps: '3.5 Litres (14 Cups)', durationSec: 30, restSec: 0, tempoNote: 'Electrolytes on HIIT days' }
        }
      },
      {
        id: 'dg-nh-plate-mastery',
        sectionId: 'nutrition_hydration',
        name: 'Coach Simeon Balanced Plate Rule',
        shortLabel: 'Balanced Plate',
        animKey: 'nutrition_coach',
        props: ['nutrition_bowl', 'water_bottle'],
        highlightedMuscles: ['abs', 'chest'],
        muscleLabels: ['Lean Protein', 'Fiber & Greens', 'Clean Carbs'],
        summary: 'Enjoy real local Nigerian meals while effortlessly controlling calories and fat loss.',
        startPosition: 'Divide every main plate: ½ greens/vegetables, ¼ lean protein, ¼ quality starch.',
        finishPosition: 'Chew slowly and stop calmly around 80% full so energy stays crisp.',
        postureCues: 'Sit calmly away from distracting screens when eating for better digestion.',
        breathingCues: 'Take 2 slow calm breaths before your first bite to cue fullness signals.',
        controlledMovement: 'Limit soup palm oil to 1–2 measured spoons per pot and load up on ugwu/waterleaf.',
        commonMistakes: ['Eating giant late-night swallow portions', 'Cooking soups drowning in excess oil', 'Skipping protein at breakfast'],
        beginnerAlternative: 'Simply add one extra serving of vegetables (ugwu, cabbage, cucumber) to lunch first.',
        safetyPrecautions: 'Focus on whole fresh foods; adjust portions around personal health goals.',
        voiceScript: 'You do not need to starve! Half your plate fresh vegetables, quarter lean protein like fish or eggs, quarter clean rice or swallow—consistency wins!',
        subtitles: [
          'Fill half your plate with crisp greens and vegetables.',
          'Add one palm-sized serving of lean protein every meal.',
          'Keep swallow or rice neatly to one clenched fist.',
          'Control soup oil and eat slowly for lasting fullness.'
        ],
        plans: {
          Beginner: { sets: 'Daily Rule', reps: '1 Balanced Meal/Day', durationSec: 40, restSec: 0, tempoNote: 'Add extra greens' },
          Intermediate: { sets: 'Daily Rule', reps: '2 Balanced Meals/Day', durationSec: 40, restSec: 0, tempoNote: 'Measure fist portions' },
          Advanced: { sets: 'Daily Rule', reps: '3 Precision Meals/Day', durationSec: 40, restSec: 0, tempoNote: 'Timed pre/post protein' }
        }
      }
    ]
  }
];

export function getAllDailyGuideExercises(): DailyGuideExercise[] {
  return DAILY_FITNESS_GUIDE_SECTIONS.flatMap((s) => s.exercises);
}
