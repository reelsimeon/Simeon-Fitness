import femaleModelImg from '../assets/images/female_fitness_model_1789349597521.jpg';
import femalePostureImg from '../assets/images/female_model_postures_1789349738467.jpg';
import femaleAcidwashImg from '../assets/images/female_acidwash_set_1789351804227.jpg';
import femaleContourImg from '../assets/images/female_contour_crop_1789351842673.jpg';
import actionModelsImg from '../assets/images/fitness_models_action_1789349657929.jpg';
import maleModelImg from '../assets/images/male_fitness_model_1789349611035.jpg';
import malePostureImg from '../assets/images/male_model_postures_1789349751567.jpg';
import maleStringerImg from '../assets/images/male_stringer_shoot_1789351824526.jpg';
import malePumpCoverImg from '../assets/images/male_pump_cover_1789351858742.jpg';

// Newly generated photorealistic SF female exercise frames
import sfPushupPlankImg from '../assets/images/sf_model_pushup_plank_1794631025867.jpg';
import sfBentoverRowImg from '../assets/images/sf_model_bentover_row_1794631026201.jpg';
import sfShoulderPressImg from '../assets/images/sf_model_shoulder_press_1794631026624.jpg';
import sfKettlebellSwingImg from '../assets/images/sf_model_kettlebell_swing_1794631026229.jpg';
import sfBandSculptImg from '../assets/images/sf_model_band_sculpt_1794631027213.jpg';
import sfInclineBenchImg from '../assets/images/sf_model_incline_bench_1794631026021.jpg';
import sfCoreBicycleImg from '../assets/images/sf_model_core_bicycle_1794631027670.jpg';
import sfJumpRopeHiitImg from '../assets/images/sf_model_jumprope_hiit_1794631027812.jpg';

// Equipment studio reference assets
import dumbbellsImg from '../assets/images/dumbbells_equipment_1788605399879.jpg';
import bandsImg from '../assets/images/resistance_bands_gear_1788605412635.jpg';
import benchImg from '../assets/images/gym_bench_equipment_1788605424421.jpg';
import kettlebellImg from '../assets/images/kettlebell_jump_rope_1788605435221.jpg';

export const COACH_SIMEON_PORTRAIT = '/assets/aistudio/E68EF888-4496-4CB8-B4F8-8287D26E3C48_d1135bcc.jpeg';

export type MotionBiomechanicsStyle =
  | 'squat_depth'
  | 'pushup_press'
  | 'hinge_pull'
  | 'overhead_drive'
  | 'cardio_sprint'
  | 'core_rotation'
  | 'isometric_lock'
  | 'band_tension'
  | 'kettlebell_snap'
  | 'mobility_flow'
  | 'curl_peak'
  | 'bench_arch';

export interface ExercisePhaseCue {
  label: string;
  cue: string;
  angleDeg: number;
  tensionPct: number;
}

export interface ExerciseVideoConfig {
  guideId: string;
  title: string;
  instructorName: string;
  sfOutfitLabel: string;
  primaryImage: string;
  secondaryImage: string;
  motionStyle: MotionBiomechanicsStyle;
  tempo: string;
  focusMuscles: string;
  durationLabel: string;
  voiceScript: string;
  phases: [ExercisePhaseCue, ExercisePhaseCue, ExercisePhaseCue, ExercisePhaseCue];
}

