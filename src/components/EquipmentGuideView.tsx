import { useState } from 'react';
import {
  ShieldAlert,
  CheckCircle2,
  Flame,
  ChevronRight,
  Target,
  Home,
  Shirt,
  Play,
  Video
} from 'lucide-react';
import { FITNESS_EQUIPMENT } from '../data/equipmentData';
import { EquipmentItem, EquipmentExercise } from '../types';
import { AnimatedFitnessModel } from './AnimatedFitnessModel';
import { COACH_SIMEON_PORTRAIT } from '../data/exerciseVideoCatalog';
import { bluetoothAudio } from '../utils/bluetoothAudioService';

interface EquipmentGuideViewProps {
  onStartWorkoutTab?: () => void;
}

export function EquipmentGuideView({ onStartWorkoutTab }: EquipmentGuideViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeItem, setActiveItem] = useState<EquipmentItem>(FITNESS_EQUIPMENT[0]);
  const [activeExerciseModal, setActiveExerciseModal] = useState<EquipmentExercise | null>(null);
  const [selectedExerciseIndex, setSelectedExerciseIndex] = useState<number>(0);

  // Video Masterclass Modal State
  const [isVideoModalOpen, setIsVideoModalOpen] = useState<boolean>(false);
  const [videoMasterclassItem, setVideoMasterclassItem] = useState<EquipmentItem | null>(null);
  const [modalExerciseIndex, setModalExerciseIndex] = useState<number>(0);

  const categories = ['All', 'Free Weights', 'Bands & Cables', 'Benches & Racks', 'Conditioning & Agility'];

  const filteredItems = FITNESS_EQUIPMENT.filter((item) => {
    if (selectedCategory === 'All') return true;
    return item.category === selectedCategory;
  });

  const currentExercise = activeItem.exercises[selectedExerciseIndex] || activeItem.exercises[0];
  const modalExercise =
    videoMasterclassItem?.exercises[modalExerciseIndex] || videoMasterclassItem?.exercises[0];

  const handleOpenVideoMasterclass = (item: EquipmentItem, startIdx = 0) => {
    setVideoMasterclassItem(item);
    setModalExerciseIndex(startIdx);
    setIsVideoModalOpen(true);
    try {
      const targetEx = item.exercises[startIdx] || item.exercises[0];
      bluetoothAudio.speakInEyewear(
        `Simeon Fitness Video Masterclass: Playing tutorial for ${targetEx?.name || item.name}. Focus on joint posture and controlled tempo.`
      );
    } catch {
      // Ignore speech error if unavailable
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-gradient-to-br from-slate-950 via-orange-950 to-amber-900 rounded-[32px] p-6 sm:p-8 text-white shadow-xl relative overflow-hidden border border-white/15">
        <div className="absolute -right-12 -bottom-12 w-64 h-64 bg-orange-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <span className="text-[11px] font-black uppercase tracking-widest text-amber-200 bg-white/10 px-3.5 py-1 rounded-full border border-white/20 inline-flex items-center whitespace-nowrap">
              <Video className="w-3.5 h-3.5 mr-1.5 text-orange-400" />
              SF Models Video Masterclass
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black font-brand-display tracking-tight">
              Master Every Fitness Instrument with SF Models
            </h2>
            <p className="text-orange-100/90 text-xs sm:text-sm max-w-2xl leading-relaxed font-normal">
              Watch our humanlike models wearing Simeon Fitness gear demonstrate every gym instrument step-by-step—each exercise has its own dedicated form video, angle breakdown, and voice cue.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => handleOpenVideoMasterclass(activeItem, selectedExerciseIndex)}
              className="px-5 py-3.5 min-h-[44px] rounded-2xl bg-orange-500 hover:bg-orange-400 text-slate-950 font-black text-xs uppercase tracking-wider transition-all shadow-lg active:scale-95 flex items-center justify-center space-x-2 cursor-pointer whitespace-nowrap"
            >
              <Play className="w-4 h-4 fill-slate-950 text-slate-950" />
              <span>Watch Video Masterclass</span>
            </button>

            {onStartWorkoutTab && (
              <button
                type="button"
                onClick={onStartWorkoutTab}
                className="px-5 py-3.5 min-h-[44px] rounded-2xl bg-white/15 hover:bg-white/25 text-white font-black text-xs uppercase tracking-wider transition-all border border-white/25 active:scale-95 cursor-pointer whitespace-nowrap"
              >
                <Flame className="w-4 h-4 mr-1.5 text-orange-300 fill-orange-300 inline" />
                Live Workouts
              </button>
            )}
          </div>
        </div>
      </div>

      {/* FEATURED: UNIQUE SF MODEL VIDEO PLAYER FOR ACTIVE INSTRUMENT EXERCISE */}
      <div className="liquid-glass rounded-[32px] p-5 sm:p-7 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-orange-200/60">
          <div>
            <div className="flex items-center space-x-2">
              <span className="px-2.5 py-0.5 rounded-full bg-orange-100 text-orange-900 text-[10px] font-black uppercase tracking-wider whitespace-nowrap">
                {activeItem.name}
              </span>
              <span className="text-xs font-bold text-slate-500 tabular-nums">
                Video {selectedExerciseIndex + 1} of {activeItem.exercises.length}
              </span>
            </div>
            <h3 className="text-xl sm:text-2xl font-black text-slate-900 mt-0.5">
              {currentExercise.name}
            </h3>
          </div>

          <div className="flex items-center space-x-1.5 overflow-x-auto pb-1 scrollbar-none">
            {activeItem.exercises.map((ex, idx) => (
              <button
                key={ex.name}
                type="button"
                onClick={() => setSelectedExerciseIndex(idx)}
                className={`px-3 min-h-[40px] rounded-2xl text-xs font-black uppercase tracking-wider whitespace-nowrap transition-all cursor-pointer border ${
                  selectedExerciseIndex === idx
                    ? 'bg-orange-600 text-white border-orange-500 shadow-xs'
                    : 'bg-white/80 hover:bg-white text-slate-700 border-slate-200'
                }`}
              >
                {ex.name}
              </button>
            ))}
          </div>
        </div>

        {/* Unique Humanlike SF Model Video Demonstration */}
        <AnimatedFitnessModel
          exerciseId={`eq-${activeItem.id}-${selectedExerciseIndex}`}
          exerciseName={currentExercise.name}
          focusMuscles={currentExercise.targetMuscles}
          instructions={currentExercise.howTo}
          tip={currentExercise.proFormTip}
        />

        {/* Step-by-Step Instructions + Form Cues */}
        <div className="p-4 rounded-2xl bg-white/80 border border-white space-y-2">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <span className="text-xs font-black uppercase tracking-wider text-slate-800">
              How to Perform {currentExercise.name}
            </span>
            <button
              type="button"
              onClick={() => handleOpenVideoMasterclass(activeItem, selectedExerciseIndex)}
              className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-black text-orange-300 text-[11px] font-black uppercase tracking-wider cursor-pointer whitespace-nowrap"
            >
              <Video className="w-3.5 h-3.5" />
              <span>Full Masterclass View</span>
            </button>
          </div>
          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
            {currentExercise.howTo}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs pt-1">
          <div className="p-3.5 rounded-2xl bg-orange-50/90 border border-orange-200/80">
            <span className="font-extrabold text-orange-950 block mb-1">
              Target Muscles:
            </span>
            <p className="text-slate-700 font-medium">{currentExercise.targetMuscles}</p>
          </div>

          <div className="p-3.5 rounded-2xl bg-amber-50/90 border border-amber-200/80">
            <span className="font-extrabold text-amber-950 block mb-1">
              Recommended Volume:
            </span>
            <p className="text-slate-700 font-medium tabular-nums">{currentExercise.repsOrTime}</p>
          </div>

          <div className="p-3.5 rounded-2xl bg-slate-900 text-white border border-slate-800">
            <span className="font-extrabold text-amber-300 block mb-1 flex items-center">
              <Shirt className="w-3.5 h-3.5 mr-1 text-orange-400" />
              Coach Simeon Form Cue:
            </span>
            <p className="text-slate-300 font-normal line-clamp-2">{currentExercise.proFormTip}</p>
          </div>
        </div>
      </div>

      {/* Equipment Category Selector */}
      <div className="flex items-center space-x-2 overflow-x-auto pb-1 scrollbar-none">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 min-h-[40px] rounded-2xl text-xs font-black uppercase tracking-wider transition-all whitespace-nowrap cursor-pointer ${
              selectedCategory === cat
                ? 'bg-orange-600 text-white shadow-sm'
                : 'liquid-glass text-slate-700 hover:bg-white'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Equipment Grid Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {filteredItems.map((item) => {
          const isSelected = activeItem.id === item.id;
          return (
            <div
              key={item.id}
              onClick={() => {
                setActiveItem(item);
                setSelectedExerciseIndex(0);
              }}
              className={`cursor-pointer group p-4 rounded-3xl liquid-glass transition-all duration-200 overflow-hidden flex flex-col justify-between ${
                isSelected ? 'ring-2 ring-orange-500 border-orange-400' : 'hover:border-orange-300'
              }`}
            >
              <div>
                <div className="relative aspect-4/3 rounded-2xl overflow-hidden bg-slate-100 mb-3 border border-white">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <span className="absolute top-2 left-2 text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-lg bg-slate-950/80 text-white backdrop-blur-xs">
                    {item.category}
                  </span>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleOpenVideoMasterclass(item, 0);
                    }}
                    className="absolute bottom-2 right-2 px-3 py-1.5 min-h-[36px] rounded-xl bg-orange-600 hover:bg-orange-500 text-white text-[10px] font-black uppercase tracking-wider shadow-md flex items-center space-x-1 cursor-pointer"
                  >
                    <Play className="w-3 h-3 fill-white" />
                    <span>Watch Video</span>
                  </button>
                </div>

                <h3 className="text-base font-black text-slate-900 mb-1 leading-snug group-hover:text-orange-600 transition-colors">
                  {item.name}
                </h3>
                <p className="text-xs text-slate-600 line-clamp-2 mb-3">{item.summary}</p>
              </div>

              <div className="pt-2 border-t border-slate-200/70 flex items-center justify-between text-xs font-bold text-orange-600">
                <span>{item.exercises.length} Video Guides</span>
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Detailed Selected Equipment Fundamentals Card */}
      {activeItem && (
        <div className="liquid-glass rounded-[32px] p-6 sm:p-8 space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-5">
              <div className="relative aspect-4/3 rounded-2xl overflow-hidden shadow-md border border-white">
                <img
                  src={activeItem.image}
                  alt={activeItem.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-2.5 left-2.5 right-2.5 p-2.5 rounded-xl bg-slate-950/80 backdrop-blur-md text-white flex items-center justify-between gap-2">
                  <div>
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-amber-400 block">
                      Target Adaptations
                    </span>
                    <span className="text-xs font-bold line-clamp-1">{activeItem.bestFor}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleOpenVideoMasterclass(activeItem, 0)}
                    className="p-2.5 rounded-xl bg-orange-600 hover:bg-orange-500 text-white shadow-sm cursor-pointer shrink-0"
                    title="Watch video masterclass"
                  >
                    <Play className="w-4 h-4 fill-white" />
                  </button>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-3">
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-xl text-xs font-bold bg-orange-100 text-orange-900">
                  {activeItem.category}
                </span>
                <span className="text-xs font-bold text-slate-500">
                  Coach Simeon Equipment Fleet
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-black text-slate-900 leading-tight">
                {activeItem.name}
              </h3>

              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{activeItem.summary}</p>

              <div className="p-4 rounded-2xl bg-orange-50/90 border border-orange-200/80 flex items-start space-x-3">
                <div className="p-2 rounded-xl bg-orange-500 text-white shrink-0 mt-0.5 shadow-xs">
                  <Home className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-black uppercase tracking-wider text-orange-900 mb-0.5">
                    Simeon's Naija Home-Gym Alternative
                  </h4>
                  <p className="text-xs text-orange-950 font-normal leading-relaxed">
                    {activeItem.nigerianHomeHack}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-white/75 border border-white space-y-2.5">
            <h4 className="text-sm font-black text-slate-900 flex items-center">
              <Target className="w-4 h-4 mr-2 text-orange-600" />
              How to Use Safely & Effectively
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 pt-1">
              {activeItem.howToUseBasics.map((tip, idx) => (
                <div key={idx} className="flex items-start space-x-2 text-xs text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span className="leading-relaxed font-normal">{tip}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
            <div className="p-5 rounded-2xl bg-rose-50/85 border border-rose-200 space-y-2">
              <h4 className="text-xs font-black uppercase text-rose-900 flex items-center">
                <ShieldAlert className="w-4 h-4 mr-1.5 text-rose-600" />
                Common Mistakes to Avoid
              </h4>
              <ul className="space-y-1.5">
                {activeItem.beginnerMistakes.map((mistake, idx) => (
                  <li key={idx} className="text-xs text-rose-950 flex items-start space-x-2 leading-relaxed font-normal">
                    <span className="text-rose-500 font-bold">•</span>
                    <span>{mistake}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-5 rounded-2xl bg-sky-50/85 border border-sky-200 space-y-2">
              <h4 className="text-xs font-black uppercase text-sky-950 flex items-center">
                <CheckCircle2 className="w-4 h-4 mr-1.5 text-sky-600" />
                Safety & Joint Protection
              </h4>
              <ul className="space-y-1.5">
                {activeItem.safetyTips.map((safety, idx) => (
                  <li key={idx} className="text-xs text-sky-950 flex items-start space-x-2 leading-relaxed font-normal">
                    <span className="text-sky-500 font-bold">•</span>
                    <span>{safety}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* SF MODEL VIDEO MASTERCLASS MODAL (UNIQUE VIDEO PER EXERCISE) */}
      {isVideoModalOpen && videoMasterclassItem && modalExercise && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-md">
          <div className="max-w-3xl w-full p-5 sm:p-7 rounded-[34px] liquid-glass text-slate-900 shadow-2xl space-y-5 max-h-[92vh] overflow-y-auto relative">
            <button
              type="button"
              onClick={() => setIsVideoModalOpen(false)}
              className="absolute top-5 right-5 w-10 h-10 rounded-full bg-white/80 hover:bg-white text-slate-800 flex items-center justify-center font-bold border border-slate-200 cursor-pointer"
            >
              ✕
            </button>

            <div className="flex items-center space-x-3 pr-10">
              <div className="w-12 h-12 rounded-2xl overflow-hidden border-2 border-orange-500 shrink-0 shadow-md">
                <img
                  src={COACH_SIMEON_PORTRAIT}
                  alt="Coach Simeon"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div>
                <span className="text-[10px] font-black uppercase tracking-widest text-orange-700 bg-orange-100 px-2.5 py-0.5 rounded-full">
                  SF Models Equipment Video Guide
                </span>
                <h3 className="text-xl sm:text-2xl font-black text-slate-900 mt-0.5">
                  {videoMasterclassItem.name} — {modalExercise.name}
                </h3>
              </div>
            </div>

            {/* Exercise Switcher Inside Video Masterclass */}
            <div className="flex items-center space-x-1.5 overflow-x-auto pb-1 scrollbar-none">
              {videoMasterclassItem.exercises.map((ex, idx) => (
                <button
                  key={ex.name}
                  type="button"
                  onClick={() => setModalExerciseIndex(idx)}
                  className={`px-3 min-h-[40px] rounded-2xl text-xs font-black uppercase tracking-wider whitespace-nowrap transition-all cursor-pointer border ${
                    modalExerciseIndex === idx
                      ? 'bg-orange-600 text-white border-orange-500'
                      : 'bg-white/80 hover:bg-white text-slate-700 border-slate-200'
                  }`}
                >
                  {idx + 1}. {ex.name}
                </button>
              ))}
            </div>

            {/* Real Humanlike SF Model Video Player */}
            <AnimatedFitnessModel
              exerciseId={`eq-${videoMasterclassItem.id}-${modalExerciseIndex}`}
              exerciseName={modalExercise.name}
              focusMuscles={modalExercise.targetMuscles}
              instructions={modalExercise.howTo}
              tip={modalExercise.proFormTip}
            />

            <div className="p-4 rounded-2xl bg-white/85 border border-white space-y-2 text-xs">
              <div className="flex items-center justify-between font-bold text-orange-800">
                <span>Step-by-Step Instructions</span>
                <span className="font-mono text-slate-600">{modalExercise.repsOrTime}</span>
              </div>
              <p className="text-slate-700 leading-relaxed font-normal">{modalExercise.howTo}</p>
              <div className="p-3 rounded-xl bg-slate-900 text-amber-200">
                <strong>Coach Simeon Cue:</strong> {modalExercise.proFormTip}
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsVideoModalOpen(false)}
              className="w-full py-4 rounded-2xl bg-slate-900 hover:bg-black text-white font-black text-xs uppercase tracking-wider transition-all cursor-pointer"
            >
              Close Masterclass & Continue Training
            </button>
          </div>
        </div>
      )}

      {/* Exercise Inspection Modal */}
      {activeExerciseModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-md">
          <div className="max-w-md w-full p-6 rounded-[32px] liquid-glass shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-black uppercase tracking-wider px-3 py-1 rounded-full bg-orange-100 text-orange-800">
                {activeExerciseModal.targetMuscles}
              </span>
              <button
                type="button"
                onClick={() => setActiveExerciseModal(null)}
                className="w-9 h-9 rounded-full bg-white hover:bg-slate-100 text-slate-700 flex items-center justify-center font-bold text-sm cursor-pointer"
              >
                ✕
              </button>
            </div>

            <h3 className="text-xl font-black text-slate-900">{activeExerciseModal.name}</h3>

            <AnimatedFitnessModel
              exerciseName={activeExerciseModal.name}
              focusMuscles={activeExerciseModal.targetMuscles}
              instructions={activeExerciseModal.howTo}
              tip={activeExerciseModal.proFormTip}
              compact
            />

            <p className="text-xs text-slate-700 leading-relaxed font-normal">{activeExerciseModal.howTo}</p>

            <button
              type="button"
              onClick={() => setActiveExerciseModal(null)}
              className="w-full py-3.5 rounded-2xl bg-orange-600 hover:bg-orange-500 text-white font-black text-xs uppercase tracking-wider transition-all cursor-pointer"
            >
              Close & Keep Training
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
