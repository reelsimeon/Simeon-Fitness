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
  Play,
  Video,
  User,
  Volume2
} from 'lucide-react';
import { FITNESS_EQUIPMENT } from '../data/equipmentData';
import { EquipmentItem, EquipmentExercise } from '../types';
import { AnimatedFitnessModel, detectAnimationType } from './AnimatedFitnessModel';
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
  const [isPlayingVideo, setIsPlayingVideo] = useState<boolean>(true);

  const categories = ['All', 'Free Weights', 'Bands & Cables', 'Benches & Racks', 'Conditioning & Agility'];

  const filteredItems = FITNESS_EQUIPMENT.filter((item) => {
    if (selectedCategory === 'All') return true;
    return item.category === selectedCategory;
  });

  const currentExercise = activeItem.exercises[selectedExerciseIndex] || activeItem.exercises[0];

  const handleOpenVideoMasterclass = (item: EquipmentItem) => {
    setVideoMasterclassItem(item);
    setIsVideoModalOpen(true);
    setIsPlayingVideo(true);
    try {
      bluetoothAudio.speakInEyewear(`Coach Simeon Video Masterclass: Now playing tutorial for ${item.name}. Pay close attention to form and breathing.`);
    } catch (e) {
      console.warn('Speech notice:', e);
    }
  };

  return (
    <div className="space-y-6">
      
      {/* View Header Banner with Coach Simeon Uploaded Photo Badge */}
      <div className="bg-gradient-to-r from-orange-600 via-amber-600 to-orange-500 rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden">
        <div className="absolute -right-12 -bottom-12 w-64 h-64 bg-white/10 rounded-full blur-2xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <span className="text-[11px] font-black uppercase tracking-widest text-amber-200 bg-black/25 px-3.5 py-1 rounded-full border border-white/20 inline-flex items-center shadow-xs">
              <Video className="w-3.5 h-3.5 mr-1.5 text-amber-300 animate-pulse" />
              Models Video Masterclass & Instructions
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black font-brand-display tracking-tight">
              Master Every Fitness Instrument with Coach Simeon & Models
            </h2>
            <p className="text-orange-100 text-xs sm:text-sm max-w-2xl leading-relaxed font-normal">
              Watch our professional models wearing Simeon Fitness gear teach you step-by-step how to use every gym instrument listed. Master correct joint angles, tempo, and safety fundamentals.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3">
            <button
              onClick={() => handleOpenVideoMasterclass(activeItem)}
              className="px-5 py-3.5 rounded-2xl bg-slate-950 hover:bg-slate-900 text-orange-400 font-black text-xs uppercase tracking-wider transition-all shadow-xl active:scale-95 shrink-0 border border-orange-500/40 flex items-center space-x-2 cursor-pointer"
            >
              <Play className="w-4 h-4 fill-orange-400 text-orange-400" />
              <span>Watch Video Masterclass</span>
            </button>

            {onStartWorkoutTab && (
              <button
                onClick={onStartWorkoutTab}
                className="px-5 py-3.5 rounded-2xl bg-white hover:bg-orange-50 text-slate-900 font-black text-xs uppercase tracking-wider transition-all shadow-lg active:scale-95 shrink-0 cursor-pointer"
              >
                <Flame className="w-4 h-4 mr-1.5 text-orange-600 fill-orange-600 inline" />
                Live Workouts
              </button>
            )}
          </div>
        </div>
      </div>

      {/* FEATURED: REALISTIC UNDER ARMOUR & SIMEON FITNESS MODEL BIOMECHANICS STAGE */}
      <div className="bg-white rounded-3xl p-5 sm:p-7 border border-orange-200/90 shadow-xl space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-orange-100">
          <div>
            <div className="flex items-center space-x-2">
              <span className="px-2.5 py-0.5 rounded-full bg-orange-100 text-orange-900 text-[10px] font-black uppercase tracking-wider">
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
        <div className="relative">
          <AnimatedFitnessModel
            exerciseName={currentExercise.name}
            focusMuscles={currentExercise.targetMuscles}
            exerciseType={detectAnimationType(currentExercise.name)}
          />

          {/* Floating Watch Video Instruction Badge */}
          <div className="absolute top-3 right-3 z-20">
            <button
              onClick={() => handleOpenVideoMasterclass(activeItem)}
              className="px-3.5 py-2 rounded-xl bg-slate-950/90 hover:bg-slate-900 text-white font-black text-[11px] uppercase tracking-wider shadow-lg flex items-center space-x-1.5 border border-orange-500/50 backdrop-blur-md cursor-pointer animate-bounce"
            >
              <Video className="w-3.5 h-3.5 text-orange-400" />
              <span>Watch Model Tutorial 🎬</span>
            </button>
          </div>
        </div>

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
              Coach Simeon Form Cue:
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

      {/* Equipment Grid Cards with Video Instruction Buttons */}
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

                  {/* Watch Video Badge */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleOpenVideoMasterclass(item);
                    }}
                    className="absolute bottom-2 right-2 px-2.5 py-1 rounded-lg bg-orange-600 hover:bg-orange-500 text-white text-[10px] font-black uppercase tracking-wider shadow-md flex items-center space-x-1 cursor-pointer"
                  >
                    <Play className="w-3 h-3 fill-white" />
                    <span>Watch Video</span>
                  </button>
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
                <div className="absolute bottom-2.5 left-2.5 right-2.5 p-2.5 rounded-xl bg-slate-950/80 backdrop-blur-md text-white flex items-center justify-between">
                  <div>
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-amber-400 block">
                      Target Adaptations
                    </span>
                    <span className="text-xs font-bold">
                      {activeItem.bestFor}
                    </span>
                  </div>
                  <button
                    onClick={() => handleOpenVideoMasterclass(activeItem)}
                    className="p-2 rounded-xl bg-orange-600 hover:bg-orange-500 text-white shadow-sm cursor-pointer"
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

      {/* 🎬 MODEL VIDEO MASTERCLASS MODAL (SHOWING COACH SIMEON & MODELS TEACHING HOW TO USE EQUIPMENT) */}
      {isVideoModalOpen && videoMasterclassItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm animate-fade-in">
          <div className="max-w-3xl w-full p-6 sm:p-8 rounded-3xl bg-slate-950 border border-orange-500/50 shadow-2xl text-white space-y-6 max-h-[92vh] overflow-y-auto relative">
            
            {/* Close Button */}
            <button
              onClick={() => setIsVideoModalOpen(false)}
              className="absolute top-5 right-5 p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
            >
              ✕
            </button>

            {/* Modal Header */}
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 rounded-2xl overflow-hidden border-2 border-orange-500 shrink-0 shadow-md">
                <img 
                  src="/public/assets/aistudio/E68EF888-4496-4CB8-B4F8-8287D26E3C48_d1135bcc.jpeg" 
                  alt="Coach Simeon"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div>
                <span className="text-[10px] font-black uppercase tracking-widest text-orange-400 bg-orange-500/20 px-2.5 py-0.5 rounded-full border border-orange-500/30">
                  🎬 Simeon Fitness Model Video Masterclass
                </span>
                <h3 className="text-xl sm:text-2xl font-black text-white mt-0.5">
                  How to Use: {videoMasterclassItem.name}
                </h3>
              </div>
            </div>

            {/* Simulated High-Definition Video Player Stage */}
            <div className="relative aspect-video rounded-3xl bg-black overflow-hidden border-2 border-orange-500/40 shadow-2xl group">
              <img
                src={videoMasterclassItem.image}
                alt={videoMasterclassItem.name}
                className={`w-full h-full object-cover transition-transform duration-1000 ${isPlayingVideo ? 'scale-105 opacity-90' : 'opacity-70'}`}
              />

              {/* Atmospheric Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />

              {/* Coach & Model Overlay Watermark */}
              <div className="absolute top-4 left-4 flex items-center space-x-2 bg-black/75 backdrop-blur-md px-3 py-1.5 rounded-2xl border border-white/15">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-pulse" />
                <span className="text-[10px] font-black uppercase text-white">LIVE COACHING MODEL FEED</span>
              </div>

              {/* Center Play / Pause Indicator */}
              <div className="absolute inset-0 flex items-center justify-center">
                <button
                  onClick={() => setIsPlayingVideo(!isPlayingVideo)}
                  className="w-16 h-16 rounded-full bg-orange-600/90 hover:bg-orange-500 text-white flex items-center justify-center shadow-2xl transition-transform active:scale-95 cursor-pointer border-2 border-white/40"
                >
                  {isPlayingVideo ? <Volume2 className="w-7 h-7 animate-pulse" /> : <Play className="w-7 h-7 fill-white ml-0.5" />}
                </button>
              </div>

              {/* Bottom Video Caption & Instructor */}
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs">
                <div className="space-y-0.5">
                  <span className="text-amber-300 font-bold block">Instructor: Coach Simeon & Adaeze</span>
                  <span className="text-white font-black">{videoMasterclassItem.summary}</span>
                </div>
                <span className="px-3 py-1 rounded-xl bg-orange-600 text-white font-mono font-bold text-xs">
                  01:45 / 05:00
                </span>
              </div>
            </div>

            {/* Step-by-Step Instructions & Exercises */}
            <div className="space-y-3">
              <h4 className="text-xs font-black uppercase tracking-wider text-orange-400 flex items-center">
                <Target className="w-4 h-4 mr-1.5 text-orange-400" />
                Step-by-Step Instructions & Form Checklist
              </h4>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {videoMasterclassItem.exercises.map((ex, idx) => (
                  <div key={idx} className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-black text-amber-300">{ex.name}</span>
                      <span className="text-[10px] bg-orange-500/20 text-orange-300 px-2 py-0.5 rounded font-mono">{ex.repsOrTime}</span>
                    </div>
                    <p className="text-[11px] text-slate-300 leading-relaxed font-normal">
                      {ex.howTo}
                    </p>
                    <div className="p-2 rounded-xl bg-orange-950/50 border border-orange-500/30 text-[10px] text-orange-200">
                      <strong>Coach Cue:</strong> {ex.proFormTip}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Nigerian Home Hack in Modal */}
            <div className="p-4 rounded-2xl bg-orange-500/15 border border-orange-500/30 flex items-start space-x-3 text-xs">
              <Home className="w-5 h-5 text-orange-400 shrink-0 mt-0.5" />
              <div>
                <strong className="text-orange-300 block mb-0.5 font-black uppercase tracking-wider">Naija Home-Gym Alternative</strong>
                <p className="text-slate-200 font-normal">{videoMasterclassItem.nigerianHomeHack}</p>
              </div>
            </div>

            {/* Close Masterclass Button */}
            <button
              onClick={() => setIsVideoModalOpen(false)}
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-slate-950 font-black text-xs uppercase tracking-wider transition-all shadow-xl active:scale-95 cursor-pointer"
            >
              Close Masterclass & Continue Training
            </button>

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
