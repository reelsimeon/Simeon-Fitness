import { SimeonRig, MuscleGroupKey, PropKey } from './simeonRig';

export type ExerciseAnimKey =
  | 'idle_coach'
  | 'squat'
  | 'goblet_squat'
  | 'sumo_squat'
  | 'wall_sit'
  | 'lunge'
  | 'step_up'
  | 'monster_walk'
  | 'pushup'
  | 'diamond_pushup'
  | 'incline_pushup'
  | 'pike_pushup'
  | 'plank'
  | 'side_plank'
  | 'mountain_climber'
  | 'crunch'
  | 'bicycle_crunch'
  | 'flutter_kick'
  | 'dead_bug'
  | 'bird_dog'
  | 'glute_bridge'
  | 'row'
  | 'pull_apart'
  | 'lat_pulldown'
  | 'deadlift_rdl'
  | 'good_morning'
  | 'superman'
  | 'shoulder_press'
  | 'lateral_raise'
  | 'bicep_curl'
  | 'hammer_curl'
  | 'tricep_dip'
  | 'bench_press'
  | 'chest_fly'
  | 'kettlebell_swing'
  | 'jumping_jack'
  | 'high_knees'
  | 'burpee'
  | 'jump_rope'
  | 'shadow_box'
  | 'walk'
  | 'run_treadmill'
  | 'neck_shoulder_stretch'
  | 'cat_cow'
  | 'hip_flexor_stretch'
  | 'cobra_child_pose'
  | 'hamstring_stretch'
  | 'chest_opener'
  | 'quad_stretch'
  | 'box_breathing'
  | 'hydration_sip'
  | 'nutrition_coach';

export interface PoseTelemetry {
  phaseIndex: 0 | 1 | 2 | 3;
  breathCue: 'Inhale' | 'Exhale' | 'Steady Breath' | 'Hold & Brace';
  jointAngleDeg: number;
  tensionPct: number;
}

const smoothstep = (x: number): number => {
  const t = Math.max(0, Math.min(1, x));
  return t * t * (3 - 2 * t);
};

// Smooth 0 -> 1 -> 0 rep wave over phase01
const repWave = (p: number): number => smoothstep(0.5 - 0.5 * Math.cos(p * Math.PI * 2));

const clamp = (v: number, lo: number, hi: number): number => Math.max(lo, Math.min(hi, v));

export function getPropsForAnimation(animKey: ExerciseAnimKey, fallbackProps?: PropKey[]): PropKey[] {
  if (fallbackProps && fallbackProps.length > 0) return fallbackProps;
  switch (animKey) {
    case 'pushup':
    case 'diamond_pushup':
    case 'pike_pushup':
    case 'plank':
    case 'side_plank':
    case 'mountain_climber':
    case 'crunch':
    case 'bicycle_crunch':
    case 'flutter_kick':
    case 'dead_bug':
    case 'bird_dog':
    case 'glute_bridge':
    case 'superman':
    case 'cat_cow':
    case 'hip_flexor_stretch':
    case 'cobra_child_pose':
    case 'hamstring_stretch':
      return ['mat'];
    case 'row':
    case 'deadlift_rdl':
    case 'shoulder_press':
    case 'lateral_raise':
    case 'bicep_curl':
    case 'hammer_curl':
    case 'chest_fly':
      return ['dumbbells'];
    case 'goblet_squat':
      return ['dumbbells'];
    case 'bench_press':
    case 'incline_pushup':
    case 'tricep_dip':
    case 'step_up':
      return ['bench', 'dumbbells'];
    case 'pull_apart':
    case 'monster_walk':
      return ['band'];
    case 'kettlebell_swing':
      return ['kettlebell'];
    case 'jump_rope':
      return ['jump_rope'];
    case 'walk':
    case 'run_treadmill':
      return ['treadmill'];
    case 'hydration_sip':
      return ['water_bottle'];
    case 'nutrition_coach':
      return ['nutrition_bowl', 'water_bottle'];
    case 'good_morning':
      return ['barbell'];
    default:
      return [];
  }
}

