import { useState } from 'react';
import { CheckCircle2, ChevronDown, ChevronUp } from 'lucide-react';
import { DifficultyPrescription, FitnessDifficulty } from '../data/dailyFitnessGuideData';

interface CoachSimeonGifCardProps {
  exerciseId: string;
  exerciseName: string;
  gifUrl: string;
  focusLabel?: string;
  summary?: string;
  startPosition?: string;
  finishPosition?: string;
  postureCues?: string;
  breathingCues?: string;
  controlledMovement?: string;
  commonMistakes?: string[];
  beginnerAlternative?: string;
  safetyPrecautions?: string;
  plans?: Record<FitnessDifficulty, DifficultyPrescription>;
  isCompleted?: boolean;
  onToggleComplete?: (exerciseId: string) => void;
  compact?: boolean;
}

const LEVELS: FitnessDifficulty[] = ['Beginner', 'Intermediate', 'Advanced'];

export function CoachSimeonGifCard({
  exerciseId,
  exerciseName,
  gifUrl,
  focusLabel,
  summary,
  startPosition,
  finishPosition,
  postureCues,
  breathingCues,
  controlledMovement,
  commonMistakes,
  beginnerAlternative,
  safetyPrecautions,
  plans,
  isCompleted = false,
  onToggleComplete,
  compact = false
}: CoachSimeonGifCardProps) {
  const [showGuide, setShowGuide] = useState(false);
  const [level, setLevel] = useState<FitnessDifficulty>('Intermediate');

  const hasDetails = Boolean(
    startPosition ||
      finishPosition ||
      postureCues ||
      breathingCues ||
      controlledMovement ||
      (commonMistakes && commonMistakes.length > 0) ||
      beginnerAlternative ||
      safetyPrecautions
  );

  const activePlan = plans?.[level];

  return (
    <div className="rounded-3xl overflow-hidden bg-white border border-slate-200/80 shadow-sm">
      {/* Pure Looping Photorealistic GIF — Zero Cluttered Overlays */}
      <div
        className={`relative w-full bg-slate-950 overflow-hidden flex items-center justify-center ${
          compact ? 'max-h-[340px]' : 'max-h-[500px]'
        }`}
      >
        <img
          src={gifUrl}
          alt={exerciseName}
          referrerPolicy="no-referrer"
          loading={compact ? 'lazy' : 'eager'}
          decoding="async"
          className={`w-full h-full object-contain ${
            compact ? 'max-h-[340px]' : 'max-h-[500px]'
          }`}
        />
      </div>

      {/* Clean Minimal Caption & Enhanced Form Guide Below the GIF */}
      <div className={`${compact ? 'p-3.5 space-y-2' : 'p-4 sm:p-5 space-y-3'}`}>
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3
              className={`${
                compact ? 'text-sm' : 'text-base sm:text-lg'
              } font-black text-slate-900 leading-tight`}
            >
              {exerciseName}
            </h3>
            {focusLabel && (
              <p className="text-[11px] font-semibold text-orange-600 mt-0.5">
                {focusLabel}
              </p>
            )}
          </div>

          {onToggleComplete && (
            <button
              type="button"
              onClick={() => onToggleComplete(exerciseId)}
              className={`shrink-0 inline-flex items-center gap-1.5 px-3 min-h-[34px] rounded-xl text-[11px] font-black transition-colors cursor-pointer border ${
                isCompleted
                  ? 'bg-emerald-600 text-white border-emerald-600'
                  : 'bg-slate-50 hover:bg-emerald-50 text-slate-700 border-slate-200'
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>{isCompleted ? 'Done' : 'Mark Done'}</span>
            </button>
          )}
        </div>

        {summary && (
          <p className="text-xs text-slate-600 leading-relaxed">{summary}</p>
        )}

        {activePlan && (
          <div className="space-y-2 pt-0.5">
            <div className="flex items-center gap-1.5">
              {LEVELS.map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setLevel(lvl)}
                  className={`px-2.5 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider transition-colors cursor-pointer ${
                    level === lvl
                      ? 'bg-slate-900 text-white'
                      : 'bg-slate-100 hover:bg-slate-200 text-slate-600'
                  }`}
                >
                  {lvl}
                </button>
              ))}
            </div>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] font-bold text-slate-800 bg-slate-50 border border-slate-200/70 rounded-xl px-3 py-2">
              <span>{activePlan.sets}</span>
              <span className="text-slate-300">•</span>
              <span>{activePlan.reps}</span>
              <span className="text-slate-300">•</span>
              <span>Rest {activePlan.restSec}s</span>
              {activePlan.tempoNote && (
                <>
                  <span className="text-slate-300">•</span>
                  <span className="text-orange-700">{activePlan.tempoNote}</span>
                </>
              )}
            </div>
          </div>
        )}

        {hasDetails && (
          <div className="pt-1">
            <button
              type="button"
              onClick={() => setShowGuide((v) => !v)}
              className="inline-flex items-center gap-1 text-[11px] font-black uppercase tracking-wider text-slate-700 hover:text-orange-600 transition-colors cursor-pointer"
            >
              <span>{showGuide ? 'Hide Form Guide' : 'Read Form Guide'}</span>
              {showGuide ? (
                <ChevronUp className="w-3.5 h-3.5" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5" />
              )}
            </button>

            {showGuide && (
              <div className="mt-3 pt-3 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-slate-700">
                {startPosition && (
                  <div className="rounded-xl bg-slate-50 border border-slate-200/70 p-3">
                    <span className="font-black text-slate-900 block mb-0.5 text-[11px] uppercase tracking-wider">
                      Starting Position
                    </span>
                    <p className="leading-relaxed">{startPosition}</p>
                  </div>
                )}
                {finishPosition && (
                  <div className="rounded-xl bg-slate-50 border border-slate-200/70 p-3">
                    <span className="font-black text-slate-900 block mb-0.5 text-[11px] uppercase tracking-wider">
                      Finishing Position
                    </span>
                    <p className="leading-relaxed">{finishPosition}</p>
                  </div>
                )}
                {postureCues && (
                  <div className="rounded-xl bg-slate-50 border border-slate-200/70 p-3">
                    <span className="font-black text-slate-900 block mb-0.5 text-[11px] uppercase tracking-wider">
                      Posture Cue
                    </span>
                    <p className="leading-relaxed">{postureCues}</p>
                  </div>
                )}
                {breathingCues && (
                  <div className="rounded-xl bg-slate-50 border border-slate-200/70 p-3">
                    <span className="font-black text-slate-900 block mb-0.5 text-[11px] uppercase tracking-wider">
                      Breathing
                    </span>
                    <p className="leading-relaxed">{breathingCues}</p>
                  </div>
                )}
                {controlledMovement && (
                  <div className="rounded-xl bg-slate-50 border border-slate-200/70 p-3">
                    <span className="font-black text-slate-900 block mb-0.5 text-[11px] uppercase tracking-wider">
                      Controlled Tempo
                    </span>
                    <p className="leading-relaxed">{controlledMovement}</p>
                  </div>
                )}
                {beginnerAlternative && (
                  <div className="rounded-xl bg-emerald-50 border border-emerald-200/70 p-3">
                    <span className="font-black text-emerald-900 block mb-0.5 text-[11px] uppercase tracking-wider">
                      Beginner Alternative
                    </span>
                    <p className="leading-relaxed text-emerald-950">{beginnerAlternative}</p>
                  </div>
                )}
                {commonMistakes && commonMistakes.length > 0 && (
                  <div className="sm:col-span-2 rounded-xl bg-amber-50 border border-amber-200/70 p-3">
                    <span className="font-black text-amber-900 block mb-0.5 text-[11px] uppercase tracking-wider">
                      Common Mistakes to Avoid
                    </span>
                    <p className="leading-relaxed text-amber-950">
                      {commonMistakes.join(' · ')}
                    </p>
                  </div>
                )}
                {safetyPrecautions && (
                  <div className="sm:col-span-2 rounded-xl bg-orange-50 border border-orange-200/80 p-3">
                    <span className="font-black text-orange-800 block mb-0.5 text-[11px] uppercase tracking-wider">
                      Safety Note
                    </span>
                    <p className="leading-relaxed text-orange-950">{safetyPrecautions}</p>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
