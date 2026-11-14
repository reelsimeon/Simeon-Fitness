import { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw, SkipForward, CheckCircle2, Flame, Volume2, VolumeX, Dumbbell, Award, ArrowLeft } from 'lucide-react';
import { WorkoutRoutine, Exercise } from '../types';
import { WORKOUT_ROUTINES } from '../data/workoutData';
import { playCountdownBeep, playCelebrationChime } from '../utils/audioUtils';
import { AnimatedFitnessModel } from './AnimatedFitnessModel';

interface WorkoutRunnerProps {
  onWorkoutComplete: (workoutName: string, durationMinutes: number) => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
}

export function WorkoutRunner({ onWorkoutComplete, soundEnabled, onToggleSound }: WorkoutRunnerProps) {
  const [selectedRoutine, setSelectedRoutine] = useState<WorkoutRoutine | null>(null);
  const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0);
  const [isResting, setIsResting] = useState(false);
  const [timeLeft, setTimeLeft] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  const [previewExercise, setPreviewExercise] = useState<Exercise | null>(null);

  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Start workout routine
  const handleStartRoutine = (routine: WorkoutRoutine) => {
    setSelectedRoutine(routine);
    setCurrentExerciseIndex(0);
    setIsResting(false);
    setTimeLeft(routine.exercises[0].durationSeconds);
    setIsRunning(true);
    setIsCompleted(false);
  };

  const currentExercise: Exercise | undefined = selectedRoutine?.exercises[currentExerciseIndex];

  // Timer Tick
  useEffect(() => {
    if (!isRunning || !selectedRoutine || isCompleted) return;

    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        // Play beep on countdown 3, 2, 1
        if (soundEnabled && prev <= 4 && prev > 1) {
          playCountdownBeep(false);
        } else if (soundEnabled && prev === 1) {
          playCountdownBeep(true);
        }

        if (prev <= 1) {
          // Transition to next phase
          if (!isResting && currentExercise && currentExercise.restSeconds > 0) {
            // Enter Rest phase
            setIsResting(true);
            return currentExercise.restSeconds;
          } else {
            // Move to next exercise
            const nextIndex = currentExerciseIndex + 1;
            if (nextIndex < selectedRoutine.exercises.length) {
              setCurrentExerciseIndex(nextIndex);
              setIsResting(false);
              return selectedRoutine.exercises[nextIndex].durationSeconds;
            } else {
              // Completed workout!
              setIsRunning(false);
              setIsCompleted(true);
              if (soundEnabled) {
                playCelebrationChime();
              }
              onWorkoutComplete(selectedRoutine.title, selectedRoutine.durationMinutes);
              return 0;
            }
          }
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isRunning, isResting, currentExerciseIndex, selectedRoutine, isCompleted, soundEnabled, onWorkoutComplete, currentExercise]);

  const handleNextExercise = () => {
    if (!selectedRoutine) return;
    const nextIndex = currentExerciseIndex + 1;
    if (nextIndex < selectedRoutine.exercises.length) {
      setCurrentExerciseIndex(nextIndex);
      setIsResting(false);
      setTimeLeft(selectedRoutine.exercises[nextIndex].durationSeconds);
    } else {
      setIsRunning(false);
      setIsCompleted(true);
      if (soundEnabled) playCelebrationChime();
      onWorkoutComplete(selectedRoutine.title, selectedRoutine.durationMinutes);
    }
  };

  const handleQuitWorkout = () => {
    setIsRunning(false);
    setSelectedRoutine(null);
    setIsCompleted(false);
  };

  // If in active or completed workout view
  if (selectedRoutine) {
    if (isCompleted) {
      return (
        <div className="max-w-2xl mx-auto px-4 py-12 text-center">
          <div className="p-8 sm:p-10 rounded-[36px] bg-white border border-emerald-100 shadow-xl">
            <div className="w-20 h-20 mx-auto mb-6 rounded-3xl bg-emerald-100 flex items-center justify-center text-emerald-600 animate-bounce shadow-sm">
              <Award className="w-10 h-10" />
            </div>

            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-wider bg-emerald-100 text-emerald-800 mb-3">
              🇳🇬 Naija Power Complete!
            </span>

            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mb-2 tracking-tight">
              Well Done! You Crushed It!
            </h2>
            <p className="text-sm text-slate-500 mb-6 font-normal">
              You completed the <strong className="text-slate-900">{selectedRoutine.title}</strong> routine.
              Your metabolism is revved, muscles engaged, and health points logged!
            </p>

            <div className="grid grid-cols-2 gap-4 max-w-sm mx-auto mb-8">
              <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-100 text-center">
                <span className="text-xs text-slate-500 font-bold block uppercase">Duration</span>
                <span className="text-xl font-black text-slate-900">{selectedRoutine.durationMinutes} Mins</span>
              </div>
              <div className="p-4 rounded-2xl bg-orange-50 border border-orange-200 text-center">
                <span className="text-xs text-orange-700 font-bold block uppercase">Burned</span>
                <span className="text-xl font-black text-orange-900">~{selectedRoutine.caloriesEstimate} kcal</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                onClick={() => setSelectedRoutine(null)}
                className="w-full sm:w-auto px-8 py-3.5 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white font-black text-sm transition-all shadow-md active:scale-98"
              >
                Back to Workout Routines
              </button>
            </div>
          </div>
        </div>
      );
    }

    const totalExercises = selectedRoutine.exercises.length;
    const progressPercent = ((currentExerciseIndex) / totalExercises) * 100;

    return (
      <div className="max-w-3xl mx-auto px-4 py-6">
        {/* Top Control Bar */}
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={handleQuitWorkout}
            className="flex items-center text-xs sm:text-sm font-bold text-slate-600 hover:text-slate-900 px-3.5 py-2 rounded-xl hover:bg-emerald-50 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-1" />
            Exit Workout
          </button>

          <div className="text-center">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
              {selectedRoutine.title}
            </span>
            <span className="text-xs font-black text-emerald-600">
              Exercise {currentExerciseIndex + 1} of {totalExercises}
            </span>
          </div>

          <button
            onClick={onToggleSound}
            className="p-2.5 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-emerald-50 transition-colors"
            title={soundEnabled ? 'Mute chimes' : 'Enable chimes'}
          >
            {soundEnabled ? <Volume2 className="w-5 h-5 text-emerald-600" /> : <VolumeX className="w-5 h-5 text-slate-400" />}
          </button>
        </div>

        {/* Routine Overall Progress Bar */}
        <div className="w-full bg-emerald-100 h-2.5 rounded-full overflow-hidden mb-6">
          <div
            className="bg-emerald-500 h-full transition-all duration-300 rounded-full"
            style={{ width: `${Math.max(5, progressPercent)}%` }}
          />
        </div>

        {/* Workout Player Stage Card */}
        <div className={`p-5 sm:p-8 rounded-[34px] transition-all duration-300 text-center ${
          isResting 
            ? 'liquid-glass ring-2 ring-orange-400/40' 
            : 'liquid-glass'
        }`}>
          {/* Phase Badge */}
          <div className="inline-flex items-center px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-wider mb-3">
            {isResting ? (
              <span className="bg-orange-100 text-orange-900 px-4 py-1.5 rounded-full flex items-center border border-orange-200">
                <RotateCcw className="w-3.5 h-3.5 mr-1.5 animate-spin" />
                Rest & Catch Your Breath
              </span>
            ) : (
              <span className="bg-emerald-100 text-emerald-900 px-4 py-1.5 rounded-full flex items-center border border-emerald-200">
                <Flame className="w-3.5 h-3.5 mr-1.5 text-emerald-600 fill-emerald-600" />
                Work Phase • Keep Moving!
              </span>
            )}
          </div>

          {/* Big Countdown Timer */}
          <div className="my-4">
            <div className={`text-6xl sm:text-8xl font-black tracking-tight tabular-nums transition-all ${
              isResting ? 'text-orange-600' : 'text-slate-900'
            }`}>
              {timeLeft}
              <span className="text-xl sm:text-3xl font-bold ml-1 text-slate-400">s</span>
            </div>
            <span className="text-xs font-bold text-slate-500 uppercase tracking-widest block mt-1">
              {isResting ? 'Recovery Time' : 'Time Remaining'}
            </span>
          </div>

          {/* Current Exercise Details & Unique Humanlike SF Model Video */}
          {currentExercise && (
            <div className="max-w-md mx-auto mb-8 text-left space-y-3">
              <AnimatedFitnessModel
                exerciseId={currentExercise.id}
                exerciseName={currentExercise.name}
                focusMuscles={currentExercise.focusArea}
                instructions={currentExercise.instructions}
                tip={currentExercise.tip}
                compact
              />

              <div className="p-4 rounded-2xl bg-white/80 border border-white">
                <div className="flex items-center justify-between mb-2 gap-2">
                  <h3 className="text-lg font-black text-slate-900">
                    {currentExercise.name}
                  </h3>
                  <span className="text-[11px] px-2.5 py-1 rounded-lg bg-emerald-100 text-emerald-900 font-bold whitespace-nowrap">
                    {currentExercise.focusArea}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 mb-3 leading-relaxed font-normal">
                  {currentExercise.instructions}
                </p>
                <div className="text-xs text-emerald-950 bg-white p-3 rounded-xl font-medium border border-emerald-100 shadow-xs">
                  <strong className="font-bold text-emerald-700">Form Tip: </strong> {currentExercise.tip}
                </div>
              </div>
            </div>
          )}

          {/* Player Controls */}
          <div className="flex items-center justify-center gap-4">
            <button
              id="pause-resume-btn"
              onClick={() => setIsRunning(!isRunning)}
              className={`flex items-center px-7 py-4 rounded-2xl font-black text-sm shadow-md transition-all active:scale-95 ${
                isRunning
                  ? 'bg-slate-900 hover:bg-black text-white'
                  : 'bg-emerald-500 hover:bg-emerald-600 text-white'
              }`}
            >
              {isRunning ? (
                <>
                  <Pause className="w-5 h-5 mr-2" />
                  Pause
                </>
              ) : (
                <>
                  <Play className="w-5 h-5 mr-2 fill-current" />
                  Resume
                </>
              )}
            </button>

            <button
              id="skip-exercise-btn"
              onClick={handleNextExercise}
              className="flex items-center px-6 py-4 rounded-2xl bg-white hover:bg-emerald-50 text-slate-800 font-bold text-sm transition-colors border border-emerald-100 shadow-sm"
              title="Skip to next"
            >
              <SkipForward className="w-4 h-4 mr-1.5" />
              Skip
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Workouts Catalog View
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      <div className="p-6 sm:p-7 rounded-[32px] bg-white border border-emerald-100 shadow-sm">
        <div className="flex items-center space-x-2.5 mb-1">
          <div className="w-2 h-6 bg-emerald-500 rounded-full"></div>
          <h2 className="text-2xl font-black text-slate-900">
            Quick Home Workouts
          </h2>
          <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
            No Equipment Needed
          </span>
        </div>
        <p className="text-sm text-slate-500 font-normal">
          Designed for bedroom spaces, compound yards, and busy schedules. Follow the guided interactive timer with audio cues.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {WORKOUT_ROUTINES.map((routine) => (
          <div
            key={routine.id}
            id={`routine-card-${routine.id}`}
            className="flex flex-col justify-between p-7 rounded-[32px] bg-white border border-emerald-100 hover:border-emerald-300 shadow-sm hover:shadow-md transition-all duration-200"
          >
            <div>
              {/* Header Badges */}
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-xl bg-emerald-50 text-emerald-900 border border-emerald-100">
                  {routine.category}
                </span>
                <span className={`text-[11px] font-extrabold px-3 py-1 rounded-full ${
                  routine.level === 'Beginner' ? 'bg-emerald-100 text-emerald-800' :
                  routine.level === 'Intermediate' ? 'bg-orange-100 text-orange-800' :
                  'bg-rose-100 text-rose-800'
                }`}>
                  {routine.level}
                </span>
              </div>

              <h3 className="text-xl font-black text-slate-900 mb-2">
                {routine.title}
              </h3>

              <p className="text-xs sm:text-sm text-slate-600 mb-5 leading-relaxed font-normal">
                {routine.description}
              </p>

              {/* Stats pill */}
              <div className="flex items-center gap-4 text-xs font-semibold text-slate-700 p-4 rounded-2xl bg-emerald-50/60 border border-emerald-100 mb-5">
                <div>
                  <span className="text-slate-400 block text-[10px] uppercase font-bold">Duration</span>
                  <span className="text-slate-900 font-black">{routine.durationMinutes} Minutes</span>
                </div>
                <div className="h-6 w-px bg-emerald-200" />
                <div>
                  <span className="text-slate-400 block text-[10px] uppercase font-bold">Est. Burn</span>
                  <span className="text-orange-600 font-black">~{routine.caloriesEstimate} kcal</span>
                </div>
                <div className="h-6 w-px bg-emerald-200" />
                <div>
                  <span className="text-slate-400 block text-[10px] uppercase font-bold">Exercises</span>
                  <span className="text-slate-900 font-black">{routine.exercises.length} Movements</span>
                </div>
              </div>

              {/* Exercise preview pills */}
              <div className="mb-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                    Included Exercises:
                  </span>
                  <span className="text-[10px] font-semibold text-emerald-600">
                    Tap to preview animated model
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {routine.exercises.map((ex) => (
                    <button
                      key={ex.id}
                      type="button"
                      onClick={() => setPreviewExercise(ex)}
                      className="text-[11px] px-2.5 py-1 rounded-xl bg-white hover:bg-emerald-50 border border-emerald-100 text-slate-700 font-medium transition-colors cursor-pointer"
                      title="Inspect animated exercise form"
                    >
                      {ex.name} 👁️
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <button
              id={`start-routine-${routine.id}`}
              onClick={() => handleStartRoutine(routine)}
              className="w-full mt-2 flex items-center justify-center px-6 py-3.5 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white font-black text-sm shadow-sm transition-all active:scale-98"
            >
              <Play className="w-4 h-4 mr-2 fill-current" />
              Start Interactive Workout
            </button>
          </div>
        ))}
      </div>

      {/* Routine Exercise Animated Preview Modal */}
      {previewExercise && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fadeIn"
          onClick={() => setPreviewExercise(null)}
        >
          <div 
            className="max-w-lg w-full p-6 sm:p-8 rounded-[36px] bg-white border border-emerald-100 shadow-2xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold uppercase tracking-wide px-3 py-1 rounded-full bg-emerald-100 text-emerald-800">
                {previewExercise.focusArea}
              </span>
              <button
                onClick={() => setPreviewExercise(null)}
                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center font-bold text-sm"
              >
                ✕
              </button>
            </div>

            <h3 className="text-xl sm:text-2xl font-black text-slate-900">
              {previewExercise.name}
            </h3>

            {/* Unique SF Model Video inside modal */}
            <AnimatedFitnessModel
              exerciseId={previewExercise.id}
              exerciseName={previewExercise.name}
              focusMuscles={previewExercise.focusArea}
              instructions={previewExercise.instructions}
              tip={previewExercise.tip}
              compact
            />

            <div className="space-y-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Execution Instructions</h4>
              <p className="text-sm text-slate-700 leading-relaxed font-normal">
                {previewExercise.instructions}
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-100 text-xs text-slate-900">
              <strong className="text-emerald-700 block mb-1 font-bold">Coach Simeon Form Cue:</strong>
              {previewExercise.tip}
            </div>

            <button
              onClick={() => setPreviewExercise(null)}
              className="w-full py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white font-black text-xs uppercase tracking-wider transition-all"
            >
              Done Previewing
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
