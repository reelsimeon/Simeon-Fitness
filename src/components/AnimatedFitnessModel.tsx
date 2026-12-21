import { useMemo, useState } from 'react';
import { CoachSimeonGifCard } from './CoachSimeonGifCard';
import { resolveCoachSimeonGif } from '../data/coachSimeonGifs';
import {
  loadCompletedGuideExercises,
  toggleCompletedGuideExercise
} from '../utils/storage';

export type ExerciseAnimationType =
  | 'squat'
  | 'pushup'
  | 'row'
  | 'shoulder_press'
  | 'rdl'
  | 'bicep_curl'
  | 'plank'
  | 'kettlebell_swing'
  | 'skipping'
  | 'bench_press'
  | 'lunges'
  | 'band_pullapart';

interface AnimatedFitnessModelProps {
  exerciseId?: string;
  exerciseType?: ExerciseAnimationType | string;
  exerciseName?: string;
  focusMuscles?: string;
  instructions?: string;
  tip?: string;
  compact?: boolean;
  autoPlay?: boolean;
}

// Keep exported helper for backward compatibility with EquipmentGuideView
export function detectAnimationType(name: string): ExerciseAnimationType {
  const lower = name.toLowerCase();
  if (lower.includes('squat') || lower.includes('goblet') || lower.includes('leg press')) return 'squat';
  if (lower.includes('bench') || lower.includes('chest press') || lower.includes('incline')) return 'bench_press';
  if (lower.includes('push-up') || lower.includes('push up') || lower.includes('floor press')) return 'pushup';
  if (lower.includes('row') || lower.includes('pull-up') || lower.includes('lat') || lower.includes('pulldown')) return 'row';
  if (lower.includes('shoulder') || lower.includes('overhead press') || lower.includes('military')) return 'shoulder_press';
  if (lower.includes('deadlift') || lower.includes('rdl') || lower.includes('good morning')) return 'rdl';
  if (lower.includes('curl') || lower.includes('bicep') || lower.includes('hammer')) return 'bicep_curl';
  if (lower.includes('plank') || lower.includes('core') || lower.includes('hold')) return 'plank';
  if (lower.includes('swing') || lower.includes('kettlebell')) return 'kettlebell_swing';
  if (lower.includes('skip') || lower.includes('rope') || lower.includes('jump') || lower.includes('cardio')) return 'skipping';
  if (lower.includes('lunge') || lower.includes('step') || lower.includes('split squat')) return 'lunges';
  if (lower.includes('band') || lower.includes('pull-apart') || lower.includes('rear delt') || lower.includes('fly')) return 'band_pullapart';
  return 'squat';
}

export function AnimatedFitnessModel({
  exerciseId,
  exerciseType,
  exerciseName = 'Bodyweight Tempo Squat',
  focusMuscles = '',
  instructions,
  tip,
  compact = false
}: AnimatedFitnessModelProps) {
  const [completedIds, setCompletedIds] = useState<string[]>(() =>
    loadCompletedGuideExercises()
  );

  const id = exerciseId || exerciseName.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  const gifUrl = useMemo(
    () => resolveCoachSimeonGif(exerciseName, exerciseType),
    [exerciseName, exerciseType]
  );

  const handleToggleComplete = (exId: string) => {
    setCompletedIds(toggleCompletedGuideExercise(exId));
  };

  return (
    <CoachSimeonGifCard
      exerciseId={id}
      exerciseName={exerciseName}
      gifUrl={gifUrl}
      focusLabel={focusMuscles || undefined}
      summary={instructions}
      postureCues={tip}
      breathingCues="Inhale calmly on the lowering phase; exhale smoothly on the effort phase."
      safetyPrecautions="Keep movements controlled and aligned."
      isCompleted={completedIds.includes(id)}
      onToggleComplete={handleToggleComplete}
      compact={compact}
    />
  );
}
