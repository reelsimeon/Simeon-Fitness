import { useState } from 'react';
import { 
  Dumbbell, 
  Sparkles, 
  Info, 
  ShieldAlert, 
  CheckCircle2, 
  Flame, 
  HelpCircle, 
  ExternalLink,
  ChevronRight,
  Target,
  Home
} from 'lucide-react';
import { FITNESS_EQUIPMENT } from '../data/equipmentData';
import { EquipmentItem, EquipmentExercise } from '../types';
import { AnimatedFitnessModel, detectAnimationType } from './AnimatedFitnessModel';

interface EquipmentGuideViewProps {
  onStartWorkoutTab?: () => void;
}

export function EquipmentGuideView({ onStartWorkoutTab }: EquipmentGuideViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeItem, setActiveItem] = useState<EquipmentItem>(FITNESS_EQUIPMENT[0]);
  const [activeExerciseModal, setActiveExerciseModal] = useState<EquipmentExercise | null>(null);

  const categories = ['All', 'Free Weights', 'Bands & Cables', 'Benches & Racks', 'Conditioning & Agility'];

  const filteredItems = FITNESS_EQUIPMENT.filter((item) => {
    if (selectedCategory === 'All') return true;
    return item.category === selectedCategory;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-8">
      {/* View Header Banner */}
      <div className="p-6 sm:p-8 rounded-[32px] bg-white border border-emerald-100 shadow-sm">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2.5 mb-2">
              <div className="w-2 h-6 bg-emerald-500 rounded-full"></div>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                Gym & Home Equipment Masterclass
              </h2>
              <span className="text-xs font-extrabold px-3 py-1 rounded-full bg-emerald-100 text-emerald-800">
                Visual Guide
              </span>
            </div>
            <p className="text-sm text-slate-500 font-normal max-w-2xl">
              Learn how to safely and effectively use essential gym and home fitness equipment. Includes proper form, core exercises, safety protocols, and practical Nigerian home-gym alternatives.
            </p>
          </div>

          {onStartWorkoutTab && (
            <button
              onClick={onStartWorkoutTab}
              className="inline-flex items-center justify-center px-5 py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs uppercase tracking-wider transition-all shadow-sm active:scale-95"
            >
              <Flame className="w-4 h-4 mr-2" />
              Try Equipment in Workouts
            </button>
          )}
        </div>
      </div>

      {/* Category Tabs */}
      <div className="flex items-center space-x-2 overflow-x-auto pb-1 scrollbar-none">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
              selectedCategory === cat
                ? 'bg-emerald-500 text-white shadow-sm shadow-emerald-500/20'
                : 'bg-white text-slate-700 hover:bg-emerald-50 border border-emerald-100'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Equipment Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {filteredItems.map((item) => {
          const isSelected = activeItem.id === item.id;
          return (
            <div
              key={item.id}
              onClick={() => setActiveItem(item)}
              className={`cursor-pointer group p-4 rounded-[32px] bg-white border transition-all duration-200 overflow-hidden flex flex-col justify-between ${
                isSelected
                  ? 'border-emerald-500 ring-2 ring-emerald-500/20 shadow-md'
                  : 'border-emerald-100 hover:border-emerald-300 shadow-sm hover:shadow-md'
              }`}
            >
              <div>
                {/* Equipment Image */}
                <div className="relative aspect-4/3 rounded-2xl overflow-hidden bg-slate-100 mb-4 border border-emerald-50">
                  <img
                    src={item.image}
                    alt={item.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <span className="absolute top-2.5 left-2.5 text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-lg bg-slate-900/80 text-white backdrop-blur-xs">
                    {item.category}
                  </span>
                </div>

                <h3 className="text-lg font-black text-slate-900 mb-1.5 leading-snug group-hover:text-emerald-600 transition-colors">
                  {item.name}
                </h3>
                <p className="text-xs text-slate-500 line-clamp-2 mb-3">
                  {item.summary}
                </p>
              </div>

              <div className="pt-2 border-t border-emerald-50 flex items-center justify-between text-xs font-bold text-emerald-600">
                <span>{item.exercises.length} Exercises Included</span>
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Detailed Selected Equipment Spotlight Card */}
      {activeItem && (
        <div className="p-6 sm:p-10 rounded-[36px] bg-white border border-emerald-100 shadow-lg space-y-8">
          {/* Top Spotlight Header */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5">
              <div className="relative aspect-4/3 rounded-3xl overflow-hidden shadow-md border border-emerald-100">
                <img
                  src={activeItem.image}
                  alt={activeItem.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-3 left-3 right-3 p-3 rounded-2xl bg-white/90 backdrop-blur-md border border-white/40 shadow-xs">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-600 block">
                    Equipment Focus
                  </span>
                  <span className="text-xs font-bold text-slate-900">
                    {activeItem.bestFor}
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-xl text-xs font-bold bg-emerald-100 text-emerald-800">
                  {activeItem.category}
                </span>
                <span className="text-xs font-bold text-slate-400">
                  Coach Simeon Verified Guide
                </span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 leading-tight">
                {activeItem.name}
              </h2>

              <p className="text-sm text-slate-600 leading-relaxed">
                {activeItem.summary}
              </p>

              {/* Nigerian Home Hack Callout */}
              <div className="p-4 rounded-2xl bg-orange-50 border border-orange-200/80 flex items-start space-x-3">
                <div className="p-2 rounded-xl bg-orange-500 text-white shrink-0 mt-0.5">
                  <Home className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-black uppercase tracking-wider text-orange-900 mb-0.5">
                    🇳🇬 Simeon's Naija Home-Gym Hack
                  </h4>
                  <p className="text-xs text-orange-950 font-normal leading-relaxed">
                    {activeItem.nigerianHomeHack}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* How To Use Fundamentals */}
          <div className="p-6 rounded-[28px] bg-emerald-50/60 border border-emerald-100 space-y-3">
            <h3 className="text-base font-black text-slate-900 flex items-center">
              <Target className="w-4 h-4 mr-2 text-emerald-600" />
              How to Use Safely & Effectively (The Fundamentals)
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
              {activeItem.howToUseBasics.map((tip, idx) => (
                <div key={idx} className="flex items-start space-x-2.5 text-xs text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span className="leading-relaxed font-normal">{tip}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Core Exercises You Can Do */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-black text-slate-900 flex items-center">
                <Flame className="w-5 h-5 mr-2 text-orange-500" />
                Key Exercises with {activeItem.name}
              </h3>
              <span className="text-xs font-bold text-slate-400">
                Tap an exercise to inspect animated form & instructions
              </span>
            </div>

            {/* Featured Video Animated Model for Selected Equipment */}
            {activeItem.exercises.length > 0 && (
              <AnimatedFitnessModel
                exerciseName={activeItem.exercises[0].name}
                focusMuscles={activeItem.exercises[0].targetMuscles}
              />
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {activeItem.exercises.map((exercise, idx) => (
                <div
                  key={idx}
                  onClick={() => setActiveExerciseModal(exercise)}
                  className="cursor-pointer p-5 rounded-2xl bg-white border border-emerald-100 hover:border-emerald-300 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[11px] font-extrabold uppercase tracking-wide px-2.5 py-0.5 rounded-md bg-emerald-100 text-emerald-800">
                        {exercise.targetMuscles}
                      </span>
                      <span className="text-xs font-bold text-orange-600">
                        {exercise.repsOrTime}
                      </span>
                    </div>

                    <h4 className="text-base font-black text-slate-900 mb-2">
                      {exercise.name}
                    </h4>

                    <p className="text-xs text-slate-600 leading-relaxed font-normal mb-4 line-clamp-3">
                      {exercise.howTo}
                    </p>
                  </div>

                  <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-100 text-xs text-slate-800">
                    <strong className="text-emerald-700 font-bold">Pro Form Tip: </strong>
                    <span className="font-normal">{exercise.proFormTip}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Mistakes & Safety Tips Split */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            {/* Beginner Mistakes */}
            <div className="p-6 rounded-[28px] bg-rose-50/60 border border-rose-100 space-y-3">
              <h4 className="text-sm font-black text-rose-900 flex items-center">
                <ShieldAlert className="w-4 h-4 mr-2 text-rose-600" />
                Common Mistakes to Avoid
              </h4>
              <ul className="space-y-2">
                {activeItem.beginnerMistakes.map((mistake, idx) => (
                  <li key={idx} className="text-xs text-rose-950 flex items-start space-x-2 leading-relaxed font-normal">
                    <span className="text-rose-500 font-bold">•</span>
                    <span>{mistake}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Safety Tips */}
            <div className="p-6 rounded-[28px] bg-sky-50/60 border border-sky-100 space-y-3">
              <h4 className="text-sm font-black text-sky-950 flex items-center">
                <CheckCircle2 className="w-4 h-4 mr-2 text-sky-600" />
                Safety & Injury Prevention
              </h4>
              <ul className="space-y-2">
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

      {/* Exercise Modal Detail */}
      {activeExerciseModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="max-w-lg w-full p-6 sm:p-8 rounded-[36px] bg-white border border-emerald-100 shadow-2xl space-y-4 animate-scale-up">
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold uppercase tracking-wide px-3 py-1 rounded-full bg-emerald-100 text-emerald-800">
                {activeExerciseModal.targetMuscles}
              </span>
              <button
                onClick={() => setActiveExerciseModal(null)}
                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center font-bold text-sm"
              >
                ✕
              </button>
            </div>

            <h3 className="text-xl sm:text-2xl font-black text-slate-900">
              {activeExerciseModal.name}
            </h3>

            {/* Video Animated Model inside Modal */}
            <AnimatedFitnessModel
              exerciseName={activeExerciseModal.name}
              focusMuscles={activeExerciseModal.targetMuscles}
              compact
            />

            <div className="p-3 rounded-xl bg-orange-50 text-orange-900 font-bold text-xs border border-orange-200">
              Target Volume: {activeExerciseModal.repsOrTime}
            </div>

            <div className="space-y-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Step-by-Step Execution</h4>
              <p className="text-sm text-slate-700 leading-relaxed font-normal">
                {activeExerciseModal.howTo}
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-100 text-xs text-slate-900">
              <strong className="text-emerald-700 block mb-1 font-bold">Coach Simeon's Form Key:</strong>
              {activeExerciseModal.proFormTip}
            </div>

            <button
              onClick={() => setActiveExerciseModal(null)}
              className="w-full py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white font-black text-xs uppercase tracking-wider transition-all"
            >
              Got It, Keep Training!
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