export function applyExercisePose(
  rig: SimeonRig,
  animKey: ExerciseAnimKey,
  phase01: number,
  elapsedSec: number,
  muscles: MuscleGroupKey[],
  intensity = 1.0
): PoseTelemetry {
  rig.resetPose();
  const p = ((phase01 % 1) + 1) % 1;
  const w = repWave(p) * clamp(intensity, 0.72, 1.15);
  const sin2 = Math.sin(p * Math.PI * 2);
  const sin4 = Math.sin(p * Math.PI * 4);
  const breath = Math.sin(elapsedSec * 2.1);

  // Subtle living breathing & eye blink on every exercise
  rig.chest.scale.set(1 + breath * 0.012, 1 + breath * 0.008, 1 + breath * 0.018);
  const blinkCycle = elapsedSec % 4.3;
  const blinkScale = blinkCycle > 4.14 ? Math.sin(((blinkCycle - 4.14) / 0.16) * Math.PI) : 0;
  rig.leftEyelid.scale.y = 0.08 + blinkScale * 0.96;
  rig.rightEyelid.scale.y = 0.08 + blinkScale * 0.96;
  rig.mouth.scale.y = 0.75 + Math.max(0, breath) * 0.45;

  // Toggle special prop states per animation
  const showGoblet = animKey === 'goblet_squat';
  if (rig.gobletDumbbell.visible !== showGoblet) {
    rig.gobletDumbbell.visible = showGoblet;
  }
  if (showGoblet) {
    rig.leftHandDumbbell.visible = false;
    rig.rightHandDumbbell.visible = false;
  }
  if (animKey === 'incline_pushup' || animKey === 'tricep_dip' || animKey === 'step_up') {
    rig.leftHandDumbbell.visible = false;
    rig.rightHandDumbbell.visible = false;
  }
  if (animKey === 'monster_walk') {
    rig.handBand.visible = false;
    rig.studioProps.kneeBand.visible = true;
  } else if (animKey === 'pull_apart') {
    rig.handBand.visible = true;
    rig.studioProps.kneeBand.visible = false;
  }

  let breathCue: PoseTelemetry['breathCue'] = 'Steady Breath';
  let jointAngleDeg = Math.round(175 - w * 80);
  let tensionPct = Math.round(48 + w * 48);

  const legDropForBend = (hipAngle: number) => {
    const thighLen = 0.44;
    const shinLen = 0.41;
    const kneeY = Math.cos(hipAngle) * thighLen + Math.cos(0) * shinLen;
    return clamp(0.85 - kneeY, 0, 0.48);
  };

  switch (animKey) {
    // ---------------------------------------------------
    // SQUAT FAMILY
    // ---------------------------------------------------
    case 'squat':
    case 'goblet_squat':
    case 'sumo_squat': {
      const depth = 0.36 * w;
      const hipPitch = -1.12 * w;
      const kneePitch = 1.62 * w;
      const anklePitch = -0.5 * w;
      const wide = animKey === 'sumo_squat' ? 0.28 : 0.14;

      rig.hips.position.y = 0.98 - depth;
      rig.spine.rotation.x = 0.38 * w;
      rig.chest.rotation.x = 0.14 * w;
      rig.head.rotation.x = -0.35 * w;

      rig.leftHip.rotation.set(hipPitch, 0, wide);
      rig.rightHip.rotation.set(hipPitch, 0, -wide);
      rig.leftKnee.rotation.x = kneePitch;
      rig.rightKnee.rotation.x = kneePitch;
      rig.leftAnkle.rotation.x = anklePitch;
      rig.rightAnkle.rotation.x = anklePitch;

      if (showGoblet) {
        rig.leftShoulder.rotation.set(-0.95, 0.3, 0.25);
        rig.rightShoulder.rotation.set(-0.95, -0.3, -0.25);
        rig.leftElbow.rotation.set(-1.35, 0, 0);
        rig.rightElbow.rotation.set(-1.35, 0, 0);
      } else {
        rig.leftShoulder.rotation.set(-1.2 * w - 0.15, 0, 0.18);
        rig.rightShoulder.rotation.set(-1.2 * w - 0.15, 0, -0.18);
        rig.leftElbow.rotation.x = -0.35;
        rig.rightElbow.rotation.x = -0.35;
      }
      breathCue = p < 0.5 ? 'Inhale' : 'Exhale';
      jointAngleDeg = Math.round(176 - w * 88);
      break;
    }

    case 'wall_sit': {
      const micro = Math.sin(elapsedSec * 7) * 0.008;
      rig.hips.position.set(0, 0.62 + micro, -0.25);
      rig.spine.rotation.x = -0.05;
      rig.leftHip.rotation.set(-1.45, 0, 0.12);
      rig.rightHip.rotation.set(-1.45, 0, -0.12);
      rig.leftKnee.rotation.x = 1.48;
      rig.rightKnee.rotation.x = 1.48;
      rig.leftAnkle.rotation.x = -0.03;
      rig.rightAnkle.rotation.x = -0.03;
      rig.leftShoulder.rotation.set(-0.15, 0, 0.18);
      rig.rightShoulder.rotation.set(-0.15, 0, -0.18);
      breathCue = 'Hold & Brace';
      jointAngleDeg = 90;
      tensionPct = 94;
      break;
    }

    case 'monster_walk': {
      const stepX = sin2 * 0.16;
      const squat = 0.18;
      rig.hips.position.set(stepX, 0.98 - squat, 0);
      rig.spine.rotation.x = 0.25;
      rig.leftHip.rotation.set(-0.55, 0, 0.22 + Math.max(0, sin2) * 0.22);
      rig.rightHip.rotation.set(-0.55, 0, -0.22 + Math.min(0, sin2) * 0.22);
      rig.leftKnee.rotation.x = 0.85;
      rig.rightKnee.rotation.x = 0.85;
      rig.leftAnkle.rotation.x = -0.3;
      rig.rightAnkle.rotation.x = -0.3;
      rig.leftShoulder.rotation.set(-0.85, -0.3, 0.25);
      rig.rightShoulder.rotation.set(-0.85, 0.3, -0.25);
      rig.leftElbow.rotation.x = -1.25;
      rig.rightElbow.rotation.x = -1.25;
      rig.studioProps.kneeBand.position.set(stepX, 0.56, 0.08);
      breathCue = 'Steady Breath';
      jointAngleDeg = 122;
      break;
    }

    case 'lunge':
    case 'step_up': {
      const side = Math.floor(p * 2) === 0 ? 1 : -1;
      const subP = (p * 2) % 1;
      const lw = repWave(subP);
      rig.hips.position.y = 0.98 - lw * 0.28;
      rig.spine.rotation.x = 0.12 * lw;

      const leadHip = side > 0 ? rig.leftHip : rig.rightHip;
      const leadKnee = side > 0 ? rig.leftKnee : rig.rightKnee;
      const leadAnkle = side > 0 ? rig.leftAnkle : rig.rightAnkle;
      const trailHip = side > 0 ? rig.rightHip : rig.leftHip;
      const trailKnee = side > 0 ? rig.rightKnee : rig.leftKnee;
      const trailAnkle = side > 0 ? rig.rightAnkle : rig.leftAnkle;

      leadHip.rotation.x = -1.2 * lw;
      leadKnee.rotation.x = 1.25 * lw;
      leadAnkle.rotation.x = -0.05 * lw;

      trailHip.rotation.x = 0.65 * lw;
      trailKnee.rotation.x = 1.15 * lw;
      trailAnkle.rotation.x = -0.45 * lw;

      rig.leftShoulder.rotation.set(-0.5 * lw, 0, 0.18);
      rig.rightShoulder.rotation.set(-0.5 * lw, 0, -0.18);
      rig.leftElbow.rotation.x = -0.8 * lw;
      rig.rightElbow.rotation.x = -0.8 * lw;

      if (animKey === 'step_up') {
        rig.studioProps.bench.position.set(0, 0, 0.72);
      }
      breathCue = subP < 0.5 ? 'Inhale' : 'Exhale';
      jointAngleDeg = Math.round(174 - lw * 84);
      break;
    }

    // ---------------------------------------------------
    // PUSH-UP FAMILY (Horizontal body grounded over mat!)
    // ---------------------------------------------------
    case 'pushup':
    case 'diamond_pushup': {
      const narrow = animKey === 'diamond_pushup';
      const dip = w * 0.21;
      rig.hips.position.set(0, 0.42 - dip * 0.65, -0.25);
      rig.hips.rotation.x = Math.PI * 0.48 - w * 0.08;
      rig.spine.rotation.x = 0.04;
      rig.head.rotation.x = -0.88;

      rig.leftShoulder.rotation.set(-1.35 + w * 0.48, 0, narrow ? -0.1 : 0.34);
      rig.rightShoulder.rotation.set(-1.35 + w * 0.48, 0, narrow ? 0.1 : -0.34);
      rig.leftElbow.rotation.x = -0.22 - w * 1.38;
      rig.rightElbow.rotation.x = -0.22 - w * 1.38;
      rig.leftWrist.rotation.x = -1.1;
      rig.rightWrist.rotation.x = -1.1;

      rig.leftHip.rotation.x = 0.08;
      rig.rightHip.rotation.x = 0.08;
      rig.leftAnkle.rotation.x = -0.85;
      rig.rightAnkle.rotation.x = -0.85;

      rig.contactShadow.scale.set(1.2, 2.2, 1);
      breathCue = p < 0.5 ? 'Inhale' : 'Exhale';
      jointAngleDeg = Math.round(178 - w * 92);
      break;
    }

    case 'incline_pushup': {
      const dip = w * 0.16;
      rig.studioProps.bench.position.set(0, 0, 0.65);
      rig.hips.position.set(0, 0.72 - dip * 0.6, -0.15);
      rig.hips.rotation.x = 0.96 + w * 0.12;
      rig.head.rotation.x = -0.6;
      rig.leftShoulder.rotation.set(-1.2 + w * 0.4, 0, 0.25);
      rig.rightShoulder.rotation.set(-1.2 + w * 0.4, 0, -0.25);
      rig.leftElbow.rotation.x = -0.2 - w * 1.2;
      rig.rightElbow.rotation.x = -0.2 - w * 1.2;
      rig.leftAnkle.rotation.x = -0.5;
      rig.rightAnkle.rotation.x = -0.5;
      breathCue = p < 0.5 ? 'Inhale' : 'Exhale';
      jointAngleDeg = Math.round(170 - w * 78);
      break;
    }

    case 'pike_pushup': {
      rig.hips.position.set(0, 0.92 - w * 0.16, -0.05);
      rig.hips.rotation.x = 0.75;
      rig.spine.rotation.x = 0.95;
      rig.chest.rotation.x = 0.35;
      rig.head.rotation.x = -0.4;
      rig.leftShoulder.rotation.set(-2.55 + w * 0.35, 0, 0.28);
      rig.rightShoulder.rotation.set(-2.55 + w * 0.35, 0, -0.28);
      rig.leftElbow.rotation.x = -0.2 - w * 1.25;
      rig.rightElbow.rotation.x = -0.2 - w * 1.25;
      rig.leftHip.rotation.x = -1.2;
      rig.rightHip.rotation.x = -1.2;
      rig.leftKnee.rotation.x = 0.18;
      rig.rightKnee.rotation.x = 0.18;
      breathCue = p < 0.5 ? 'Inhale' : 'Exhale';
      jointAngleDeg = Math.round(165 - w * 82);
      break;
    }

    // ---------------------------------------------------
    // CORE / MAT EXERCISES
    // ---------------------------------------------------
    case 'plank': {
      const micro = Math.sin(elapsedSec * 5) * 0.005;
      rig.hips.position.set(0, 0.36 + micro, -0.22);
      rig.hips.rotation.x = Math.PI * 0.49;
      rig.head.rotation.x = -0.95;
      rig.leftShoulder.rotation.set(-1.32, 0, 0.12);
      rig.rightShoulder.rotation.set(-1.32, 0, -0.12);
      rig.leftElbow.rotation.x = -1.45;
      rig.rightElbow.rotation.x = -1.45;
      rig.leftAnkle.rotation.x = -0.9;
      rig.rightAnkle.rotation.x = -0.9;
      rig.contactShadow.scale.set(1.2, 2.2, 1);
      breathCue = 'Hold & Brace';
      jointAngleDeg = 180;
      tensionPct = 95;
      break;
    }

    case 'side_plank': {
      rig.hips.position.set(0, 0.36, 0);
      rig.hips.rotation.set(0, 0, Math.PI * 0.42);
      rig.spine.rotation.z = -0.05;
      rig.rightShoulder.rotation.set(0, 0, -1.45);
      rig.rightElbow.rotation.set(0, 0, -1.35);
      rig.leftShoulder.rotation.set(0, 0, 1.55 + w * 0.15);
      rig.contactShadow.scale.set(1.9, 1.0, 1);
      breathCue = 'Hold & Brace';
      jointAngleDeg = 178;
      tensionPct = 93;
      break;
    }

    case 'mountain_climber': {
      const drive = sin2;
      rig.hips.position.set(0, 0.44 + Math.abs(drive) * 0.02, -0.22);
      rig.hips.rotation.x = Math.PI * 0.48;
      rig.head.rotation.x = -0.92;
      rig.leftShoulder.rotation.set(-1.38, 0, 0.18);
      rig.rightShoulder.rotation.set(-1.38, 0, -0.18);
      rig.leftElbow.rotation.x = -0.18;
      rig.rightElbow.rotation.x = -0.18;
      rig.leftHip.rotation.x = drive > 0 ? -drive * 1.15 : 0.12;
      rig.leftKnee.rotation.x = drive > 0 ? drive * 1.55 : 0.05;
      rig.rightHip.rotation.x = drive < 0 ? drive * 1.15 : 0.12;
      rig.rightKnee.rotation.x = drive < 0 ? -drive * 1.55 : 0.05;
      rig.contactShadow.scale.set(1.2, 2.2, 1);
      breathCue = 'Exhale';
      jointAngleDeg = Math.round(170 - Math.abs(drive) * 88);
      break;
    }

    case 'crunch': {
      rig.hips.position.set(0, 0.12, -0.1);
      rig.hips.rotation.x = -Math.PI * 0.48;
      rig.spine.rotation.x = 0.25 + w * 0.55;
      rig.chest.rotation.x = 0.15 + w * 0.35;
      rig.head.rotation.x = 0.2;
      rig.leftHip.rotation.set(-1.25, 0, 0.12);
      rig.rightHip.rotation.set(-1.25, 0, -0.12);
      rig.leftKnee.rotation.x = 1.65;
      rig.rightKnee.rotation.x = 1.65;
      rig.leftShoulder.rotation.set(-1.2, 0.35, 0.55);
      rig.rightShoulder.rotation.set(-1.2, -0.35, -0.55);
      rig.leftElbow.rotation.x = -1.75;
      rig.rightElbow.rotation.x = -1.75;
      rig.contactShadow.scale.set(1.2, 2.1, 1);
      breathCue = p < 0.5 ? 'Exhale' : 'Inhale';
      jointAngleDeg = Math.round(140 - w * 65);
      break;
    }

    case 'bicycle_crunch': {
      const twist = sin2;
      rig.hips.position.set(0, 0.12, -0.1);
      rig.hips.rotation.x = -Math.PI * 0.48;
      rig.spine.rotation.set(0.45, twist * 0.48, 0);
      rig.chest.rotation.x = 0.25;
      rig.leftShoulder.rotation.set(-1.15, 0.35, 0.55);
      rig.rightShoulder.rotation.set(-1.15, -0.35, -0.55);
      rig.leftElbow.rotation.x = -1.65;
      rig.rightElbow.rotation.x = -1.65;

      rig.leftHip.rotation.x = twist > 0 ? -1.4 : -0.35;
      rig.leftKnee.rotation.x = twist > 0 ? 1.55 : 0.15;
      rig.rightHip.rotation.x = twist < 0 ? -1.4 : -0.35;
      rig.rightKnee.rotation.x = twist < 0 ? 1.55 : 0.15;
      rig.contactShadow.scale.set(1.2, 2.1, 1);
      breathCue = 'Exhale';
      jointAngleDeg = Math.round(92 + Math.abs(twist) * 45);
      break;
    }

    case 'flutter_kick': {
      const kick = sin4;
      rig.hips.position.set(0, 0.12, -0.1);
      rig.hips.rotation.x = -Math.PI * 0.48;
      rig.spine.rotation.x = 0.22;
      rig.leftShoulder.rotation.set(0.05, 0, 0.16);
      rig.rightShoulder.rotation.set(0.05, 0, -0.16);
      rig.leftHip.rotation.x = -0.35 + kick * 0.24;
      rig.rightHip.rotation.x = -0.35 - kick * 0.24;
      rig.leftKnee.rotation.x = 0.1;
      rig.rightKnee.rotation.x = 0.1;
      rig.contactShadow.scale.set(1.2, 2.2, 1);
      breathCue = 'Steady Breath';
      jointAngleDeg = 165;
      break;
    }

    case 'dead_bug': {
      const ext = sin2;
      rig.hips.position.set(0, 0.12, -0.1);
      rig.hips.rotation.x = -Math.PI * 0.5;
      rig.leftShoulder.rotation.x = -1.55 + (ext > 0 ? -ext * 1.15 : 0);
      rig.rightShoulder.rotation.x = -1.55 + (ext < 0 ? ext * 1.15 : 0);
      rig.leftHip.rotation.x = -1.55 + (ext < 0 ? -ext * 1.15 : 0);
      rig.leftKnee.rotation.x = 1.55 - (ext < 0 ? -ext * 1.1 : 0);
      rig.rightHip.rotation.x = -1.55 + (ext > 0 ? ext * 1.15 : 0);
      rig.rightKnee.rotation.x = 1.55 - (ext > 0 ? ext * 1.1 : 0);
      rig.contactShadow.scale.set(1.2, 2.1, 1);
      breathCue = 'Exhale';
      jointAngleDeg = Math.round(90 + Math.abs(ext) * 78);
      break;
    }

    case 'bird_dog': {
      const reach = sin2;
      rig.hips.position.set(0, 0.52, -0.2);
      rig.hips.rotation.x = Math.PI * 0.48;
      rig.head.rotation.x = -1.1;
      rig.leftShoulder.rotation.x = -1.55 + (reach > 0 ? -reach * 1.3 : 0);
      rig.rightShoulder.rotation.x = -1.55 + (reach < 0 ? reach * 1.3 : 0);
      rig.leftHip.rotation.x = -1.55 + (reach < 0 ? -reach * 1.45 : 0);
      rig.leftKnee.rotation.x = 1.55 - (reach < 0 ? -reach * 1.38 : 0);
      rig.rightHip.rotation.x = -1.55 + (reach > 0 ? reach * 1.45 : 0);
      rig.rightKnee.rotation.x = 1.55 - (reach > 0 ? reach * 1.38 : 0);
      rig.contactShadow.scale.set(1.2, 2.0, 1);
      breathCue = 'Exhale';
      jointAngleDeg = Math.round(95 + Math.abs(reach) * 82);
      break;
    }

    case 'glute_bridge': {
      rig.hips.position.set(0, 0.14 + w * 0.24, -0.1);
      rig.hips.rotation.x = -Math.PI * 0.48 + w * 0.45;
      rig.spine.rotation.x = -w * 0.12;
      rig.leftHip.rotation.set(-1.35 + w * 0.95, 0, 0.12);
      rig.rightHip.rotation.set(-1.35 + w * 0.95, 0, -0.12);
      rig.leftKnee.rotation.x = 1.65 - w * 0.45;
      rig.rightKnee.rotation.x = 1.65 - w * 0.45;
      rig.leftShoulder.rotation.set(0.15, 0, 0.18);
      rig.rightShoulder.rotation.set(0.15, 0, -0.18);
      rig.contactShadow.scale.set(1.2, 2.0, 1);
      breathCue = p < 0.5 ? 'Exhale' : 'Inhale';
      jointAngleDeg = Math.round(95 + w * 83);
      break;
    }

    case 'superman': {
      rig.hips.position.set(0, 0.12, -0.05);
      rig.hips.rotation.x = Math.PI * 0.5;
      rig.spine.rotation.x = -w * 0.32;
      rig.chest.rotation.x = -w * 0.22;
      rig.leftShoulder.rotation.set(-2.95 - w * 0.22, 0, 0.22);
      rig.rightShoulder.rotation.set(-2.95 - w * 0.22, 0, -0.22);
      rig.leftHip.rotation.x = w * 0.34;
      rig.rightHip.rotation.x = w * 0.34;
      rig.contactShadow.scale.set(1.2, 2.2, 1);
      breathCue = p < 0.5 ? 'Inhale' : 'Exhale';
      jointAngleDeg = Math.round(180 - w * 28);
      break;
    }

    // ---------------------------------------------------
    // BACK / HINGE / PULL FAMILY
    // ---------------------------------------------------
    case 'row': {
      rig.hips.position.y = 0.92;
      rig.spine.rotation.x = 0.68;
      rig.chest.rotation.x = 0.12;
      rig.head.rotation.x = -0.55;
      rig.leftHip.rotation.x = -0.28;
      rig.rightHip.rotation.x = -0.28;
      rig.leftKnee.rotation.x = 0.42;
      rig.rightKnee.rotation.x = 0.42;
      rig.leftAnkle.rotation.x = -0.14;
      rig.rightAnkle.rotation.x = -0.14;

      rig.leftShoulder.rotation.set(-0.68 + w * 1.15, 0, 0.22);
      rig.rightShoulder.rotation.set(-0.68 + w * 1.15, 0, -0.22);
      rig.leftElbow.rotation.x = -0.12 - w * 1.48;
      rig.rightElbow.rotation.x = -0.12 - w * 1.48;
      breathCue = p < 0.5 ? 'Exhale' : 'Inhale';
      jointAngleDeg = Math.round(170 - w * 92);
      break;
    }

    case 'deadlift_rdl':
    case 'good_morning': {
      const hipHinge = w * 1.18;
      rig.hips.position.y = 0.98 - w * 0.08;
      rig.spine.rotation.x = hipHinge * 0.72;
      rig.chest.rotation.x = hipHinge * 0.28;
      rig.head.rotation.x = -hipHinge * 0.6;
      rig.leftHip.rotation.x = -w * 0.24;
      rig.rightHip.rotation.x = -w * 0.24;
      rig.leftKnee.rotation.x = w * 0.34;
      rig.rightKnee.rotation.x = w * 0.34;
      rig.leftAnkle.rotation.x = -w * 0.1;
      rig.rightAnkle.rotation.x = -w * 0.1;

      if (animKey === 'good_morning') {
        rig.leftShoulder.rotation.set(-0.4, 0, 1.0);
        rig.rightShoulder.rotation.set(-0.4, 0, -1.0);
        rig.leftElbow.rotation.x = -1.65;
        rig.rightElbow.rotation.x = -1.65;
      } else {
        rig.leftShoulder.rotation.set(-hipHinge * 0.85, 0, 0.08);
        rig.rightShoulder.rotation.set(-hipHinge * 0.85, 0, -0.08);
      }
      breathCue = p < 0.5 ? 'Inhale' : 'Exhale';
      jointAngleDeg = Math.round(178 - w * 86);
      break;
    }

    case 'pull_apart':
    case 'chest_opener': {
      const spread = w * 1.15;
      rig.leftShoulder.rotation.set(-1.45, -spread, 0.08);
      rig.rightShoulder.rotation.set(-1.45, spread, -0.08);
      rig.leftElbow.rotation.x = -0.1;
      rig.rightElbow.rotation.x = -0.1;
      rig.handBand.scale.x = 1 + w * 0.45;
      rig.handBand.position.z = 0.38 - w * 0.18;
      breathCue = p < 0.5 ? 'Exhale' : 'Inhale';
      jointAngleDeg = Math.round(92 + w * 86);
      break;
    }

    case 'lat_pulldown': {
      rig.leftShoulder.rotation.set(-2.9 + w * 1.45, 0, 0.45 + w * 0.25);
      rig.rightShoulder.rotation.set(-2.9 + w * 1.45, 0, -0.45 - w * 0.25);
      rig.leftElbow.rotation.x = -0.15 - w * 1.45;
      rig.rightElbow.rotation.x = -0.15 - w * 1.45;
      rig.spine.rotation.x = -w * 0.1;
      breathCue = p < 0.5 ? 'Exhale' : 'Inhale';
      jointAngleDeg = Math.round(176 - w * 90);
      break;
    }

    // ---------------------------------------------------
    // SHOULDERS / CHEST / ARMS
    // ---------------------------------------------------
    case 'shoulder_press': {
      rig.leftShoulder.rotation.set(-1.65 - w * 1.38, 0, 0.42 - w * 0.24);
      rig.rightShoulder.rotation.set(-1.65 - w * 1.38, 0, -0.42 + w * 0.24);
      rig.leftElbow.rotation.x = -1.45 + w * 1.35;
      rig.rightElbow.rotation.x = -1.45 + w * 1.35;
      breathCue = p < 0.5 ? 'Exhale' : 'Inhale';
      jointAngleDeg = Math.round(88 + w * 90);
      break;
    }

    case 'lateral_raise': {
      rig.leftShoulder.rotation.set(-0.1, 0, 0.16 + w * 1.36);
      rig.rightShoulder.rotation.set(-0.1, 0, -0.16 - w * 1.36);
      rig.leftElbow.rotation.x = -0.22;
      rig.rightElbow.rotation.x = -0.22;
      breathCue = p < 0.5 ? 'Exhale' : 'Inhale';
      jointAngleDeg = Math.round(18 + w * 74);
      break;
    }

    case 'bicep_curl':
    case 'hammer_curl': {
      const hammer = animKey === 'hammer_curl';
      rig.leftShoulder.rotation.set(-0.08, 0, 0.14);
      rig.rightShoulder.rotation.set(-0.08, 0, -0.14);
      rig.leftElbow.rotation.set(-0.12 - w * 2.15, hammer ? Math.PI * 0.35 : 0, 0);
      rig.rightElbow.rotation.set(-0.12 - w * 2.15, hammer ? -Math.PI * 0.35 : 0, 0);
      breathCue = p < 0.5 ? 'Exhale' : 'Inhale';
      jointAngleDeg = Math.round(170 - w * 128);
      break;
    }

    case 'tricep_dip': {
      rig.studioProps.bench.position.set(0, 0, -0.48);
      rig.hips.position.set(0, 0.56 - w * 0.22, 0.16);
      rig.leftHip.rotation.x = -1.25;
      rig.rightHip.rotation.x = -1.25;
      rig.leftKnee.rotation.x = 1.25;
      rig.rightKnee.rotation.x = 1.25;
      rig.leftShoulder.rotation.set(0.75, 0, 0.18);
      rig.rightShoulder.rotation.set(0.75, 0, -0.18);
      rig.leftElbow.rotation.x = -0.25 - w * 1.32;
      rig.rightElbow.rotation.x = -0.25 - w * 1.32;
      breathCue = p < 0.5 ? 'Inhale' : 'Exhale';
      jointAngleDeg = Math.round(168 - w * 80);
      break;
    }

    case 'bench_press':
    case 'chest_fly': {
      rig.studioProps.bench.position.set(0, 0, -0.05);
      rig.hips.position.set(0, 0.56, -0.25);
      rig.hips.rotation.x = -Math.PI * 0.48;
      rig.leftHip.rotation.set(0.65, 0, 0.15);
      rig.rightHip.rotation.set(0.65, 0, -0.15);
      rig.leftKnee.rotation.x = 1.15;
      rig.rightKnee.rotation.x = 1.15;

      if (animKey === 'bench_press') {
        rig.leftShoulder.rotation.set(-1.55, 0, 0.48 - w * 0.25);
        rig.rightShoulder.rotation.set(-1.55, 0, -0.48 + w * 0.25);
        rig.leftElbow.rotation.x = -1.45 + w * 1.35;
        rig.rightElbow.rotation.x = -1.45 + w * 1.35;
      } else {
        rig.leftShoulder.rotation.set(-1.55, -0.2 + w * 1.05, 1.35 - w * 1.2);
        rig.rightShoulder.rotation.set(-1.55, 0.2 - w * 1.05, -1.35 + w * 1.2);
        rig.leftElbow.rotation.x = -0.35;
        rig.rightElbow.rotation.x = -0.35;
      }
      breathCue = p < 0.5 ? 'Exhale' : 'Inhale';
      jointAngleDeg = Math.round(92 + w * 84);
      break;
    }

    // ---------------------------------------------------
    // CONDITIONING / CARDIO / WEIGHT LOSS
    // ---------------------------------------------------
    case 'kettlebell_swing': {
      rig.hips.position.y = 0.96 - (1 - w) * 0.12;
      rig.spine.rotation.x = (1 - w) * 0.72;
      rig.head.rotation.x = -(1 - w) * 0.42;
      rig.leftHip.rotation.x = -(1 - w) * 0.25;
      rig.rightHip.rotation.x = -(1 - w) * 0.25;
      rig.leftKnee.rotation.x = (1 - w) * 0.42;
      rig.rightKnee.rotation.x = (1 - w) * 0.42;
      rig.leftShoulder.rotation.set(-0.2 - w * 1.35, -0.18, 0.08);
      rig.rightShoulder.rotation.set(-0.2 - w * 1.35, 0.18, -0.08);
      rig.leftElbow.rotation.x = -0.15;
      rig.rightElbow.rotation.x = -0.15;
      breathCue = p < 0.5 ? 'Inhale' : 'Exhale';
      jointAngleDeg = Math.round(92 + w * 84);
      break;
    }

    case 'jumping_jack': {
      const hop = Math.abs(sin2) * 0.08;
      rig.hips.position.y = 0.98 + hop;
      rig.leftShoulder.rotation.set(0, 0, 0.18 + w * 2.55);
      rig.rightShoulder.rotation.set(0, 0, -0.18 - w * 2.55);
      rig.leftElbow.rotation.x = -0.18;
      rig.rightElbow.rotation.x = -0.18;
      rig.leftHip.rotation.z = 0.04 + w * 0.34;
      rig.rightHip.rotation.z = -0.04 - w * 0.34;
      breathCue = p < 0.5 ? 'Inhale' : 'Exhale';
      jointAngleDeg = Math.round(42 + w * 128);
      break;
    }

    case 'high_knees': {
      const s = sin2;
      rig.hips.position.y = 0.98 + Math.abs(s) * 0.05;
      rig.leftHip.rotation.x = s > 0 ? -s * 1.48 : 0.18;
      rig.leftKnee.rotation.x = s > 0 ? s * 1.65 : 0.08;
      rig.rightHip.rotation.x = s < 0 ? s * 1.48 : 0.18;
      rig.rightKnee.rotation.x = s < 0 ? -s * 1.65 : 0.08;
      rig.leftShoulder.rotation.x = -s * 0.72;
      rig.rightShoulder.rotation.x = s * 0.72;
      rig.leftElbow.rotation.x = -1.35;
      rig.rightElbow.rotation.x = -1.35;
      breathCue = 'Exhale';
      jointAngleDeg = Math.round(170 - Math.abs(s) * 82);
      break;
    }

    case 'burpee': {
      if (p < 0.25) {
        const t = p / 0.25;
        rig.hips.position.y = 0.98 - t * 0.48;
        rig.spine.rotation.x = t * 0.85;
        rig.leftHip.rotation.x = -t * 1.25;
        rig.rightHip.rotation.x = -t * 1.25;
        rig.leftKnee.rotation.x = t * 1.65;
        rig.rightKnee.rotation.x = t * 1.65;
        rig.leftShoulder.rotation.x = -t * 1.1;
        rig.rightShoulder.rotation.x = -t * 1.1;
      } else if (p < 0.6) {
        const sub = (p - 0.25) / 0.35;
        const dip = repWave(sub) * 0.16;
        rig.hips.position.set(0, 0.42 - dip, -0.2);
        rig.hips.rotation.x = Math.PI * 0.48;
        rig.head.rotation.x = -0.88;
        rig.leftShoulder.rotation.set(-1.35, 0, 0.25);
        rig.rightShoulder.rotation.set(-1.35, 0, -0.25);
        rig.leftElbow.rotation.x = -0.2 - repWave(sub) * 1.1;
        rig.rightElbow.rotation.x = -0.2 - repWave(sub) * 1.1;
      } else if (p < 0.8) {
        const t = (p - 0.6) / 0.2;
        rig.hips.position.y = 0.46 + t * 0.52;
        rig.spine.rotation.x = (1 - t) * 0.6;
        rig.leftKnee.rotation.x = (1 - t) * 1.3;
        rig.rightKnee.rotation.x = (1 - t) * 1.3;
      } else {
        const t = (p - 0.8) / 0.2;
        const jump = Math.sin(t * Math.PI) * 0.28;
        rig.hips.position.y = 0.98 + jump;
        rig.leftShoulder.rotation.set(-2.9, 0, 0.2);
        rig.rightShoulder.rotation.set(-2.9, 0, -0.2);
      }
      breathCue = 'Exhale';
      jointAngleDeg = Math.round(90 + w * 88);
      break;
    }

    case 'jump_rope': {
      const hop = Math.abs(Math.sin(p * Math.PI * 4)) * 0.085;
      rig.hips.position.y = 0.98 + hop;
      rig.leftKnee.rotation.x = hop * 1.8;
      rig.rightKnee.rotation.x = hop * 1.8;
      rig.leftShoulder.rotation.set(-0.2, 0, 0.24);
      rig.rightShoulder.rotation.set(-0.2, 0, -0.24);
      rig.leftElbow.rotation.x = -1.2;
      rig.rightElbow.rotation.x = -1.2;
      rig.leftWrist.rotation.x = p * Math.PI * 4;
      rig.rightWrist.rotation.x = p * Math.PI * 4;
      rig.studioProps.jumpRopeArc.rotation.x = p * Math.PI * 4;
      breathCue = 'Steady Breath';
      jointAngleDeg = 165;
      break;
    }

    case 'shadow_box': {
      const j = sin2;
      rig.spine.rotation.y = j * 0.42;
      rig.hips.position.y = 0.95 + Math.abs(sin4) * 0.025;
      rig.leftHip.rotation.x = -0.18;
      rig.rightHip.rotation.x = 0.14;
      rig.leftKnee.rotation.x = 0.26;
      rig.rightKnee.rotation.x = 0.22;
      rig.leftShoulder.rotation.set(-1.35 + (j > 0 ? -0.35 : 0.2), -0.18, 0.22);
      rig.leftElbow.rotation.x = j > 0 ? -0.15 : -1.95;
      rig.rightShoulder.rotation.set(-1.35 + (j < 0 ? -0.35 : 0.2), 0.18, -0.22);
      rig.rightElbow.rotation.x = j < 0 ? -0.15 : -1.95;
      breathCue = 'Exhale';
      jointAngleDeg = Math.round(90 + Math.abs(j) * 85);
      break;
    }

    case 'walk':
    case 'run_treadmill': {
      const run = animKey === 'run_treadmill';
      const amp = run ? 0.85 : 0.42;
      const bounce = Math.abs(sin2) * (run ? 0.07 : 0.025);
      rig.hips.position.set(0, 1.13 + bounce, -0.05);
      rig.spine.rotation.x = run ? 0.18 : 0.05;
      rig.leftHip.rotation.x = sin2 * amp;
      rig.rightHip.rotation.x = -sin2 * amp;
      rig.leftKnee.rotation.x = Math.max(0, -sin2) * (run ? 1.1 : 0.52);
      rig.rightKnee.rotation.x = Math.max(0, sin2) * (run ? 1.1 : 0.52);
      rig.leftShoulder.rotation.x = -sin2 * amp * 0.85;
      rig.rightShoulder.rotation.x = sin2 * amp * 0.85;
      rig.leftElbow.rotation.x = run ? -1.4 : -0.45;
      rig.rightElbow.rotation.x = run ? -1.4 : -0.45;
      breathCue = run ? 'Steady Breath' : 'Inhale';
      jointAngleDeg = Math.round(165 - Math.abs(sin2) * (run ? 68 : 30));
      break;
    }

    // ---------------------------------------------------
    // STRETCHING / MOBILITY / RECOVERY / BREATHING
    // ---------------------------------------------------
    case 'neck_shoulder_stretch': {
      rig.neck.rotation.z = sin2 * 0.34;
      rig.head.rotation.z = sin2 * 0.18;
      rig.leftShoulder.rotation.set(-0.1, 0, 0.28 + Math.max(0, sin2) * 0.35);
      rig.rightShoulder.rotation.set(-0.1, 0, -0.28 + Math.min(0, sin2) * 0.35);
      breathCue = p < 0.5 ? 'Inhale' : 'Exhale';
      jointAngleDeg = Math.round(170 - Math.abs(sin2) * 32);
      tensionPct = 58;
      break;
    }

    case 'cat_cow': {
      rig.hips.position.set(0, 0.52, -0.2);
      rig.hips.rotation.x = Math.PI * 0.48;
      rig.spine.rotation.x = sin2 * 0.38;
      rig.chest.rotation.x = sin2 * 0.22;
      rig.head.rotation.x = -1.05 - sin2 * 0.35;
      rig.leftShoulder.rotation.x = -1.55;
      rig.rightShoulder.rotation.x = -1.55;
      rig.leftHip.rotation.x = -1.55;
      rig.rightHip.rotation.x = -1.55;
      rig.leftKnee.rotation.x = 1.55;
      rig.rightKnee.rotation.x = 1.55;
      rig.contactShadow.scale.set(1.2, 2.0, 1);
      breathCue = sin2 > 0 ? 'Inhale' : 'Exhale';
      jointAngleDeg = Math.round(155 + sin2 * 25);
      tensionPct = 62;
      break;
    }

    case 'hip_flexor_stretch': {
      rig.hips.position.y = 0.62;
      rig.leftHip.rotation.x = -1.45;
      rig.leftKnee.rotation.x = 1.48;
      rig.rightHip.rotation.x = 0.55 + w * 0.25;
      rig.rightKnee.rotation.x = 1.38;
      rig.spine.rotation.x = -w * 0.14;
      rig.rightShoulder.rotation.set(-2.95, 0, -0.15);
      rig.leftShoulder.rotation.set(-0.3, 0, 0.25);
      breathCue = 'Inhale';
      jointAngleDeg = Math.round(122 + w * 22);
      tensionPct = 68;
      break;
    }

    case 'cobra_child_pose': {
      const toChild = w;
      rig.hips.position.set(0, 0.18 + toChild * 0.18, -0.15 - toChild * 0.28);
      rig.hips.rotation.x = Math.PI * 0.5 - toChild * 0.35;
      rig.spine.rotation.x = -0.58 + toChild * 1.15;
      rig.chest.rotation.x = -0.2 + toChild * 0.35;
      rig.leftShoulder.rotation.set(-1.35 - toChild * 1.45, 0, 0.22);
      rig.rightShoulder.rotation.set(-1.35 - toChild * 1.45, 0, -0.22);
      rig.leftHip.rotation.x = -toChild * 1.9;
      rig.rightHip.rotation.x = -toChild * 1.9;
      rig.leftKnee.rotation.x = toChild * 2.1;
      rig.rightKnee.rotation.x = toChild * 2.1;
      rig.contactShadow.scale.set(1.2, 2.1, 1);
      breathCue = toChild > 0.5 ? 'Exhale' : 'Inhale';
      jointAngleDeg = Math.round(145 - toChild * 85);
      tensionPct = 60;
      break;
    }

    case 'hamstring_stretch': {
      rig.hips.position.y = 0.96 - w * 0.04;
      rig.spine.rotation.x = 0.25 + w * 1.05;
      rig.leftHip.rotation.x = -w * 0.1;
      rig.rightHip.rotation.x = -w * 0.1;
      rig.leftShoulder.rotation.set(-0.8 - w * 0.65, 0, 0.12);
      rig.rightShoulder.rotation.set(-0.8 - w * 0.65, 0, -0.12);
      breathCue = 'Exhale';
      jointAngleDeg = Math.round(168 - w * 78);
      tensionPct = 66;
      break;
    }

    case 'quad_stretch': {
      rig.rightHip.rotation.x = 0.22;
      rig.rightKnee.rotation.x = 2.05;
      rig.rightShoulder.rotation.set(0.35, 0, -0.18);
      rig.rightElbow.rotation.x = -0.35;
      rig.leftShoulder.rotation.set(-0.15, 0, 0.35 + w * 0.2);
      breathCue = 'Steady Breath';
      jointAngleDeg = 148;
      tensionPct = 62;
      break;
    }

    case 'box_breathing': {
      const expand = w;
      rig.hips.position.y = 0.98 + expand * 0.015;
      rig.chest.scale.set(1 + expand * 0.05, 1 + expand * 0.03, 1 + expand * 0.06);
      rig.leftShoulder.rotation.set(-0.35 - expand * 0.25, 0.25, 0.25 + expand * 0.18);
      rig.rightShoulder.rotation.set(-0.35 - expand * 0.25, -0.25, -0.25 - expand * 0.18);
      rig.leftElbow.rotation.x = -1.2;
      rig.rightElbow.rotation.x = -1.2;
      breathCue = p < 0.25 ? 'Inhale' : p < 0.5 ? 'Hold & Brace' : p < 0.75 ? 'Exhale' : 'Hold & Brace';
      jointAngleDeg = 175;
      tensionPct = 35;
      break;
    }

    // ---------------------------------------------------
    // NUTRITION & HYDRATION COACH DEMOS
    // ---------------------------------------------------
    case 'hydration_sip': {
      rig.rightShoulder.rotation.set(-0.85 - w * 0.45, -0.22, -0.18);
      rig.rightElbow.rotation.set(-0.9 - w * 0.95, 0, 0);
      rig.head.rotation.x = -w * 0.22;
      rig.leftShoulder.rotation.set(-0.2, 0, 0.22);
      rig.leftElbow.rotation.x = -0.4;
      breathCue = 'Inhale';
      jointAngleDeg = Math.round(145 - w * 60);
      tensionPct = 30;
      break;
    }

    case 'nutrition_coach': {
      const gesture = sin2;
      rig.spine.rotation.y = gesture * 0.14;
      rig.leftShoulder.rotation.set(-0.55 - Math.max(0, gesture) * 0.25, 0.2, 0.28);
      rig.leftElbow.rotation.x = -1.05;
      rig.rightShoulder.rotation.set(-0.68, -0.25, -0.22);
      rig.rightElbow.rotation.x = -1.15;
      rig.head.rotation.y = gesture * 0.12;
      breathCue = 'Steady Breath';
      jointAngleDeg = 168;
      tensionPct = 28;
      break;
    }

    case 'idle_coach':
    default: {
      // Confident arms-crossed stance echoing Coach Simeon's reference photo!
      rig.rightShoulder.rotation.set(-0.82, 0.36, -0.18);
      rig.rightElbow.rotation.set(-1.32, 0.28, 0);
      rig.leftShoulder.rotation.set(-0.78, -0.34, 0.18);
      rig.leftElbow.rotation.set(-1.26, -0.26, 0);
      rig.head.rotation.y = Math.sin(elapsedSec * 0.65) * 0.08;
      rig.hips.position.y = 0.98 + breath * 0.008;
      void legDropForBend;
      breathCue = 'Steady Breath';
      jointAngleDeg = 178;
      tensionPct = 40;
      break;
    }
  }

  const phaseIndex = Math.min(3, Math.floor(p * 4)) as 0 | 1 | 2 | 3;
  rig.setHighlightedMuscles(muscles, 0.35 + 0.65 * w);

  return { phaseIndex, breathCue, jointAngleDeg, tensionPct };
}