const CATALOG_ENTRIES: ExerciseVideoConfig[] = [
  // =========================================================
  // WORKOUT 1: NAIJA MORNING POWER ENERGIZER (e-1 to e-7)
  // =========================================================
  {
    guideId: 'w1-e1-high-knees',
    title: 'High Knees & Arm Pumps',
    instructorName: 'Adaeze (SF Pro Model)',
    sfOutfitLabel: 'SF Contour Crop & Compression',
    primaryImage: femaleContourImg,
    secondaryImage: sfJumpRopeHiitImg,
    motionStyle: 'cardio_sprint',
    tempo: 'Fast 1:1 Cadence',
    focusMuscles: 'Cardio Engine, Hip Flexors & Calves',
    durationLabel: '0:35 Drill',
    voiceScript: 'Drive those knees up to hip height with crisp arm pumps! Stay light on the balls of your feet and breathe rhythmically!',
    phases: [
      { label: '01 Posture Set', cue: 'Tall torso, ribs stacked over pelvis', angleDeg: 175, tensionPct: 48 },
      { label: '02 Knee Drive', cue: 'Snap knee toward chest cleanly', angleDeg: 95, tensionPct: 84 },
      { label: '03 Arm Counter-Pump', cue: '90-degree elbows swing cheek to hip', angleDeg: 90, tensionPct: 92 },
      { label: '04 Elastic Rebound', cue: 'Quiet forefoot contact, instant switch', angleDeg: 165, tensionPct: 78 }
    ]
  },
  {
    guideId: 'w1-e2-prison-squats',
    title: 'Bodyweight Prison Squats',
    instructorName: 'Adaeze (SF Pro Model)',
    sfOutfitLabel: 'SF Signature Seamless Set',
    primaryImage: femalePostureImg,
    secondaryImage: femaleModelImg,
    motionStyle: 'squat_depth',
    tempo: '3-1-1-0 Tempo',
    focusMuscles: 'Quadriceps, Glutes & Posture',
    durationLabel: '0:40 Drill',
    voiceScript: 'Elbows wide, chest tall! Sit smoothly into parallel depth, pause for one heartbeat, and drive through your heels!',
    phases: [
      { label: '01 Wide Frame', cue: 'Hands behind head, elbows flared back', angleDeg: 178, tensionPct: 45 },
      { label: '02 Controlled Descent', cue: 'Hips sit back as knees track over toes', angleDeg: 112, tensionPct: 79 },
      { label: '03 Parallel Lock', cue: 'Thighs parallel, spine completely neutral', angleDeg: 90, tensionPct: 97 },
      { label: '04 Heel Drive', cue: 'Press floor away and squeeze glutes tall', angleDeg: 175, tensionPct: 86 }
    ]
  },
  {
    guideId: 'w1-e3-pushups',
    title: 'Push-Ups (Floor or Incline)',
    instructorName: 'Adaeze (SF Pro Model)',
    sfOutfitLabel: 'SF Acidwash Sports Set',
    primaryImage: sfPushupPlankImg,
    secondaryImage: femaleAcidwashImg,
    motionStyle: 'pushup_press',
    tempo: '2-1-1-0 Tempo',
    focusMuscles: 'Pectorals, Front Delts & Triceps',
    durationLabel: '0:35 Drill',
    voiceScript: 'Brace your abs like a steel beam! Tuck elbows at forty-five degrees, hover two inches off the mat, and punch up strong!',
    phases: [
      { label: '01 High Plank Base', cue: 'Wrists stacked under shoulders, glutes locked', angleDeg: 180, tensionPct: 58 },
      { label: '02 45° Elbow Lower', cue: 'Chest tracks forward between thumbs', angleDeg: 115, tensionPct: 85 },
      { label: '03 Bottom Hover', cue: 'Chest two inches above mat, zero sag', angleDeg: 88, tensionPct: 98 },
      { label: '04 Floor Press-Out', cue: 'Exhale hard and protract shoulder blades', angleDeg: 178, tensionPct: 88 }
    ]
  },
  {
    guideId: 'w1-e4-mountain-climbers',
    title: 'Mountain Climbers',
    instructorName: 'Adaeze (SF Pro Model)',
    sfOutfitLabel: 'SF Orange Monogram Plank Kit',
    primaryImage: sfPushupPlankImg,
    secondaryImage: sfCoreBicycleImg,
    motionStyle: 'cardio_sprint',
    tempo: 'Rapid Piston Pace',
    focusMuscles: 'Lower Abs, Shoulders & Conditioning',
    durationLabel: '0:35 Drill',
    voiceScript: 'Keep your hips level with your shoulders! Fire alternating knees toward your chest like pistons without bouncing up!',
    phases: [
      { label: '01 Solid Anchor', cue: 'Palms grip mat wide, shoulders locked over hands', angleDeg: 178, tensionPct: 62 },
      { label: '02 Right Knee Tuck', cue: 'Pull knee tight under ribcage smoothly', angleDeg: 78, tensionPct: 89 },
      { label: '03 Mid-Air Switch', cue: 'Core braced tight to prevent hip pike', angleDeg: 120, tensionPct: 95 },
      { label: '04 Left Knee Drive', cue: 'Maintain steady breathing cadence', angleDeg: 78, tensionPct: 91 }
    ]
  },
  {
    guideId: 'w1-e5-glute-bridges',
    title: 'Glute Bridge Holds & Pulses',
    instructorName: 'Adaeze (SF Pro Model)',
    sfOutfitLabel: 'SF Sculpt Pro Leggings',
    primaryImage: femaleAcidwashImg,
    secondaryImage: sfCoreBicycleImg,
    motionStyle: 'isometric_lock',
    tempo: '1-3-1-0 Isometric',
    focusMuscles: 'Gluteus Maximus & Hamstrings',
    durationLabel: '0:40 Drill',
    voiceScript: 'Plant your heels six inches from your glutes! Drive hips high, lock your posterior chain for three seconds, zero lower-back arch!',
    phases: [
      { label: '01 Heel Anchor', cue: 'Knees hip-width, toes slightly lifted', angleDeg: 92, tensionPct: 50 },
      { label: '02 Pelvic Scoop', cue: 'Tuck tailbone and initiate through glutes', angleDeg: 138, tensionPct: 82 },
      { label: '03 Peak Bridge Lock', cue: 'Straight line shoulder-hip-knee, max squeeze', angleDeg: 178, tensionPct: 99 },
      { label: '04 Tempo Lower', cue: 'Tap mat lightly without losing tension', angleDeg: 102, tensionPct: 74 }
    ]
  },
  {
    guideId: 'w1-e6-shadow-boxing',
    title: 'Shadow Boxing Jabs & Footwork',
    instructorName: 'Coach Simeon & Adaeze',
    sfOutfitLabel: 'SF Combat Speed Kit',
    primaryImage: femaleContourImg,
    secondaryImage: malePostureImg,
    motionStyle: 'core_rotation',
    tempo: 'Crisp Snap-Back',
    focusMuscles: 'Shoulders, Obliques & Footwork',
    durationLabel: '0:35 Drill',
    voiceScript: 'Hands high guarding your chin! Snap crisp jabs and rotate your back hip through each cross with sharp exhales!',
    phases: [
      { label: '01 Guard Stance', cue: 'Elbows tucked, knees athletic bounce', angleDeg: 145, tensionPct: 54 },
      { label: '02 Snap Jab', cue: 'Extend lead fist, rotate knuckles flat', angleDeg: 176, tensionPct: 84 },
      { label: '03 Cross Pivot', cue: 'Pivot rear heel and fire core torque', angleDeg: 172, tensionPct: 94 },
      { label: '04 Guard Recoil', cue: 'Snap hands right back to cheekbones', angleDeg: 90, tensionPct: 76 }
    ]
  },
  {
    guideId: 'w1-e7-forearm-plank',
    title: 'Forearm Plank Finisher',
    instructorName: 'Adaeze (SF Pro Model)',
    sfOutfitLabel: 'SF Core Compression Set',
    primaryImage: sfPushupPlankImg,
    secondaryImage: femaleModelImg,
    motionStyle: 'isometric_lock',
    tempo: 'Static Iron Hold',
    focusMuscles: 'Deep Transverse Core & Mental Grit',
    durationLabel: '0:40 Hold',
    voiceScript: 'Elbows directly below shoulders! Pull elbows mentally toward your toes and squeeze glutes tight—zero hip drop!',
    phases: [
      { label: '01 Elbow Alignment', cue: 'Forearms parallel, palms pressed flat', angleDeg: 90, tensionPct: 70 },
      { label: '02 Spinal Neutral', cue: 'Gaze between thumbs, neck elongated', angleDeg: 180, tensionPct: 86 },
      { label: '03 Full Bracing', cue: 'Draw belly button inward, lock quads', angleDeg: 180, tensionPct: 97 },
      { label: '04 Steady Exhale', cue: 'Controlled nasal inhales during fatigue', angleDeg: 180, tensionPct: 94 }
    ]
  },

  // =========================================================
  // WORKOUT 2: CORE & FLAT BELLY SCULPTOR (e-201 to e-206)
  // =========================================================
  {
    guideId: 'w2-e201-dead-bug',
    title: 'Dead Bug Arm & Leg Extensions',
    instructorName: 'Adaeze (SF Pro Model)',
    sfOutfitLabel: 'SF Flat-Belly Studio Set',
    primaryImage: sfCoreBicycleImg,
    secondaryImage: femaleAcidwashImg,
    motionStyle: 'mobility_flow',
    tempo: 'Slow 3-1-3 Control',
    focusMuscles: 'Deep Transverse Abdominis',
    durationLabel: '0:40 Drill',
    voiceScript: 'Glue your lower back to the mat! Lower opposite arm and heel slowly without letting a sliver of air under your waist!',
    phases: [
      { label: '01 Tabletop Lock', cue: 'Knees above hips at 90°, arms vertical', angleDeg: 90, tensionPct: 60 },
      { label: '02 Lumbar Seal', cue: 'Exhale ribs down to flatten lower spine', angleDeg: 90, tensionPct: 82 },
      { label: '03 Opposite Reach', cue: 'Hover heel 2 inches above floor calmly', angleDeg: 168, tensionPct: 96 },
      { label: '04 Controlled Reset', cue: 'Draw knee back smoothly under tension', angleDeg: 90, tensionPct: 78 }
    ]
  },
  {
    guideId: 'w2-e202-bicycle-crunches',
    title: 'Bicycle Crunches',
    instructorName: 'Adaeze (SF Pro Model)',
    sfOutfitLabel: 'SF Orange Trim Crop Set',
    primaryImage: sfCoreBicycleImg,
    secondaryImage: femaleModelImg,
    motionStyle: 'core_rotation',
    tempo: '2-1-2 Oblique Twist',
    focusMuscles: 'Obliques & Rectus Abdominis',
    durationLabel: '0:40 Drill',
    voiceScript: 'Do not pull your neck! Rotate your entire ribcage so shoulder meets opposite knee while extending the other leg cleanly!',
    phases: [
      { label: '01 Fingertip Cradle', cue: 'Light touch behind ears, elbows wide', angleDeg: 135, tensionPct: 58 },
      { label: '02 Ribcage Twist', cue: 'Lift shoulder blade off mat cleanly', angleDeg: 75, tensionPct: 89 },
      { label: '03 Full Leg Extend', cue: 'Push opposite heel out at 45 degrees', angleDeg: 170, tensionPct: 98 },
      { label: '04 Smooth Cross', cue: 'Pause 1 beat on each oblique squeeze', angleDeg: 75, tensionPct: 92 }
    ]
  },
  {
    guideId: 'w2-e203-flutter-kicks',
    title: 'Low Flutter Kicks',
    instructorName: 'Adaeze (SF Pro Model)',
    sfOutfitLabel: 'SF Acidwash Compression',
    primaryImage: sfCoreBicycleImg,
    secondaryImage: sfPushupPlankImg,
    motionStyle: 'cardio_sprint',
    tempo: 'Steady Micro-Scissors',
    focusMuscles: 'Lower Abdominal Wall',
    durationLabel: '0:35 Drill',
    voiceScript: 'Point your toes forward and keep legs long! Small crisp six-inch kicks while keeping your lower back pressed into the floor!',
    phases: [
      { label: '01 Pelvic Anchor', cue: 'Hands lightly framing hips, chest lifted', angleDeg: 155, tensionPct: 68 },
      { label: '02 6-Inch Hover', cue: 'Lock knees long without hyperextending', angleDeg: 172, tensionPct: 86 },
      { label: '03 Crisp Scissors', cue: 'Alternate 6-inch vertical arcs continuously', angleDeg: 165, tensionPct: 96 },
      { label: '04 Deep Exhale', cue: 'Keep upper ribs tucked into navel', angleDeg: 168, tensionPct: 90 }
    ]
  },
  {
    guideId: 'w2-e204-side-plank-right',
    title: 'Side Plank Reach (Right)',
    instructorName: 'Adaeze (SF Pro Model)',
    sfOutfitLabel: 'SF Flame Monogram Kit',
    primaryImage: sfPushupPlankImg,
    secondaryImage: femaleContourImg,
    motionStyle: 'isometric_lock',
    tempo: 'Static Waist Sculpt',
    focusMuscles: 'Right Oblique & Lateral Hip',
    durationLabel: '0:30 Hold',
    voiceScript: 'Push your right forearm hard into the mat and elevate your right hip high! Reach your top fingers straight toward the ceiling!',
    phases: [
      { label: '01 Right Elbow Stack', cue: 'Elbow right underneath right shoulder', angleDeg: 90, tensionPct: 65 },
      { label: '02 Hip Elevation', cue: 'Lift bottom hip high away from floor', angleDeg: 178, tensionPct: 90 },
      { label: '03 Sky Reach', cue: 'Top arm extends tall opening chest', angleDeg: 180, tensionPct: 97 },
      { label: '04 Glute Lock', cue: 'Keep ankles, hips and shoulders in one plane', angleDeg: 180, tensionPct: 93 }
    ]
  },
  {
    guideId: 'w2-e205-side-plank-left',
    title: 'Side Plank Reach (Left)',
    instructorName: 'Adaeze (SF Pro Model)',
    sfOutfitLabel: 'SF Flame Monogram Kit',
    primaryImage: femaleContourImg,
    secondaryImage: sfPushupPlankImg,
    motionStyle: 'isometric_lock',
    tempo: 'Static Waist Sculpt',
    focusMuscles: 'Left Oblique & Spinal Stability',
    durationLabel: '0:30 Hold',
    voiceScript: 'Switch to your left side and match the exact same height! Stack your hips forward and tighten your waistline!',
    phases: [
      { label: '01 Left Elbow Stack', cue: 'Forearm firmly rooted at 90 degrees', angleDeg: 90, tensionPct: 65 },
      { label: '02 Waist Lift', cue: 'Clear bottom oblique cleanly off mat', angleDeg: 178, tensionPct: 91 },
      { label: '03 Overhead Line', cue: 'Open sternum with high vertical reach', angleDeg: 180, tensionPct: 97 },
      { label: '04 Breath Cadence', cue: 'Steady 4-second exhales while holding', angleDeg: 180, tensionPct: 94 }
    ]
  },
  {
    guideId: 'w2-e206-bird-dog',
    title: 'Bird-Dog Extensions',
    instructorName: 'Adaeze (SF Pro Model)',
    sfOutfitLabel: 'SF Seamless Mobility Set',
    primaryImage: femaleAcidwashImg,
    secondaryImage: sfCoreBicycleImg,
    motionStyle: 'mobility_flow',
    tempo: '2-2-2 Anti-Rotation',
    focusMuscles: 'Core Anti-Rotation & Lower Back',
    durationLabel: '0:40 Drill',
    voiceScript: 'Keep your hips square like balancing a tray of water! Reach opposite fingers forward and heel backward without twisting!',
    phases: [
      { label: '01 Quadruped Table', cue: 'Hands under shoulders, knees under hips', angleDeg: 90, tensionPct: 50 },
      { label: '02 Anti-Twist Reach', cue: 'Extend left arm and right heel long', angleDeg: 176, tensionPct: 84 },
      { label: '03 2s Horizontal Lock', cue: 'Squeeze glute cleanly, neck neutral', angleDeg: 180, tensionPct: 94 },
      { label: '04 Clean Tap Switch', cue: 'Return gently and glide to opposite pair', angleDeg: 90, tensionPct: 76 }
    ]
  },

  // =========================================================
  // WORKOUT 3: COMMUTER DE-STRESSOR & MOBILITY RESET (e-301 to e-304)
  // =========================================================
  {
    guideId: 'w3-e301-cat-cow',
    title: 'Cat-Cow Spinal Waves',
    instructorName: 'Adaeze (SF Pro Model)',
    sfOutfitLabel: 'SF Breathable Flow Set',
    primaryImage: femaleModelImg,
    secondaryImage: femaleAcidwashImg,
    motionStyle: 'mobility_flow',
    tempo: 'Slow Breath Flow',
    focusMuscles: 'Full Spine & Thoracic Mobility',
    durationLabel: '0:45 Flow',
    voiceScript: 'Inhale deeply as you drop your belly and lift your gaze, then exhale slowly pressing the floor away and rounding every vertebra!',
    phases: [
      { label: '01 Table Set', cue: 'Spread fingers wide on mat, soft elbows', angleDeg: 90, tensionPct: 40 },
      { label: '02 Cow Inhale', cue: 'Open collarbones forward, gentle arch', angleDeg: 145, tensionPct: 68 },
      { label: '03 Cat Exhale', cue: 'Tuck pelvis and dome upper back tall', angleDeg: 125, tensionPct: 76 },
      { label: '04 Wave Reset', cue: 'Segment spine smoothly one bone at a time', angleDeg: 135, tensionPct: 55 }
    ]
  },
  {
    guideId: 'w3-e302-hip-flexor-stretch',
    title: 'Half-Kneeling Hip Flexor Stretch',
    instructorName: 'Adaeze (SF Pro Model)',
    sfOutfitLabel: 'SF Flex Recovery Kit',
    primaryImage: femalePostureImg,
    secondaryImage: femaleContourImg,
    motionStyle: 'mobility_flow',
    tempo: 'Smooth Pelvic Tuck',
    focusMuscles: 'Psoas, Hip Flexors & Quads',
    durationLabel: '0:45 Flow',
    voiceScript: 'Tuck your tailbone under and squeeze your trailing glute! Glide forward just two inches to melt away sitting tightness!',
    phases: [
      { label: '01 90/90 Base', cue: 'Front shin vertical, rear knee cushioned', angleDeg: 90, tensionPct: 48 },
      { label: '02 Posterior Tuck', cue: 'Engage back glute before leaning forward', angleDeg: 112, tensionPct: 78 },
      { label: '03 Deep Release', cue: 'Feel clean stretch along front hip pocket', angleDeg: 128, tensionPct: 88 },
      { label: '04 Overhead Reach', cue: 'Raise same-side arm to lengthen side body', angleDeg: 165, tensionPct: 84 }
    ]
  },
  {
    guideId: 'w3-e303-chest-opener',
    title: 'Doorway Chest & Pec Opener',
    instructorName: 'Adaeze (SF Pro Model)',
    sfOutfitLabel: 'SF Posture Crop Top',
    primaryImage: sfBandSculptImg,
    secondaryImage: femaleModelImg,
    motionStyle: 'band_tension',
    tempo: 'Gentle 3s Hold',
    focusMuscles: 'Pectorals & Anterior Shoulders',
    durationLabel: '0:40 Flow',
    voiceScript: 'Rest forearms at ninety degrees and step gently forward with a tall neck! Feel rounded shoulders open effortlessly!',
    phases: [
      { label: '01 Goalpost Arms', cue: 'Elbows level with shoulders, palms open', angleDeg: 90, tensionPct: 42 },
      { label: '02 Staggered Step', cue: 'Step one foot forward keeping ribs down', angleDeg: 118, tensionPct: 72 },
      { label: '03 Chest Expansion', cue: 'Open across collarbones without flaring ribs', angleDeg: 135, tensionPct: 86 },
      { label: '04 Scapular Melt', cue: 'Drop shoulders smoothly away from ears', angleDeg: 120, tensionPct: 68 }
    ]
  },
  {
    guideId: 'w3-e304-cobra-childs-pose',
    title: 'Cobra Stretch into Child’s Pose',
    instructorName: 'Adaeze (SF Pro Model)',
    sfOutfitLabel: 'SF Studio Recovery Set',
    primaryImage: sfPushupPlankImg,
    secondaryImage: femaleAcidwashImg,
    motionStyle: 'mobility_flow',
    tempo: 'Breath Decompression',
    focusMuscles: 'Lower Back, Lats & Hips',
    durationLabel: '0:50 Flow',
    voiceScript: 'Lift your chest smoothly into relaxed cobra, then sit your hips all the way back onto your heels to decompress your spine!',
    phases: [
      { label: '01 Prone Press', cue: 'Hands beside lower ribs, tops of feet flat', angleDeg: 140, tensionPct: 52 },
      { label: '02 Cobra Lift', cue: 'Pull chest through shoulders with soft elbows', angleDeg: 155, tensionPct: 76 },
      { label: '03 Hip Glide Back', cue: 'Push hips straight toward heels calmly', angleDeg: 62, tensionPct: 70 },
      { label: '04 Child Decompression', cue: 'Walk fingertips forward and breathe wide', angleDeg: 45, tensionPct: 62 }
    ]
  },

  // =========================================================
  // WORKOUT 4: FULL BODY IRON CALISTHENICS (e-401 to e-406)
  // =========================================================
  {
    guideId: 'w4-e401-tempo-squats',
    title: 'Tempo Squats (3 Sec Down)',
    instructorName: 'Adaeze (SF Pro Model)',
    sfOutfitLabel: 'SF Iron Seamless Olive',
    primaryImage: femalePostureImg,
    secondaryImage: femaleAcidwashImg,
    motionStyle: 'squat_depth',
    tempo: '3-1-X-0 Explosive',
    focusMuscles: 'Quad Hypertrophy & Tension Control',
    durationLabel: '0:45 Drill',
    voiceScript: 'Count three full seconds going down: three, two, one! Hold the bottom for one second, then explode up fast!',
    phases: [
      { label: '01 Brace & Root', cue: 'Screw feet into floor, chest proud', angleDeg: 175, tensionPct: 56 },
      { label: '02 3-Sec Eccentric', cue: 'Controlled 3-second lowering through knees', angleDeg: 110, tensionPct: 86 },
      { label: '03 Dead-Stop Pause', cue: '1-second motionless lock at bottom depth', angleDeg: 85, tensionPct: 99 },
      { label: '04 Explosive Drive', cue: 'Accelerate hips vertically to full lockout', angleDeg: 178, tensionPct: 92 }
    ]
  },
  {
    guideId: 'w4-e402-diamond-pushups',
    title: 'Diamond Push-Ups',
    instructorName: 'Adaeze (SF Pro Model)',
    sfOutfitLabel: 'SF High-Impact Tricep Set',
    primaryImage: sfPushupPlankImg,
    secondaryImage: femaleContourImg,
    motionStyle: 'pushup_press',
    tempo: '2-1-1-0 Narrow Press',
    focusMuscles: 'Triceps & Inner Chest',
    durationLabel: '0:40 Drill',
    voiceScript: 'Connect thumbs and index fingers under your sternum! Keep elbows tucked close to your ribs and press hard through triceps!',
    phases: [
      { label: '01 Diamond Hand Lock', cue: 'Thumbs and index form crisp triangle', angleDeg: 178, tensionPct: 66 },
      { label: '02 Close Elbow Dip', cue: 'Track elbows tight along ribcage wall', angleDeg: 108, tensionPct: 89 },
      { label: '03 Sternum Hover', cue: 'Lower chest directly over diamond hands', angleDeg: 84, tensionPct: 99 },
      { label: '04 Tricep Lockout', cue: 'Push up squeezing horseshoes on arms', angleDeg: 176, tensionPct: 94 }
    ]
  },
  {
    guideId: 'w4-e403-reverse-lunges',
    title: 'Alternating Reverse Lunges',
    instructorName: 'Adaeze (SF Pro Model)',
    sfOutfitLabel: 'SF Performance Shorts Set',
    primaryImage: femaleModelImg,
    secondaryImage: femalePostureImg,
    motionStyle: 'squat_depth',
    tempo: '2-1-1-0 Split Drive',
    focusMuscles: 'Glutes, Hamstrings & Single-Leg Balance',
    durationLabel: '0:45 Drill',
    voiceScript: 'Step cleanly backward onto the ball of your foot! Drop back knee toward floor while driving through your front heel!',
    phases: [
      { label: '01 Tall Split Prep', cue: 'Hips square forward, chest upright', angleDeg: 175, tensionPct: 50 },
      { label: '02 Clean Step Back', cue: 'Track front shin steady over mid-foot', angleDeg: 118, tensionPct: 80 },
      { label: '03 Dual 90° Lunge', cue: 'Both knees at crisp 90-degree angles', angleDeg: 90, tensionPct: 96 },
      { label: '04 Front Heel Snap', cue: 'Drive up tall without dragging rear toe', angleDeg: 175, tensionPct: 86 }
    ]
  },
  {
    guideId: 'w4-e404-pike-pushups',
    title: 'Pike Push-Ups for Boulder Shoulders',
    instructorName: 'Adaeze (SF Pro Model)',
    sfOutfitLabel: 'SF Deltoid Sculpt Kit',
    primaryImage: sfPushupPlankImg,
    secondaryImage: sfShoulderPressImg,
    motionStyle: 'overhead_drive',
    tempo: '2-1-1-0 Vertical',
    focusMuscles: 'Anterior Deltoids & Upper Traps',
    durationLabel: '0:40 Drill',
    voiceScript: 'Elevate your hips high into an inverted V! Lower the crown of your head forward ahead of your fingertips and press away!',
    phases: [
      { label: '01 High Pike V', cue: 'Drive hips up toward ceiling, heels light', angleDeg: 110, tensionPct: 68 },
      { label: '02 Diagonal Dip', cue: 'Shift weight into shoulders, elbows tucked', angleDeg: 92, tensionPct: 88 },
      { label: '03 Tripod Bottom', cue: 'Head hovers forward forming triangle with hands', angleDeg: 78, tensionPct: 98 },
      { label: '04 Shoulder Press', cue: 'Push floor backward returning to crisp pike', angleDeg: 170, tensionPct: 92 }
    ]
  },
  {
    guideId: 'w4-e405-wall-sit',
    title: 'Wall Sit Isometric Hold',
    instructorName: 'Adaeze (SF Pro Model)',
    sfOutfitLabel: 'SF Quad Endurance Kit',
    primaryImage: femalePostureImg,
    secondaryImage: femaleAcidwashImg,
    motionStyle: 'isometric_lock',
    tempo: '90° Static Burn',
    focusMuscles: 'Quadriceps Endurance & Mental Grit',
    durationLabel: '0:45 Hold',
    voiceScript: 'Pin shoulder blades and lower back flat against the wall! Thighs perfectly horizontal at ninety degrees—hands off knees!',
    phases: [
      { label: '01 Spine Wall Pin', cue: 'Press lower back and shoulders flush to wall', angleDeg: 140, tensionPct: 64 },
      { label: '02 Slide to 90°', cue: 'Knees directly above ankles, shins vertical', angleDeg: 90, tensionPct: 92 },
      { label: '03 Mid-Hold Lock', cue: 'Hands off thighs, arms relaxed at sides', angleDeg: 90, tensionPct: 99 },
      { label: '04 Heel Grounding', cue: 'Drive constant pressure down through heels', angleDeg: 90, tensionPct: 98 }
    ]
  },
  {
    guideId: 'w4-e406-burpee-leap',
    title: 'Burpee Leap Finisher',
    instructorName: 'Adaeze (SF Pro Model)',
    sfOutfitLabel: 'SF HIIT Velocity Set',
    primaryImage: sfJumpRopeHiitImg,
    secondaryImage: sfPushupPlankImg,
    motionStyle: 'cardio_sprint',
    tempo: 'Full Explosive Circuit',
    focusMuscles: 'Full Body Anaerobic Power',
    durationLabel: '0:40 Finisher',
    voiceScript: 'Drop crisp into plank, snap your feet forward flat beside your hands, and explode sky-high with arms overhead!',
    phases: [
      { label: '01 Squat & Plant', cue: 'Drop hips low, plant palms shoulder-width', angleDeg: 95, tensionPct: 72 },
      { label: '02 Plank Snap', cue: 'Shoot feet back into rigid plank line', angleDeg: 180, tensionPct: 88 },
      { label: '03 Frog Jump In', cue: 'Snap heels outside hands cleanly', angleDeg: 82, tensionPct: 94 },
      { label: '04 Vertical Leap', cue: 'Reach fingers high, absorb landing softly', angleDeg: 178, tensionPct: 99 }
    ]
  },

  // =========================================================
  // WORKOUT 5: DUMBBELL & WATER-KEG STRENGTH FORGE (e-501 to e-505)
  // =========================================================
  {
    guideId: 'w5-e501-goblet-squat',
    title: 'Goblet Squats with Weight',
    instructorName: 'Adaeze (SF Pro Model)',
    sfOutfitLabel: 'SF Iron Gym Set',
    primaryImage: femalePostureImg,
    secondaryImage: dumbbellsImg,
    motionStyle: 'squat_depth',
    tempo: '3-1-1-0 Weighted',
    focusMuscles: 'Quads, Glutes & Upper Back',
    durationLabel: '0:45 Set',
    voiceScript: 'Cup the heavy dumbbell or water keg tight against your collarbone! Tuck elbows inside your knees at the bottom and drive tall!',
    phases: [
      { label: '01 Goblet Rack', cue: 'Hold weight flush to sternum, elbows tucked', angleDeg: 176, tensionPct: 62 },
      { label: '02 Knee-Out Descent', cue: 'Elbows track neatly inside knee line', angleDeg: 105, tensionPct: 86 },
      { label: '03 Deep Pocket Hold', cue: 'Upright torso with deep hip crease', angleDeg: 84, tensionPct: 98 },
      { label: '04 Full Stand Drive', cue: 'Drive through mid-foot and lock glutes', angleDeg: 178, tensionPct: 90 }
    ]
  },
  {
    guideId: 'w5-e502-bentover-row',
    title: 'Bent-Over Dumbbell Rows',
    instructorName: 'Adaeze (SF Pro Model)',
    sfOutfitLabel: 'SF Orange Monogram Bra & Shorts',
    primaryImage: sfBentoverRowImg,
    secondaryImage: dumbbellsImg,
    motionStyle: 'hinge_pull',
    tempo: '2-1-2-0 Back Squeeze',
    focusMuscles: 'Lats, Rhomboids & Biceps',
    durationLabel: '0:45 Set',
    voiceScript: 'Hinge to forty-five degrees with a flat back! Drive your elbows back toward your hip pockets and squeeze your shoulder blades!',
    phases: [
      { label: '01 45° Hip Hinge', cue: 'Spine flat, soft knees, weights hang straight', angleDeg: 135, tensionPct: 60 },
      { label: '02 Elbow Sweep', cue: 'Pull weights backward in J-curve toward hips', angleDeg: 102, tensionPct: 88 },
      { label: '03 Scapular Pinch', cue: 'Hold dumbbells at ribs, squeeze lats hard', angleDeg: 78, tensionPct: 99 },
      { label: '04 Controlled Lower', cue: 'Stretch lats fully without rounding shoulders', angleDeg: 168, tensionPct: 78 }
    ]
  },
  {
    guideId: 'w5-e503-overhead-press',
    title: 'Overhead Shoulder Press',
    instructorName: 'Adaeze (SF Pro Model)',
    sfOutfitLabel: 'SF Athlete Pro Compression',
    primaryImage: sfShoulderPressImg,
    secondaryImage: actionModelsImg,
    motionStyle: 'overhead_drive',
    tempo: '2-0-2-0 Strict Press',
    focusMuscles: 'Deltoids & Triceps',
    durationLabel: '0:40 Set',
    voiceScript: 'Ribs down and glutes squeezed tight! Press dumbbells vertically until biceps align beside your ears, then lower for two seconds!',
    phases: [
      { label: '01 Shoulder Rack', cue: 'Elbows slightly forward at 45° angle', angleDeg: 85, tensionPct: 62 },
      { label: '02 Vertical Punch', cue: 'Drive weights overhead keeping core tight', angleDeg: 138, tensionPct: 90 },
      { label: '03 Full Overhead Lock', cue: 'Biceps frame ears, zero lower back arch', angleDeg: 178, tensionPct: 98 },
      { label: '04 2-Sec Eccentric', cue: 'Lower weights smoothly back to collarbones', angleDeg: 88, tensionPct: 84 }
    ]
  },
  {
    guideId: 'w5-e504-rdl',
    title: 'Romanian Deadlift (RDL)',
    instructorName: 'Coach Simeon & Adaeze',
    sfOutfitLabel: 'SF Heavy Iron Stringer & Leggings',
    primaryImage: maleStringerImg,
    secondaryImage: actionModelsImg,
    motionStyle: 'hinge_pull',
    tempo: '3-1-1-0 Hinge',
    focusMuscles: 'Hamstrings, Glutes & Posterior Chain',
    durationLabel: '0:45 Set',
    voiceScript: 'Push your hips straight backward like closing a car door! Keep weights shaving your thighs until hamstrings load, then snap tall!',
    phases: [
      { label: '01 Proud Lockout', cue: 'Shoulders packed down, weights touching thighs', angleDeg: 178, tensionPct: 58 },
      { label: '02 Car-Door Hinge', cue: 'Push hips straight back with 15° knee bend', angleDeg: 120, tensionPct: 86 },
      { label: '03 Mid-Shin Stretch', cue: 'Maximum hamstring tension, flat rigid spine', angleDeg: 92, tensionPct: 98 },
      { label: '04 Hip Snap Lock', cue: 'Drive hips forward squeezing glutes strongly', angleDeg: 178, tensionPct: 90 }
    ]
  },
  {
    guideId: 'w5-e505-farmer-march',
    title: 'Farmer Walk / High March Hold',
    instructorName: 'Coach Simeon (SF Founder)',
    sfOutfitLabel: 'SF Pump Cover & Iron Gear',
    primaryImage: malePumpCoverImg,
    secondaryImage: malePostureImg,
    motionStyle: 'isometric_lock',
    tempo: 'Tall Loaded March',
    focusMuscles: 'Grip Strength, Traps & Core Bracing',
    durationLabel: '0:45 Set',
    voiceScript: 'Pack shoulders down, crush the handles, and march knees cleanly to hip height without swaying side to side!',
    phases: [
      { label: '01 Suitcase Lock', cue: 'Stand tall, crush grip, chest proud', angleDeg: 178, tensionPct: 72 },
      { label: '02 Left Knee March', cue: 'Stabilize oblique as single leg lifts high', angleDeg: 95, tensionPct: 91 },
      { label: '03 Anti-Tilt Pause', cue: 'Zero lean toward weighted side', angleDeg: 178, tensionPct: 96 },
      { label: '04 Right Knee Switch', cue: 'Smooth controlled heel placement', angleDeg: 95, tensionPct: 91 }
    ]
  },

  // =========================================================
  // WORKOUT 6: RESISTANCE LOOP BAND FULL-BODY SCULPT (e-601 to e-605)
  // =========================================================
  {
    guideId: 'w6-e601-band-pullapart',
    title: 'Banded Chest Pull-Aparts',
    instructorName: 'Adaeze (SF Pro Model)',
    sfOutfitLabel: 'SF Posture Sculpt Set',
    primaryImage: sfBandSculptImg,
    secondaryImage: bandsImg,
    motionStyle: 'band_tension',
    tempo: '2-1-2 Constant Tension',
    focusMuscles: 'Rear Delts, Rhomboids & Posture',
    durationLabel: '0:40 Set',
    voiceScript: 'Hold the band straight ahead at shoulder height! Pull wrists wide until the band touches your chest—shoulders relaxed down!',
    phases: [
      { label: '01 Pre-Tension Set', cue: 'Arms straight ahead, slight tension already on band', angleDeg: 90, tensionPct: 54 },
      { label: '02 Horizontal Spread', cue: 'Sweep hands outward keeping elbows soft', angleDeg: 140, tensionPct: 86 },
      { label: '03 Chest Touch Pinch', cue: 'Band kisses collarbone, squeeze upper back', angleDeg: 178, tensionPct: 98 },
      { label: '04 Elastic Resist', cue: 'Fight the band snapping back for 2 seconds', angleDeg: 95, tensionPct: 80 }
    ]
  },
  {
    guideId: 'w6-e602-banded-monster-walk',
    title: 'Banded Squat & Monster Steps',
    instructorName: 'Adaeze (SF Pro Model)',
    sfOutfitLabel: 'SF Acidwash Glute Kit',
    primaryImage: sfBandSculptImg,
    secondaryImage: femaleAcidwashImg,
    motionStyle: 'squat_depth',
    tempo: 'Constant Glute Tension',
    focusMuscles: 'Gluteus Medius, Quads & Hips',
    durationLabel: '0:45 Set',
    voiceScript: 'Loop band just above knees and drop into a quarter squat! Push knees outward against the elastic and take four controlled lateral steps!',
    phases: [
      { label: '01 Quarter Squat Base', cue: 'Hips back, chest tall, constant outward knee pressure', angleDeg: 125, tensionPct: 68 },
      { label: '02 Abduction Step', cue: 'Lead with outer heel maintaining band stretch', angleDeg: 118, tensionPct: 89 },
      { label: '03 Trailing Control', cue: 'Do not let feet touch; keep band stretched', angleDeg: 122, tensionPct: 96 },
      { label: '04 Reverse Glide', cue: '4 crisp steps left, then 4 crisp steps right', angleDeg: 118, tensionPct: 93 }
    ]
  },
  {
    guideId: 'w6-e603-banded-bicep-curl',
    title: 'Banded Standing Bicep & Hammer Curls',
    instructorName: 'Coach Simeon & Adaeze',
    sfOutfitLabel: 'SF Arm Peak Training Kit',
    primaryImage: malePostureImg,
    secondaryImage: bandsImg,
    motionStyle: 'curl_peak',
    tempo: '2-1-3 Elastic Peak',
    focusMuscles: 'Biceps & Forearms',
    durationLabel: '0:40 Set',
    voiceScript: 'Anchor the band firmly under your mid-foot! Pin elbows against your ribs and curl high for a peak squeeze!',
    phases: [
      { label: '01 Foot Anchor', cue: 'Stand evenly on band, elbows pinned to waist', angleDeg: 168, tensionPct: 52 },
      { label: '02 Elastic Curl', cue: 'Curl hands smoothly as resistance ramps up', angleDeg: 95, tensionPct: 87 },
      { label: '03 Top Peak Hold', cue: '1-second squeeze at collarbones', angleDeg: 42, tensionPct: 99 },
      { label: '04 Slow Resist', cue: 'Control downward pull for 3 full seconds', angleDeg: 162, tensionPct: 82 }
    ]
  },
  {
    guideId: 'w6-e604-banded-good-morning',
    title: 'Banded Good Mornings (Hip Hinge)',
    instructorName: 'Adaeze (SF Pro Model)',
    sfOutfitLabel: 'SF Posterior Chain Set',
    primaryImage: femaleAcidwashImg,
    secondaryImage: maleStringerImg,
    motionStyle: 'hinge_pull',
    tempo: '3-1-1-0 Hinge',
    focusMuscles: 'Hamstrings & Lower Back',
    durationLabel: '0:45 Set',
    voiceScript: 'Secure band under both feet and across upper traps! Hinge hips straight back with flat spine, then snap glutes forward!',
    phases: [
      { label: '01 Band Trap Load', cue: 'Band seated comfortably across upper back', angleDeg: 178, tensionPct: 58 },
      { label: '02 Backward Hinge', cue: 'Soft knees, push glutes back cleanly', angleDeg: 115, tensionPct: 86 },
      { label: '03 Parallel Stretch', cue: 'Deep hamstring pull without spine rounding', angleDeg: 88, tensionPct: 97 },
      { label: '04 Snap Lockout', cue: 'Drive hips into band tension until vertical', angleDeg: 178, tensionPct: 90 }
    ]
  },
  {
    guideId: 'w6-e605-jump-rope-hiit',
    title: 'Jump Rope or Ghost Skipping Finisher',
    instructorName: 'Adaeze (SF Pro Model)',
    sfOutfitLabel: 'SF Cardio Flame Shorts Set',
    primaryImage: sfJumpRopeHiitImg,
    secondaryImage: kettlebellImg,
    motionStyle: 'cardio_sprint',
    tempo: '140 RPM Wrist Flick',
    focusMuscles: 'Calves, Cardiovascular Stamina & Agility',
    durationLabel: '0:45 Finisher',
    voiceScript: 'Tuck elbows to your ribs and turn the rope strictly from your wrists! Bounce just one inch off the ground on silent toes!',
    phases: [
      { label: '01 Rib Elbow Tuck', cue: 'Wrists level with waist, eyes straight ahead', angleDeg: 165, tensionPct: 54 },
      { label: '02 Wrist Flick', cue: 'Small circular rotations from wrists only', angleDeg: 170, tensionPct: 82 },
      { label: '03 1-Inch Air Clear', cue: 'Soft knees absorbing quiet forefoot bounce', angleDeg: 162, tensionPct: 92 },
      { label: '04 Aerobic Rhythm', cue: 'Relax shoulders and maintain steady breathing', angleDeg: 168, tensionPct: 88 }
    ]
  },

  // =========================================================
  // EQUIPMENT GUIDE EXERCISES (16 DISTINCT VIDEO TUTORIALS)
  // =========================================================
  {
    guideId: 'eq-dumbbells-goblet-squat',
    title: 'Goblet Squat',
    instructorName: 'Adaeze (SF Pro Model)',
    sfOutfitLabel: 'SF Gym Free-Weight Kit',
    primaryImage: femalePostureImg,
    secondaryImage: dumbbellsImg,
    motionStyle: 'squat_depth',
    tempo: '3-1-1-0 Dumbbell',
    focusMuscles: 'Quadriceps, Glutes, Core',
    durationLabel: '3×10-12 Reps',
    voiceScript: 'Hold one hex dumbbell vertically under the top plate! Sit deep between your heels keeping your elbows inside your knees!',
    phases: [
      { label: '01 Vertical Cup Grip', cue: 'Palms cup top hex plate against chest', angleDeg: 176, tensionPct: 60 },
      { label: '02 Hip Crease Sink', cue: 'Hips travel straight down between ankles', angleDeg: 102, tensionPct: 88 },
      { label: '03 Elbow-Inside Lock', cue: 'Push knees wide using elbow contact', angleDeg: 84, tensionPct: 98 },
      { label: '04 Tall Lockout', cue: 'Stand strong squeezing glutes cleanly', angleDeg: 178, tensionPct: 89 }
    ]
  },
  {
    guideId: 'eq-dumbbells-rdl',
    title: 'Dumbbell Romanian Deadlift (RDL)',
    instructorName: 'Coach Simeon & Adaeze',
    sfOutfitLabel: 'SF Heavy Iron Collection',
    primaryImage: maleStringerImg,
    secondaryImage: dumbbellsImg,
    motionStyle: 'hinge_pull',
    tempo: '3-1-1-0 Shave Shins',
    focusMuscles: 'Hamstrings, Glutes, Lower Back',
    durationLabel: '3×8-10 Reps',
    voiceScript: 'Keep dumbbells grazing down the front of your thighs and shins! Push hips back until hamstrings feel deep stretch, then snap tall!',
    phases: [
      { label: '01 Lat Pack', cue: 'Pull shoulders down, hold bells ahead of thighs', angleDeg: 178, tensionPct: 60 },
      { label: '02 Horizontal Hip Push', cue: 'Shift pelvis straight backward, shins vertical', angleDeg: 120, tensionPct: 85 },
      { label: '03 Mid-Shin Stop', cue: 'Stop once hips stop moving back, neutral back', angleDeg: 90, tensionPct: 98 },
      { label: '04 Glute Drive Forward', cue: 'Sweep hips forward smoothly to stand tall', angleDeg: 178, tensionPct: 91 }
    ]
  },
  {
    guideId: 'eq-dumbbells-shoulder-press',
    title: 'Dumbbell Overhead Shoulder Press',
    instructorName: 'Adaeze (SF Pro Model)',
    sfOutfitLabel: 'SF Flame Compression Top',
    primaryImage: sfShoulderPressImg,
    secondaryImage: dumbbellsImg,
    motionStyle: 'overhead_drive',
    tempo: '2-0-2-0 Strict Arc',
    focusMuscles: 'Deltoids, Upper Chest, Triceps',
    durationLabel: '3×8-10 Reps',
    voiceScript: 'Angle your elbows forty-five degrees forward—never flared flat out! Squeeze glutes and ribs down as you press dumbbells overhead!',
    phases: [
      { label: '01 45° Scapular Plane', cue: 'Dumbbells above shoulders, wrists neutral', angleDeg: 86, tensionPct: 62 },
      { label: '02 Core Braced Drive', cue: 'Press dumbbells slightly inward over crown', angleDeg: 142, tensionPct: 90 },
      { label: '03 Full Arm Stack', cue: 'Weights stacked over shoulders, hips locked', angleDeg: 178, tensionPct: 98 },
      { label: '04 Controlled Descent', cue: '2-second lower back to shoulder tap', angleDeg: 88, tensionPct: 84 }
    ]
  },
  {
    guideId: 'eq-dumbbells-bentover-row',
    title: 'Bent-Over Dumbbell Row',
    instructorName: 'Adaeze (SF Pro Model)',
    sfOutfitLabel: 'SF Monogram Studio Set',
    primaryImage: sfBentoverRowImg,
    secondaryImage: dumbbellsImg,
    motionStyle: 'hinge_pull',
    tempo: '2-1-2-0 Pocket Pull',
    focusMuscles: 'Lats, Rhomboids, Biceps',
    durationLabel: '3×10-12 Reps',
    voiceScript: 'Think about driving your elbows back toward your pockets rather than pulling with your hands! Squeeze shoulder blades at the top!',
    phases: [
      { label: '01 Flat 45° Hinge', cue: 'Neutral neck, core tight to shield lumbar', angleDeg: 135, tensionPct: 62 },
      { label: '02 Pocket Arc Pull', cue: 'Lead with elbows sweeping past ribs', angleDeg: 98, tensionPct: 89 },
      { label: '03 Top Lat Squeeze', cue: 'Pause 1 second pinching shoulder blades together', angleDeg: 75, tensionPct: 99 },
      { label: '04 Full Extension', cue: 'Lower weights completely to stretch lats', angleDeg: 170, tensionPct: 78 }
    ]
  },
  {
    guideId: 'eq-bands-pull-aparts',
    title: 'Band Pull-Aparts',
    instructorName: 'Adaeze (SF Pro Model)',
    sfOutfitLabel: 'SF Banded Sculpt Set',
    primaryImage: sfBandSculptImg,
    secondaryImage: bandsImg,
    motionStyle: 'band_tension',
    tempo: '2-1-2 Rear Delt',
    focusMuscles: 'Rear Deltoids, Upper Back, Posture Muscles',
    durationLabel: '3×15-20 Reps',
    voiceScript: 'Keep your shoulders depressed away from your ears! Stretch the band horizontally across your collarbone and pinch upper back!',
    phases: [
      { label: '01 Straight Arm Set', cue: 'Palms down at chest level, light slack tension', angleDeg: 90, tensionPct: 55 },
      { label: '02 Rear Delt Sweep', cue: 'Pull wrists wide keeping arms parallel to floor', angleDeg: 145, tensionPct: 87 },
      { label: '03 Sternum Touch', cue: 'Hold full stretch across chest for 1 second', angleDeg: 178, tensionPct: 98 },
      { label: '04 Slow Return', cue: 'Control elastic pullback without shrugging', angleDeg: 92, tensionPct: 80 }
    ]
  },
  {
    guideId: 'eq-bands-monster-walk',
    title: 'Banded Squat & Lateral Monster Walk',
    instructorName: 'Adaeze (SF Pro Model)',
    sfOutfitLabel: 'SF Acidwash Glute Fit',
    primaryImage: sfBandSculptImg,
    secondaryImage: femaleAcidwashImg,
    motionStyle: 'squat_depth',
    tempo: 'Lateral Tension Walk',
    focusMuscles: 'Gluteus Medius, Quads, Hips',
    durationLabel: '3×12 Steps/Side',
    voiceScript: 'Loop band just above knees and drop into a quarter squat! Never let your knees cave inward as you step sideways!',
    phases: [
      { label: '01 Band Placement', cue: 'Strap flat 2 inches above kneecap', angleDeg: 126, tensionPct: 68 },
      { label: '02 Outward Push', cue: 'Keep toes forward, push knees wide cleanly', angleDeg: 120, tensionPct: 88 },
      { label: '03 Lateral Stride', cue: 'Step sideways smoothly without bobbing torso', angleDeg: 118, tensionPct: 97 },
      { label: '04 Tension Hold', cue: 'Keep hip width spacing at end of each step', angleDeg: 122, tensionPct: 92 }
    ]
  },
  {
    guideId: 'eq-bands-seated-row',
    title: 'Banded Seated Row',
    instructorName: 'Adaeze (SF Pro Model)',
    sfOutfitLabel: 'SF Floor Studio Activewear',
    primaryImage: femaleAcidwashImg,
    secondaryImage: bandsImg,
    motionStyle: 'hinge_pull',
    tempo: '2-1-2 Upright Pull',
    focusMuscles: 'Latissimus Dorsi, Biceps, Core',
    durationLabel: '3×12-15 Reps',
    voiceScript: 'Sit tall with chest proud and loop the band securely around both shoe arches! Row straight to your lower ribs without leaning back!',
    phases: [
      { label: '01 Tall Seated Post', cue: 'Soft knees, spine tall perpendicular to floor', angleDeg: 95, tensionPct: 58 },
      { label: '02 Mid-Arch Anchor', cue: 'Band centered on shoe soles so it never slips', angleDeg: 135, tensionPct: 76 },
      { label: '03 Ribcage Row', cue: 'Drive elbows straight back behind torso', angleDeg: 78, tensionPct: 97 },
      { label: '04 Slow Reach Out', cue: 'Let shoulder blades glide forward under load', angleDeg: 168, tensionPct: 78 }
    ]
  },
  {
    guideId: 'eq-bands-assisted-pullup',
    title: 'Assisted Pull-Up with Band',
    instructorName: 'Coach Simeon & Adaeze',
    sfOutfitLabel: 'SF Vertical Pull Kit',
    primaryImage: actionModelsImg,
    secondaryImage: bandsImg,
    motionStyle: 'overhead_drive',
    tempo: '2-1-2 Full Range',
    focusMuscles: 'Lats, Biceps, Forearms, Upper Back',
    durationLabel: '3×6-8 Reps',
    voiceScript: 'Hook heavy band tightly over the pull-up bar and place one foot inside! Drive elbows down toward hips to clear your chin high!',
    phases: [
      { label: '01 Dead Hang Lock', cue: 'Shoulders packed down away from ears', angleDeg: 178, tensionPct: 68 },
      { label: '02 Scapular Pull', cue: 'Initiate by depressing shoulder blades first', angleDeg: 145, tensionPct: 86 },
      { label: '03 Chin-Above-Bar', cue: 'Chest lifted toward bar, elbows tucked down', angleDeg: 62, tensionPct: 99 },
      { label: '04 2-Sec Lower', cue: 'Control downward travel resisting band bounce', angleDeg: 175, tensionPct: 84 }
    ]
  },
  {
    guideId: 'eq-bench-incline-press',
    title: 'Incline Dumbbell Bench Press (30° Angle)',
    instructorName: 'Adaeze (SF Pro Model)',
    sfOutfitLabel: 'SF Monogram Studio Top',
    primaryImage: sfInclineBenchImg,
    secondaryImage: benchImg,
    motionStyle: 'bench_arch',
    tempo: '3-1-1-0 Upper Pec',
    focusMuscles: 'Upper Pectorals, Anterior Deltoids, Triceps',
    durationLabel: '3×8-10 Reps',
    voiceScript: 'Set the bench pin cleanly at thirty degrees! Pin shoulder blades into the pad, plant feet flat, and press over your upper chest!',
    phases: [
      { label: '01 30° Pin Check', cue: 'Bench locked at 30°, feet planted firmly on floor', angleDeg: 150, tensionPct: 58 },
      { label: '02 45° Elbow Dip', cue: 'Lower weights toward outer upper chest', angleDeg: 95, tensionPct: 88 },
      { label: '03 Armpit Stretch', cue: 'Deep controlled pec stretch without bouncing', angleDeg: 78, tensionPct: 97 },
      { label: '04 Upper Pec Press', cue: 'Press dumbbells slightly together above collarbone', angleDeg: 174, tensionPct: 94 }
    ]
  },
  {
    guideId: 'eq-bench-step-up',
    title: 'Bench Dumbbell Step-Up',
    instructorName: 'Adaeze (SF Pro Model)',
    sfOutfitLabel: 'SF Contour Sculpt Kit',
    primaryImage: femalePostureImg,
    secondaryImage: benchImg,
    motionStyle: 'squat_depth',
    tempo: '2-1-2 Single-Leg',
    focusMuscles: 'Glutes, Quads, Single-Leg Balance',
    durationLabel: '3×8 Reps/Leg',
    voiceScript: 'Plant your entire working foot solidly on the bench! Drive purely through that top heel without pushing off your back toes!',
    phases: [
      { label: '01 Full Foot Plant', cue: 'Heel and toe completely flat on bench surface', angleDeg: 90, tensionPct: 62 },
      { label: '02 Forward Hinge', cue: 'Slight torso lean over working knee', angleDeg: 108, tensionPct: 84 },
      { label: '03 Top Heel Drive', cue: 'Stand tall on bench locking working glute', angleDeg: 176, tensionPct: 97 },
      { label: '04 2-Sec Step Down', cue: 'Control descent gently without crashing down', angleDeg: 92, tensionPct: 86 }
    ]
  },
  {
    guideId: 'eq-bench-chest-supported-row',
    title: 'Chest-Supported Incline Row',
    instructorName: 'Adaeze (SF Pro Model)',
    sfOutfitLabel: 'SF Back Builder Set',
    primaryImage: sfBentoverRowImg,
    secondaryImage: benchImg,
    motionStyle: 'hinge_pull',
    tempo: '2-1-2 Zero Momentum',
    focusMuscles: 'Rhomboids, Middle Traps, Rear Deltoids',
    durationLabel: '3×10-12 Reps',
    voiceScript: 'Rest your chest flush on the 45-degree incline pad! Let the bench carry your torso so your middle back does 100% of the work!',
    phases: [
      { label: '01 Prone Pad Seal', cue: 'Sternum supported comfortably on 45° pad', angleDeg: 135, tensionPct: 56 },
      { label: '02 Clean Hanging Stretch', cue: 'Arms hang completely long below shoulders', angleDeg: 175, tensionPct: 68 },
      { label: '03 Wide Upper Back Row', cue: 'Row dumbbells toward hips squeezing rhomboids', angleDeg: 76, tensionPct: 99 },
      { label: '04 Zero-Swing Lower', cue: 'Lower calmly keeping chest glued to pad', angleDeg: 172, tensionPct: 80 }
    ]
  },
  {
    guideId: 'eq-bench-seated-shoulder-press',
    title: 'Seated Dumbbell Shoulder Press',
    instructorName: 'Adaeze (SF Pro Model)',
    sfOutfitLabel: 'SF Pro Training Top',
    primaryImage: sfShoulderPressImg,
    secondaryImage: benchImg,
    motionStyle: 'overhead_drive',
    tempo: '2-1-2 Upright Seat',
    focusMuscles: 'Shoulders, Triceps',
    durationLabel: '3×8-10 Reps',
    voiceScript: 'Set bench to eighty degrees so your spine is fully supported! Plant feet hard and press smoothly in a clean arc!',
    phases: [
      { label: '01 80° Back Lock', cue: 'Lower back and upper traps anchored to pad', angleDeg: 85, tensionPct: 60 },
      { label: '02 Ear-Level Start', cue: 'Dumbbells balanced cleanly over wrists', angleDeg: 90, tensionPct: 76 },
      { label: '03 High Arc Press', cue: 'Drive overhead without clanking weights', angleDeg: 176, tensionPct: 98 },
      { label: '04 Controlled Return', cue: '2-second lowering keeping elbows tucked forward', angleDeg: 88, tensionPct: 84 }
    ]
  },
  {
    guideId: 'eq-kb-russian-swing',
    title: 'Kettlebell Russian Swing',
    instructorName: 'Adaeze (SF Pro Model)',
    sfOutfitLabel: 'SF Iron Kettlebell Set',
    primaryImage: sfKettlebellSwingImg,
    secondaryImage: kettlebellImg,
    motionStyle: 'kettlebell_snap',
    tempo: 'Explosive Hip Snap',
    focusMuscles: 'Glutes, Hamstrings, Core, Shoulders',
    durationLabel: '4×15-20 Swings',
    voiceScript: 'Your arms are only ropes—do NOT lift with your shoulders! Hike the kettlebell back like a football, then snap your hips forward!',
    phases: [
      { label: '01 Triangle Hike', cue: 'Bell placed 1 foot ahead, flat-back hike setup', angleDeg: 112, tensionPct: 65 },
      { label: '02 Deep Hip Load', cue: 'Forearms brush inner thighs at backswing', angleDeg: 92, tensionPct: 88 },
      { label: '03 Explosive Hip Snap', cue: 'Lock knees and squeeze glutes shooting bell up', angleDeg: 178, tensionPct: 99 },
      { label: '04 Chest-Height Float', cue: 'Weight floats weightlessly at sternum level', angleDeg: 178, tensionPct: 85 }
    ]
  },
  {
    guideId: 'eq-kb-goblet-carry',
    title: 'Kettlebell Goblet Carry (Farmer Walk)',
    instructorName: 'Coach Simeon (SF Founder)',
    sfOutfitLabel: 'SF Tactical Conditioning Set',
    primaryImage: malePumpCoverImg,
    secondaryImage: kettlebellImg,
    motionStyle: 'isometric_lock',
    tempo: 'Measured Steady Walk',
    focusMuscles: 'Forearms, Traps, Obliques, Core Stability',
    durationLabel: '3×45-60s Walk',
    voiceScript: 'Crush the horns of the kettlebell tight against your chest! Walk with tall posture, steady breathing, and zero shoulder slouch!',
    phases: [
      { label: '01 Horn Rack Grip', cue: 'Elbows tucked neatly down against ribs', angleDeg: 88, tensionPct: 70 },
      { label: '02 Posture Tall', cue: 'Crown of head lifted toward ceiling', angleDeg: 180, tensionPct: 86 },
      { label: '03 Measured Stride', cue: 'Smooth heel-toe steps keeping ribs braced', angleDeg: 175, tensionPct: 94 },
      { label: '04 Core Lock', cue: 'Zero sideways torso sway under load', angleDeg: 180, tensionPct: 92 }
    ]
  },
  {
    guideId: 'eq-rope-speed-intervals',
    title: 'Speed Jump Rope Intervals',
    instructorName: 'Adaeze (SF Pro Model)',
    sfOutfitLabel: 'SF Speed Rope Cardio Set',
    primaryImage: sfJumpRopeHiitImg,
    secondaryImage: kettlebellImg,
    motionStyle: 'cardio_sprint',
    tempo: '45s Fast / 15s Rest',
    focusMuscles: 'Calves, Cardiovascular Engine, Agility',
    durationLabel: '5×45s Intervals',
    voiceScript: 'Jump just one inch above the concrete on the balls of your feet! Keep elbows close to your sides and rotate strictly from your wrists!',
    phases: [
      { label: '01 Wrist Pivot', cue: 'Elbows pinned tight near hip bones', angleDeg: 165, tensionPct: 58 },
      { label: '02 Silent Bounce', cue: 'Ankles act like pogo springs with soft knees', angleDeg: 162, tensionPct: 86 },
      { label: '03 Minimal Air Gap', cue: 'Clear rope by 1–2 inches max per turn', angleDeg: 170, tensionPct: 94 },
      { label: '04 Steady Breath', cue: 'Relax shoulders and face through high BPM', angleDeg: 168, tensionPct: 90 }
    ]
  },
  {
    guideId: 'eq-kb-clean-and-press',
    title: 'Single-Arm Kettlebell Clean & Press',
    instructorName: 'Coach Simeon & Adaeze',
    sfOutfitLabel: 'SF Pro Strength Capsule',
    primaryImage: sfKettlebellSwingImg,
    secondaryImage: sfShoulderPressImg,
    motionStyle: 'overhead_drive',
    tempo: 'Zipper Clean + Strict Press',
    focusMuscles: 'Total Body (Legs, Hips, Core, Shoulder)',
    durationLabel: '3×6 Reps/Arm',
    voiceScript: 'Pull the kettlebell close to your torso like zipping up a jacket so it settles softly on your forearm—then punch it straight overhead!',
    phases: [
      { label: '01 Single-Arm Hike', cue: 'Thumb points backward between thighs', angleDeg: 100, tensionPct: 68 },
      { label: '02 Jacket-Zip Pull', cue: 'Snap hips and punch hand around bell softly', angleDeg: 85, tensionPct: 91 },
      { label: '03 Rack Stabilization', cue: 'Wrist straight, fist under chin, abs braced', angleDeg: 80, tensionPct: 88 },
      { label: '04 Strict Overhead Lock', cue: 'Press straight up beside ear and lower cleanly', angleDeg: 178, tensionPct: 99 }
    ]
  },

  // =========================================================
  // DAILY TIPS FORM LAB PRESETS (5 DISTINCT GUIDES)
  // =========================================================
  {
    guideId: 'lab-squat-mastery',
    title: 'Squat Form Mastery',
    instructorName: 'Adaeze (SF Pro Model)',
    sfOutfitLabel: 'SF Contour Biomechanics Kit',
    primaryImage: femalePostureImg,
    secondaryImage: femaleModelImg,
    motionStyle: 'squat_depth',
    tempo: '3-1-1-0 Form Check',
    focusMuscles: 'Quadriceps, Glutes & Knee Tracking',
    durationLabel: 'Form Lab 01',
    voiceScript: 'Root big toe, pinky toe, and heel into a tripod! Push knees cleanly over second toe and stand tall through your heels!',
    phases: [
      { label: '01 Tripod Foot', cue: 'Even pressure across heel and forefoot', angleDeg: 176, tensionPct: 52 },
      { label: '02 Knee Track', cue: 'Knees track in line with second toe', angleDeg: 110, tensionPct: 84 },
      { label: '03 Below Parallel', cue: 'Keep chest proud and ribs stacked', angleDeg: 86, tensionPct: 98 },
      { label: '04 Power Ascent', cue: 'Hips and shoulders rise at same rate', angleDeg: 178, tensionPct: 88 }
    ]
  },
  {
    guideId: 'lab-pushup-cadence',
    title: 'Push-Up Cadence',
    instructorName: 'Adaeze (SF Pro Model)',
    sfOutfitLabel: 'SF Acidwash Sports Set',
    primaryImage: sfPushupPlankImg,
    secondaryImage: femaleAcidwashImg,
    motionStyle: 'pushup_press',
    tempo: '3-1-1-0 Chest Sweep',
    focusMuscles: 'Pectorals, Front Delts & Core Bracing',
    durationLabel: 'Form Lab 02',
    voiceScript: 'Arrow-shaped elbows at forty-five degrees—never flared wide like a T! Move head, chest, and hips together in one clean line!',
    phases: [
      { label: '01 Arrow Set', cue: 'Hands turn slightly out, core engaged', angleDeg: 180, tensionPct: 60 },
      { label: '02 Forward Shift', cue: 'Shoulders glide gently ahead of wrists', angleDeg: 112, tensionPct: 86 },
      { label: '03 Full Depth Hover', cue: 'Sternum 2 inches from floor, glutes active', angleDeg: 85, tensionPct: 98 },
      { label: '04 Crisp Lockout', cue: 'Push floor away completely at top', angleDeg: 178, tensionPct: 89 }
    ]
  },
  {
    guideId: 'lab-bentover-row',
    title: 'Bent-Over Row',
    instructorName: 'Adaeze (SF Pro Model)',
    sfOutfitLabel: 'SF Flame Studio Set',
    primaryImage: sfBentoverRowImg,
    secondaryImage: dumbbellsImg,
    motionStyle: 'hinge_pull',
    tempo: '2-2-2-0 Lat Lock',
    focusMuscles: 'Latissimus Dorsi & Posture Muscles',
    durationLabel: 'Form Lab 03',
    voiceScript: 'Flatten your back at forty-five degrees and imagine squeezing a pencil between your shoulder blades at the top of every rep!',
    phases: [
      { label: '01 Spine Lock', cue: 'Neutral lower back, gaze 3 feet ahead', angleDeg: 135, tensionPct: 62 },
      { label: '02 Elbow Drive', cue: 'Lead motion with elbows moving behind torso', angleDeg: 98, tensionPct: 89 },
      { label: '03 2s Top Squeeze', cue: 'Hold peak back contraction cleanly', angleDeg: 75, tensionPct: 99 },
      { label: '04 Smooth Stretch', cue: 'Let arms straighten completely without rounding', angleDeg: 170, tensionPct: 76 }
    ]
  },
  {
    guideId: 'lab-overhead-press',
    title: 'Overhead Press',
    instructorName: 'Adaeze (SF Pro Model)',
    sfOutfitLabel: 'SF Deltoid Sculpt Kit',
    primaryImage: sfShoulderPressImg,
    secondaryImage: actionModelsImg,
    motionStyle: 'overhead_drive',
    tempo: '2-0-2-0 Stacked Line',
    focusMuscles: 'Deltoids, Upper Chest & Anti-Extension Core',
    durationLabel: 'Form Lab 04',
    voiceScript: 'Tuck your ribs down before pressing! Drive weights vertically so your wrists, elbows, and shoulders stack straight over your heels!',
    phases: [
      { label: '01 Ribcage Down', cue: 'Prevent lower back sway before lifting', angleDeg: 86, tensionPct: 64 },
      { label: '02 Vertical Path', cue: 'Push straight upward past forehead', angleDeg: 140, tensionPct: 90 },
      { label: '03 Joint Stack', cue: 'Wrists directly above shoulders and hips', angleDeg: 178, tensionPct: 98 },
      { label: '04 Slow Return', cue: 'Control dumbbells calmly down to front delts', angleDeg: 88, tensionPct: 84 }
    ]
  },
  {
    guideId: 'lab-core-plank',
    title: 'Core Plank',
    instructorName: 'Adaeze (SF Pro Model)',
    sfOutfitLabel: 'SF Core Compression Set',
    primaryImage: sfPushupPlankImg,
    secondaryImage: sfCoreBicycleImg,
    motionStyle: 'isometric_lock',
    tempo: 'Maximum Tension Hold',
    focusMuscles: 'Transverse Abdominis & Lumbar Shield',
    durationLabel: 'Form Lab 05',
    voiceScript: 'Pull your elbows gently backward toward your toes while squeezing your glutes! That turns a relaxed plank into full-body core iron!',
    phases: [
      { label: '01 Forearm Anchor', cue: 'Elbows straight below shoulder joints', angleDeg: 90, tensionPct: 68 },
      { label: '02 Glute Tuck', cue: 'Squeeze glutes to remove lower back dip', angleDeg: 180, tensionPct: 88 },
      { label: '03 Isometric Pull', cue: 'Pull elbows and toes subtly toward each other', angleDeg: 180, tensionPct: 99 },
      { label: '04 Slow Nasal Breath', cue: 'Keep core braced while breathing steadily', angleDeg: 180, tensionPct: 95 }
    ]
  }
];

