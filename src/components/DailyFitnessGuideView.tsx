import { useState, useMemo } from 'react';
import { CheckCircle2, Clock } from 'lucide-react';
import {
  DAILY_FITNESS_GUIDE_SECTIONS,
  DailyGuideSectionId
} from '../data/dailyFitnessGuideData';
import { COACH_SIMEON_SECTION_GIFS } from '../data/coachSimeonGifs';
import { CoachSimeonGifCard } from './CoachSimeonGifCard';
import {
  loadCompletedGuideExercises,
  toggleCompletedGuideExercise
} from '../utils/storage';

export function DailyFitnessGuideView() {
  const [selectedSectionId, setSelectedSectionId] =
    useState<DailyGuideSectionId>('morning_stretching');
  const [completedIds, setCompletedIds] = useState<string[]>(() =>
    loadCompletedGuideExercises()
  );

  const activeSection = useMemo(
    () =>
      DAILY_FITNESS_GUIDE_SECTIONS.find((s) => s.id === selectedSectionId) ||
      DAILY_FITNESS_GUIDE_SECTIONS[0],
    [selectedSectionId]
  );

  const sectionGif = COACH_SIMEON_SECTION_GIFS[activeSection.id];
  const primaryExercise =
    activeSection.exercises.find(
      (ex) =>
        ex.name.toLowerCase() === sectionGif.exerciseName.toLowerCase() ||
        ex.shortLabel.toLowerCase() === sectionGif.shortLabel.toLowerCase()
    ) || activeSection.exercises[0];

  const totalSections = DAILY_FITNESS_GUIDE_SECTIONS.length;
  const totalCompleted = useMemo(
    () =>
      DAILY_FITNESS_GUIDE_SECTIONS.filter((sec) => {
        const key = `${sec.id}-guide`;
        return (
          completedIds.includes(key) ||
          sec.exercises.some((ex) => completedIds.includes(ex.id))
        );
      }).length,
    [completedIds]
  );

  const guideId = `${activeSection.id}-guide`;

  const handleToggleComplete = (id: string) => {
    setCompletedIds(toggleCompletedGuideExercise(id));
  };

  return (
    <section
      id="daily-fitness-guide"
      className="rounded-[30px] bg-white border border-slate-200/80 p-4 sm:p-6 shadow-sm space-y-4"
    >
      {/* Clean Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <span className="text-[11px] font-black uppercase tracking-widest text-orange-600 block">
            15-Section Daily Training Guide
          </span>
          <h2 className="text-xl sm:text-2xl font-black font-brand-display text-slate-900 tracking-tight">
            Coach Simeon Exercise Library
          </h2>
        </div>

        <div className="text-xs font-bold text-slate-600 tabular-nums whitespace-nowrap">
          <span className="text-emerald-700 font-black">{totalCompleted}</span> / {totalSections} Completed
        </div>
      </div>

      {/* 15-Section Horizontal Selector — One Unique Photorealistic GIF Per Section */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1.5 scrollbar-none">
        {DAILY_FITNESS_GUIDE_SECTIONS.map((section) => {
          const isActive = section.id === activeSection.id;
          const isDone =
            completedIds.includes(`${section.id}-guide`) ||
            section.exercises.some((ex) => completedIds.includes(ex.id));
          return (
            <button
              key={section.id}
              type="button"
              onClick={() => setSelectedSectionId(section.id)}
              className={`shrink-0 flex items-center gap-1.5 px-3 min-h-[40px] rounded-xl text-[11px] font-black tracking-tight transition-colors cursor-pointer whitespace-nowrap border ${
                isActive
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-slate-50 hover:bg-orange-50 text-slate-700 border-slate-200'
              }`}
            >
              <span className={isActive ? 'text-orange-400' : 'text-slate-400'}>
                {section.order}.
              </span>
              <span>{section.shortTitle}</span>
              {isDone && (
                <CheckCircle2
                  className={`w-3.5 h-3.5 ${
                    isActive ? 'text-emerald-400' : 'text-emerald-600'
                  }`}
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Active Section Banner */}
      <div className="rounded-2xl bg-slate-50 border border-slate-200/70 px-3.5 py-3 flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-base sm:text-lg font-black text-slate-900 leading-tight">
            {activeSection.order}. {activeSection.title}
          </h3>
          <p className="text-xs text-slate-600 mt-0.5">{activeSection.subtitle}</p>
        </div>
        <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-slate-600 whitespace-nowrap">
          <Clock className="w-3.5 h-3.5 text-orange-600" />
          {activeSection.timeTag}
        </span>
      </div>

      {/* Clean Continuously Looping Photorealistic GIF Demonstration (Unique per Section) */}
      <CoachSimeonGifCard
        exerciseId={guideId}
        exerciseName={sectionGif.exerciseName}
        gifUrl={sectionGif.gifUrl}
        focusLabel={sectionGif.focusLabel}
        summary={primaryExercise.summary}
        startPosition={primaryExercise.startPosition}
        finishPosition={primaryExercise.finishPosition}
        postureCues={primaryExercise.postureCues}
        breathingCues={primaryExercise.breathingCues}
        controlledMovement={primaryExercise.controlledMovement}
        commonMistakes={primaryExercise.commonMistakes}
        beginnerAlternative={primaryExercise.beginnerAlternative}
        safetyPrecautions={primaryExercise.safetyPrecautions}
        plans={primaryExercise.plans}
        isCompleted={
          completedIds.includes(guideId) ||
          completedIds.includes(primaryExercise.id)
        }
        onToggleComplete={handleToggleComplete}
      />
    </section>
  );
}
