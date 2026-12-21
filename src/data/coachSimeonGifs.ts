import { DailyGuideSectionId } from './dailyFitnessGuideData';

export const COACH_SIMEON_SECTION_GIFS: Record<
  DailyGuideSectionId,
  { gifUrl: string; exerciseName: string; shortLabel: string; focusLabel: string }
> = {
  morning_stretching: {
    gifUrl: '/assets/gifs/morning_stretch.gif',
    exerciseName: 'Neck & Shoulder Mobility Rolls',
    shortLabel: 'Neck & Shoulders',
    focusLabel: 'Neck · Upper Traps · Shoulders'
  },
  morning_cardio: {
    gifUrl: '/assets/gifs/jumping_jacks.gif',
    exerciseName: 'Energizer Jumping Jacks',
    shortLabel: 'Jumping Jacks',
    focusLabel: 'Calves · Shoulders · Cardio'
  },
  muscle_building: {
    gifUrl: '/assets/gifs/goblet_squat.gif',
    exerciseName: 'Weighted Goblet Squat',
    shortLabel: 'Goblet Squat',
    focusLabel: 'Quads · Glutes · Core'
  },
  abdominal: {
    gifUrl: '/assets/gifs/abs_plank_taps.gif',
    exerciseName: 'Plank Shoulder Taps',
    shortLabel: 'Plank Taps',
    focusLabel: 'Abs · Obliques · Core Stability'
  },
  chest: {
    gifUrl: '/assets/aistudio/5E4FC7D6-C4DA-4EE9-9EA3-1DABDDC35C6F_b81e13c4.gif',
    exerciseName: 'Standard Controlled Push-Up',
    shortLabel: 'Push-Ups',
    focusLabel: 'Chest · Triceps · Front Delts'
  },
  shoulders: {
    gifUrl: '/assets/gifs/shoulder_press.gif',
    exerciseName: 'Strict Overhead Shoulder Press',
    shortLabel: 'Overhead Press',
    focusLabel: 'Shoulders · Triceps · Core'
  },
  back: {
    gifUrl: '/assets/gifs/bent_over_row.gif',
    exerciseName: 'Bent-Over Dumbbell Row',
    shortLabel: 'Dumbbell Row',
    focusLabel: 'Lats · Mid-Back · Biceps'
  },
  arms: {
    gifUrl: '/assets/gifs/bicep_curl.gif',
    exerciseName: 'Strict Standing Bicep Curl',
    shortLabel: 'Bicep Curls',
    focusLabel: 'Biceps · Forearms'
  },
  legs: {
    gifUrl: '/assets/aistudio/F6B2B366-87D3-415E-A75F-0F4EC9213FC7_43cd6dd6.gif',
    exerciseName: 'Bodyweight Tempo Squat',
    shortLabel: 'Tempo Squat',
    focusLabel: 'Quads · Glutes · Hamstrings'
  },
  weight_loss: {
    gifUrl: '/assets/gifs/mountain_climber.gif',
    exerciseName: 'Piston Mountain Climbers',
    shortLabel: 'Mountain Climbers',
    focusLabel: 'Core · Hip Flexors · Fat Burn'
  },
  full_body: {
    gifUrl: '/assets/gifs/shadow_box.gif',
    exerciseName: 'Shadow Boxing Combo',
    shortLabel: 'Shadow Boxing',
    focusLabel: 'Shoulders · Core · Conditioning'
  },
  afternoon_routines: {
    gifUrl: '/assets/gifs/reverse_lunge.gif',
    exerciseName: 'Alternating Reverse Lunges',
    shortLabel: 'Reverse Lunges',
    focusLabel: 'Quads · Glutes · Balance'
  },
  evening_stretching: {
    gifUrl: '/assets/gifs/evening_stretch.gif',
    exerciseName: 'Overhead Side Stretch',
    shortLabel: 'Side Stretch',
    focusLabel: 'Lats · Obliques · Spine'
  },
  recovery_relaxation: {
    gifUrl: '/assets/gifs/box_breathing.gif',
    exerciseName: 'Guided Box Breathing Reset',
    shortLabel: 'Box Breathing',
    focusLabel: 'Chest · Diaphragm · Recovery'
  },
  nutrition_hydration: {
    gifUrl: '/assets/gifs/hydration_tip.gif',
    exerciseName: 'Daily Hydration Habit',
    shortLabel: 'Hydration Habit',
    focusLabel: 'Hydration · Electrolytes · Energy'
  }
};