const ID_ALIAS_MAP: Record<string, string> = {
  'e-1': 'w1-e1-high-knees',
  'e-2': 'w1-e2-prison-squats',
  'e-3': 'w1-e3-pushups',
  'e-4': 'w1-e4-mountain-climbers',
  'e-5': 'w1-e5-glute-bridges',
  'e-6': 'w1-e6-shadow-boxing',
  'e-7': 'w1-e7-forearm-plank',
  'e-201': 'w2-e201-dead-bug',
  'e-202': 'w2-e202-bicycle-crunches',
  'e-203': 'w2-e203-flutter-kicks',
  'e-204': 'w2-e204-side-plank-right',
  'e-205': 'w2-e205-side-plank-left',
  'e-206': 'w2-e206-bird-dog',
  'e-301': 'w3-e301-cat-cow',
  'e-302': 'w3-e302-hip-flexor-stretch',
  'e-303': 'w3-e303-chest-opener',
  'e-304': 'w3-e304-cobra-childs-pose',
  'e-401': 'w4-e401-tempo-squats',
  'e-402': 'w4-e402-diamond-pushups',
  'e-403': 'w4-e403-reverse-lunges',
  'e-404': 'w4-e404-pike-pushups',
  'e-405': 'w4-e405-wall-sit',
  'e-406': 'w4-e406-burpee-leap',
  'e-501': 'w5-e501-goblet-squat',
  'e-502': 'w5-e502-bentover-row',
  'e-503': 'w5-e503-overhead-press',
  'e-504': 'w5-e504-rdl',
  'e-505': 'w5-e505-farmer-march',
  'e-601': 'w6-e601-band-pullapart',
  'e-602': 'w6-e602-banded-monster-walk',
  'e-603': 'w6-e603-banded-bicep-curl',
  'e-604': 'w6-e604-banded-good-morning',
  'e-605': 'w6-e605-jump-rope-hiit',
  'eq-dumbbells-barbell-0': 'eq-dumbbells-goblet-squat',
  'eq-dumbbells-barbell-1': 'eq-dumbbells-rdl',
  'eq-dumbbells-barbell-2': 'eq-dumbbells-shoulder-press',
  'eq-dumbbells-barbell-3': 'eq-dumbbells-bentover-row',
  'eq-resistance-bands-0': 'eq-bands-pull-aparts',
  'eq-resistance-bands-1': 'eq-bands-monster-walk',
  'eq-resistance-bands-2': 'eq-bands-seated-row',
  'eq-resistance-bands-3': 'eq-bands-assisted-pullup',
  'eq-adjustable-bench-0': 'eq-bench-incline-press',
  'eq-adjustable-bench-1': 'eq-bench-step-up',
  'eq-adjustable-bench-2': 'eq-bench-chest-supported-row',
  'eq-adjustable-bench-3': 'eq-bench-seated-shoulder-press',
  'eq-kettlebell-jump-rope-0': 'eq-kb-russian-swing',
  'eq-kettlebell-jump-rope-1': 'eq-kb-goblet-carry',
  'eq-kettlebell-jump-rope-2': 'eq-rope-speed-intervals',
  'eq-kettlebell-jump-rope-3': 'eq-kb-clean-and-press'
};

