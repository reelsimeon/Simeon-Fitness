import { useState } from 'react';
import { 
  Dumbbell, 
  Sparkles, 
  ShieldAlert, 
  CheckCircle2, 
  Flame, 
  ChevronRight, 
  Target, 
  Home,
  Zap,
  Shirt,
  Play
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
  const [selectedExerciseIndex, setSelectedExerciseIndex] = useState<number>(0);

  const categories = ['All', 'Free Weights', 'Bands & Cables', 'Benches & Racks', 'Conditioning & Agility'];

  const filteredItems = FITNESS_EQUIPMENT.filter((item) => {
    if (selectedCategory === 'All') return true;
    return item.category === selectedCategory;
  });

  const currentExercise = activeItem.exercises[selectedExerciseIndex] || activeItem.exercises[0];

  return (
    <div className="space-y-6">
      
      {/* View Header Banner */}
      <div className="bg-gradient-to-r from-orange-600 via-amber-600 to-orange-500 rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden">
        <div className="absolute -right-12 -bottom-12 w-64 h-64 bg-white/10 rounded-full blur-2xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="text-[11px] font-black uppercase tracking-widest text-amber-200 bg-black/20 px-3 py-1 rounded-full border border-white/10 inline-flex items-center">
              <Zap className="w-3 h-3 mr-1.5 fill-amber-300" />
              Live Equipment Directory
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight">
              Realistic Under Armour Biomechanics & Gym Fleet Guide
            </h2>
            <p className="text-orange-100 text-xs sm:text-sm max-w-2xl leading-relaxed font-medium">
              Study proper exercise biomechanics with our realistic Nigerian athletic male model dressed in Under Armour performance compression gear. Hear Coach Simeon's Nigerian voice cues, master tempo, joint angles, and Nigerian home-gym alternatives.
            </p>
          </div>

          {onStartWorkoutTab && (
            <button
              onClick={onStartWorkoutTab}
              className="inline-flex items-center justify-center px-5 py-3 rounded-2xl bg-slate-950 hover:bg-slate-900 text-amber-400 font-black text-xs uppercase tracking-wider transition-all shadow-lg active:scale-95 shrink-0 border border-amber-400/30 cursor-pointer"
            >
              <Flame className="w-4 h-4 mr-2 text-orange-500 fill-orange-500" />
              Try in Live Workouts
            </button>
          )}
        </div>
      </div>

      {/* FEATURED: REALISTIC UNDER ARMOUR FITNESS MODEL BIOMECHANICS STAGE */}
      <div className="bg-white rounded-3xl p-5 sm:p-7 border border-orange-200/90 shadow-xl space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-orange-100">
          <div>
            <div className="flex items-center space-x-2">
              <span className="px-2.5 py-0.5 rounded-full bg-orange-100 text-orange-800 text-[10px] font-black uppercase tracking-wider">
                {activeItem.name}
              </span>
              <span className="text-xs font-bold text-slate-400">
                Exercise {selectedExerciseIndex + 1} of {activeItem.exercises.length}
              </span>
            </div>
            <h3 className="text-xl sm:text-2xl font-black text-slate-900 mt-0.5">
              {currentExercise.name}
            </h3>
          </div>

          {/* Quick exercise switcher pills for current equipment */}
          <div className="flex items-center space-x-1.5 overflow-x-auto pb-1 scrollbar-none">
            {activeItem.exercises.map((ex, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedExerciseIndex(idx)}
                className={`px-3 py-1.5 rounded-xl text-xs font-black uppercase tracking-wider whitespace-nowrap transition-all cursor-pointer border ${
                  selectedExerciseIndex === idx
                    ? 'bg-orange-500 text-white border-orange-500 shadow-xs'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border-slate-200'
                }`}
              >
                {ex.name}
              </button>
            ))}
          </div>
        </div>

        {/* Live Animated Under Armour Model Demonstration */}
        <AnimatedFitnessModel
          exerciseName={currentExercise.name}
          focusMuscles={currentExercise.targetMuscles}
          exerciseType={detectAnimationType(currentExercise.name)}
        />

        {/* Exercise Quick Cue Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs pt-1">
          <div className="p-3.5 rounded-2xl bg-orange-50/80 border border-orange-200/80">
            <span className="font-extrabold text-orange-950 block mb-1">
              🎯 Target Muscles & Chains:
            </span>
            <p className="text-slate-700 font-medium">
              {currentExercise.targetMuscles}
            </p>
          </div>

          <div className="p-3.5 rounded-2xl bg-amber-50/80 border border-amber-200/80">
            <span className="font-extrabold text-amber-950 block mb-1">
              ⚡ Rep & Set Volume:
            </span>
            <p className="text-slate-700 font-medium">
              {currentExercise.repsOrTime}
            </p>
          </div>

          <div className="p-3.5 rounded-2xl bg-slate-900 text-white border border-slate-800">
            <span className="font-extrabold text-amber-300 block mb-1 flex items-center">
              <Shirt className="w-3.5 h-3.5 mr-1 text-orange-400" />
              Coach Under Armour Tip:
            </span>
            <p className="text-slate-300 font-normal line-clamp-2">
              {currentExercise.proFormTip}
            </p>
          </div>
        </div>
      </div>

      {/* Equipment Category Selector */}
      <div className="flex items-center space-x-2 overflow-x-auto pb-1 scrollbar-none">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-2xl text-xs font-black uppercase tracking-wider transition-all whitespace-nowrap cursor-pointer ${
              selectedCategory === cat
                ? 'bg-orange-500 text-white shadow-md shadow-orange-500/25'
                : 'bg-white text-slate-700 hover:bg-orange-50 border border-orange-200'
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
              className={`cursor-pointer group p-4 rounded-3xl bg-white border transition-all duration-200 overflow-hidden flex flex-col justify-between ${
                isSelected
                  ? 'border-orange-500 ring-2 ring-orange-500/30 shadow-lg'
                  : 'border-slate-200/90 hover:border-orange-300 shadow-xs hover:shadow-md'
              }`}
            >
              <div>
                {/* Equipment Photo */}
                <div className="relative aspect-4/3 rounded-2xl overflow-hidden bg-slate-100 mb-3 border border-slate-100">
                  <img
                    src={item.image}
                    alt={item.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <span className="absolute top-2 left-2 text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-lg bg-slate-950/80 text-white backdrop-blur-xs">
                    {item.category}
                  </span>
                </div>

                <h3 className="text-base font-black text-slate-900 mb-1 leading-snug group-hover:text-orange-600 transition-colors">
                  {item.name}
                </h3>
                <p className="text-xs text-slate-500 line-clamp-2 mb-3">
                  {item.summary}
                </p>
              </div>

              <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-orange-600">
                <span>{item.exercises.length} Exercises Included</span>
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Detailed Selected Equipment Fundamentals Card */}
      {activeItem && (
        <div className="p-6 sm:p-8 rounded-3xl bg-white border border-orange-200/90 shadow-lg space-y-6">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-5">
              <div className="relative aspect-4/3 rounded-2xl overflow-hidden shadow-md border border-orange-200">
                <img
                  src={activeItem.image}
                  alt={activeItem.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-2.5 left-2.5 right-2.5 p-2.5 rounded-xl bg-slate-950/80 backdrop-blur-md text-white">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-amber-400 block">
                    Target Adaptations
                  </span>
                  <span className="text-xs font-bold">
                    {activeItem.bestFor}
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-3">
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-xl text-xs font-bold bg-orange-100 text-orange-900">
                  {activeItem.category}
                </span>
                <span className="text-xs font-bold text-slate-400">
                  Coach Simeon Equipment Fleet
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-black text-slate-900 leading-tight">
                {activeItem.name}
              </h3>

              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {activeItem.summary}
              </p>

              {/* Nigerian Home Hack Callout */}
              <div className="p-4 rounded-2xl bg-orange-50 border border-orange-200/80 flex items-start space-x-3">
                <div className="p-2 rounded-xl bg-orange-500 text-white shrink-0 mt-0.5 shadow-xs">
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
          <div className="p-5 rounded-2xl bg-orange-50/70 border border-orange-200/80 space-y-2.5">
            <h4 className="text-sm font-black text-slate-900 flex items-center">
              <Target className="w-4 h-4 mr-2 text-orange-600" />
              How to Use Safely & Effectively (The Biomechanical Fundamentals)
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

          {/* Mistakes & Safety Tips Split */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
            {/* Beginner Mistakes */}
            <div className="p-5 rounded-2xl bg-rose-50/70 border border-rose-200 space-y-2">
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

            {/* Safety Tips */}
            <div className="p-5 rounded-2xl bg-sky-50/70 border border-sky-200 space-y-2">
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

      {/* Exercise Inspection Modal */}
      {activeExerciseModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs animate-fade-in">
          <div className="max-w-md w-full p-6 rounded-3xl bg-white border border-orange-200 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-black uppercase tracking-wider px-3 py-1 rounded-full bg-orange-100 text-orange-800">
                {activeExerciseModal.targetMuscles}
              </span>
              <button
                onClick={() => setActiveExerciseModal(null)}
                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center font-bold text-sm cursor-pointer"
              >
                ✕
              </button>
            </div>

            <h3 className="text-xl font-black text-slate-900">
              {activeExerciseModal.name}
            </h3>

            {/* Realistic Under Armour Model in Modal */}
            <AnimatedFitnessModel
              exerciseName={activeExerciseModal.name}
              focusMuscles={activeExerciseModal.targetMuscles}
              compact
            />

            <div className="p-3 rounded-2xl bg-orange-50 text-orange-950 font-bold text-xs border border-orange-200">
              Target Volume: {activeExerciseModal.repsOrTime}
            </div>

            <div className="space-y-1.5">
              <h4 className="text-xs font-black uppercase tracking-wider text-slate-500">Step-by-Step Biomechanics</h4>
              <p className="text-xs text-slate-700 leading-relaxed font-normal">
                {activeExerciseModal.howTo}
              </p>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-900 text-white text-xs border border-slate-800">
              <strong className="text-amber-300 block mb-1 font-bold">Coach Simeon Form Cue:</strong>
              {activeExerciseModal.proFormTip}
            </div>

            <button
              onClick={() => setActiveExerciseModal(null)}
              className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-slate-950 font-black text-xs uppercase tracking-wider transition-all shadow-md active:scale-95 cursor-pointer"
            >
              Close & Keep Training
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