/**
 * Picks a matching photorealistic Coach Simeon GIF for exercises outside the 15-section selector.
 */
export function resolveCoachSimeonGif(name: string, explicitType?: string): string {
  const n = `${name} ${explicitType || ''}`.toLowerCase();
  if (n.includes('push-up') || n.includes('push up') || n.includes('pushup') || n.includes('bench') || n.includes('chest') || n.includes('fly')) {
    return COACH_SIMEON_SECTION_GIFS.chest.gifUrl;
  }
  if (n.includes('goblet')) return COACH_SIMEON_SECTION_GIFS.muscle_building.gifUrl;
  if (n.includes('lunge') || n.includes('step-up') || n.includes('step up') || n.includes('split squat')) {
    return COACH_SIMEON_SECTION_GIFS.afternoon_routines.gifUrl;
  }
  if (n.includes('squat') || n.includes('leg press') || n.includes('wall sit') || n.includes('rdl') || n.includes('deadlift')) {
    return COACH_SIMEON_SECTION_GIFS.legs.gifUrl;
  }
  if (n.includes('mountain') || n.includes('climber') || n.includes('burpee')) {
    return COACH_SIMEON_SECTION_GIFS.weight_loss.gifUrl;
  }
  if (n.includes('plank') || n.includes('crunch') || n.includes('core') || n.includes('abs') || n.includes('dead bug') || n.includes('bird-dog')) {
    return COACH_SIMEON_SECTION_GIFS.abdominal.gifUrl;
  }
  if (n.includes('shoulder') || n.includes('overhead') || n.includes('military') || n.includes('lateral raise') || n.includes('pike')) {
    return COACH_SIMEON_SECTION_GIFS.shoulders.gifUrl;
  }
  if (n.includes('row') || n.includes('pull') || n.includes('lat') || n.includes('back') || n.includes('band')) {
    return COACH_SIMEON_SECTION_GIFS.back.gifUrl;
  }
  if (n.includes('curl') || n.includes('bicep') || n.includes('hammer') || n.includes('tricep') || n.includes('dip')) {
    return COACH_SIMEON_SECTION_GIFS.arms.gifUrl;
  }
  if (n.includes('box') || n.includes('jab') || n.includes('cross') || n.includes('swing') || n.includes('kettlebell')) {
    return COACH_SIMEON_SECTION_GIFS.full_body.gifUrl;
  }
  if (n.includes('jump') || n.includes('skip') || n.includes('rope') || n.includes('cardio') || n.includes('high knee') || n.includes('run') || n.includes('walk')) {
    return COACH_SIMEON_SECTION_GIFS.morning_cardio.gifUrl;
  }
  if (n.includes('breath') || n.includes('relax') || n.includes('recovery')) {
    return COACH_SIMEON_SECTION_GIFS.recovery_relaxation.gifUrl;
  }
  if (n.includes('hydrat') || n.includes('water') || n.includes('nutri') || n.includes('meal')) {
    return COACH_SIMEON_SECTION_GIFS.nutrition_hydration.gifUrl;
  }
  if (n.includes('evening') || n.includes('side stretch') || n.includes('cobra') || n.includes('hip')) {
    return COACH_SIMEON_SECTION_GIFS.evening_stretching.gifUrl;
  }
  return COACH_SIMEON_SECTION_GIFS.morning_stretching.gifUrl;
}