export function getUniqueExerciseVideoConfig(params: {
  exerciseId?: string;
  exerciseName?: string;
  focusMuscles?: string;
  instructions?: string;
  tip?: string;
}): ExerciseVideoConfig {
  const { exerciseId, exerciseName = 'Exercise Demo', focusMuscles, instructions, tip } = params;

  // 1. Direct ID / Alias match
  if (exerciseId) {
    const mappedId = ID_ALIAS_MAP[exerciseId] || exerciseId;
    const byId = CATALOG_ENTRIES.find((item) => item.guideId === mappedId);
    if (byId) return byId;
  }

  // 2. Exact case-insensitive title match
  const normalizedName = exerciseName.trim().toLowerCase();
  const byExactName = CATALOG_ENTRIES.find(
    (item) => item.title.trim().toLowerCase() === normalizedName
  );
  if (byExactName) return byExactName;

  // 3. Partial semantic match
  const byPartial = CATALOG_ENTRIES.find((item) => {
    const itemLower = item.title.toLowerCase();
    return normalizedName.includes(itemLower) || itemLower.includes(normalizedName);
  });
  if (byPartial) {
    return {
      ...byPartial,
      guideId: `${byPartial.guideId}-${normalizedName.replace(/[^a-z0-9]+/g, '-')}`,
      title: exerciseName,
      focusMuscles: focusMuscles || byPartial.focusMuscles,
      voiceScript: tip ? `${byPartial.voiceScript} ${tip}` : byPartial.voiceScript
    };
  }

  // 4. Keyword heuristic fallback with unique guideId and bespoke text
  let imagePair: [string, string] = [femalePostureImg, femaleModelImg];
  let motionStyle: MotionBiomechanicsStyle = 'squat_depth';

  if (normalizedName.includes('push') || normalizedName.includes('plank')) {
    imagePair = [sfPushupPlankImg, femaleAcidwashImg];
    motionStyle = normalizedName.includes('plank') ? 'isometric_lock' : 'pushup_press';
  } else if (normalizedName.includes('row') || normalizedName.includes('pull')) {
    imagePair = [sfBentoverRowImg, dumbbellsImg];
    motionStyle = 'hinge_pull';
  } else if (normalizedName.includes('press') || normalizedName.includes('shoulder')) {
    imagePair = [sfShoulderPressImg, actionModelsImg];
    motionStyle = 'overhead_drive';
  } else if (normalizedName.includes('bench') || normalizedName.includes('incline')) {
    imagePair = [sfInclineBenchImg, benchImg];
    motionStyle = 'bench_arch';
  } else if (normalizedName.includes('kettlebell') || normalizedName.includes('swing')) {
    imagePair = [sfKettlebellSwingImg, kettlebellImg];
    motionStyle = 'kettlebell_snap';
  } else if (normalizedName.includes('band')) {
    imagePair = [sfBandSculptImg, bandsImg];
    motionStyle = 'band_tension';
  } else if (normalizedName.includes('rope') || normalizedName.includes('skip') || normalizedName.includes('cardio') || normalizedName.includes('jump')) {
    imagePair = [sfJumpRopeHiitImg, femaleContourImg];
    motionStyle = 'cardio_sprint';
  } else if (normalizedName.includes('core') || normalizedName.includes('crunch') || normalizedName.includes('ab') || normalizedName.includes('bicycle')) {
    imagePair = [sfCoreBicycleImg, femaleAcidwashImg];
    motionStyle = 'core_rotation';
  } else if (normalizedName.includes('curl') || normalizedName.includes('bicep')) {
    imagePair = [malePostureImg, maleModelImg];
    motionStyle = 'curl_peak';
  }

  return {
    guideId: `custom-${normalizedName.replace(/[^a-z0-9]+/g, '-')}`,
    title: exerciseName,
    instructorName: 'Adaeze (SF Pro Model)',
    sfOutfitLabel: 'Simeon Fitness Pro Kit',
    primaryImage: imagePair[0],
    secondaryImage: imagePair[1],
    motionStyle,
    tempo: '3-1-1-0 Pro Tempo',
    focusMuscles: focusMuscles || 'Primary & Stabilizer Chains',
    durationLabel: 'Pro Demo',
    voiceScript: instructions
      ? `${exerciseName}. ${instructions} ${tip || ''}`.trim()
      : `Focus on crisp control during ${exerciseName}. Keep core braced and breathe steadily.`,
    phases: [
      { label: '01 Alignment Setup', cue: 'Stack joints cleanly and brace core', angleDeg: 170, tensionPct: 55 },
      { label: '02 Controlled Initiate', cue: instructions ? instructions.slice(0, 62) : 'Move smoothly under muscle control', angleDeg: 112, tensionPct: 84 },
      { label: '03 Peak Contraction', cue: tip ? tip.slice(0, 62) : 'Pause 1 beat at peak muscle squeeze', angleDeg: 88, tensionPct: 97 },
      { label: '04 Smooth Return', cue: 'Resist momentum and reset posture cleanly', angleDeg: 172, tensionPct: 80 }
    ]
  };
}
