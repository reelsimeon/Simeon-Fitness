import { useState, useEffect } from 'react';
import { Droplets, Plus, Minus, CheckCircle, Flame, Activity, BatteryCharging, Smile, Check, Sparkles, Footprints } from 'lucide-react';
import { DailyLog } from '../types';
import { loadTodayLog, saveTodayLog, loadStreak } from '../utils/storage';

interface DailyTrackerProps {
  onStreakUpdate: (count: number) => void;
}

export function DailyTracker({ onStreakUpdate }: DailyTrackerProps) {
  const [log, setLog] = useState<DailyLog>(loadTodayLog());
  const [savedNotice, setSavedNotice] = useState(false);
  const streak = loadStreak();

  // Save changes whenever log state changes
  useEffect(() => {
    saveTodayLog(log);
    const updatedStreak = loadStreak();
    onStreakUpdate(updatedStreak.count);
  }, [log, onStreakUpdate]);

  const triggerSaveNotice = () => {
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 1500);
  };

  const handleAddWater = () => {
    setLog(prev => ({
      ...prev,
      waterGlasses: Math.min(16, prev.waterGlasses + 1)
    }));
    triggerSaveNotice();
  };

  const handleRemoveWater = () => {
    setLog(prev => ({
      ...prev,
      waterGlasses: Math.max(0, prev.waterGlasses - 1)
    }));
    triggerSaveNotice();
  };

  const toggleWorkoutCompleted = () => {
    setLog(prev => ({
      ...prev,
      workoutCompleted: !prev.workoutCompleted,
      activeMinutes: !prev.workoutCompleted && prev.activeMinutes === 0 ? 20 : prev.activeMinutes
    }));
    triggerSaveNotice();
  };

  const addSteps = (amount: number) => {
    setLog(prev => ({
      ...prev,
      stepsCount: prev.stepsCount + amount
    }));
    triggerSaveNotice();
  };

  const litersDrank = (log.waterGlasses * 0.25).toFixed(2);
  const targetLiters = (log.waterTarget * 0.25).toFixed(1);
  const hydrationPercent = Math.min(100, Math.round((log.waterGlasses / log.waterTarget) * 100));

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 space-y-6">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 sm:p-7 rounded-[32px] bg-white border border-emerald-100 shadow-sm">
        <div>
          <div className="flex items-center space-x-2.5 mb-1">
            <div className="w-2 h-6 bg-emerald-500 rounded-full"></div>
            <h2 className="text-2xl font-black text-slate-900">
              Daily Fitness Tracker
            </h2>
            {savedNotice && (
              <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 flex items-center shadow-xs">
                <Check className="w-3 h-3 mr-1" />
                Saved
              </span>
            )}
          </div>
          <p className="text-xs sm:text-sm text-slate-500 font-normal">
            Keep track of your hydration, movement, and energy levels every single day.
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <div className="flex items-center px-4 py-2.5 rounded-2xl bg-orange-400 text-white shadow-md border-2 border-white">
            <Flame className="w-5 h-5 mr-2 text-white fill-white animate-pulse" />
            <div>
              <span className="text-[10px] font-extrabold uppercase tracking-wider block text-orange-100">Daily Streak</span>
              <span className="text-sm sm:text-base font-black">{streak.count} Consecutive Days</span>
            </div>
          </div>
        </div>
      </div>

      {/* Hydration Station */}
      <div id="hydration-card" className="p-6 sm:p-7 rounded-[32px] bg-sky-50/80 border border-sky-200/80 text-sky-950 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
          <div className="flex items-center space-x-3">
            <div className="p-3 rounded-2xl bg-sky-500 text-white shadow-sm">
              <Droplets className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-black text-sky-950">
                Naija Hydration Station
              </h3>
              <p className="text-xs text-sky-800 font-medium">
                Crucial in tropical heat & harmattan winds. 1 glass = 250ml.
              </p>
            </div>
          </div>

          {/* Quick Counter Display */}
          <div className="flex items-center space-x-2">
            <button
              id="water-minus-btn"
              onClick={handleRemoveWater}
              disabled={log.waterGlasses === 0}
              className="p-2.5 rounded-2xl bg-white text-sky-900 border border-sky-200 hover:bg-sky-100 disabled:opacity-40 transition-colors shadow-xs"
              title="Remove a glass"
            >
              <Minus className="w-4 h-4" />
            </button>

            <div className="px-5 py-2 rounded-2xl bg-white border border-sky-200 text-center min-w-[110px] shadow-xs">
              <span className="text-lg font-black text-sky-950 block leading-tight">
                {litersDrank} <span className="text-xs font-bold text-sky-600">/ {targetLiters}L</span>
              </span>
              <span className="text-[10px] uppercase font-extrabold text-sky-700">
                {log.waterGlasses} Glasses
              </span>
            </div>

            <button
              id="water-plus-btn"
              onClick={handleAddWater}
              className="p-2.5 rounded-2xl bg-sky-500 text-white hover:bg-sky-600 transition-colors shadow-xs active:scale-95"
              title="Add 1 glass (250ml)"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-sky-200/70 h-3.5 rounded-full overflow-hidden mb-4">
          <div
            className="bg-sky-500 h-full rounded-full transition-all duration-300"
            style={{ width: `${hydrationPercent}%` }}
          />
        </div>

        {/* 10 Visual Glasses Grid */}
        <div className="grid grid-cols-5 sm:grid-cols-10 gap-2 pt-2">
          {Array.from({ length: 10 }).map((_, i) => {
            const isFilled = i < log.waterGlasses;
            return (
              <button
                key={i}
                onClick={() => {
                  setLog(prev => ({
                    ...prev,
                    waterGlasses: isFilled && log.waterGlasses === i + 1 ? i : i + 1
                  }));
                  triggerSaveNotice();
                }}
                className={`py-2 px-1 rounded-2xl text-xs font-bold flex flex-col items-center justify-center transition-all ${
                  isFilled
                    ? 'bg-sky-500 text-white shadow-xs scale-102'
                    : 'bg-white text-sky-400 border border-sky-200 hover:bg-sky-100'
                }`}
                title={`Glass ${i + 1} (250ml)`}
              >
                <Droplets className={`w-4 h-4 mb-0.5 ${isFilled ? 'fill-white' : ''}`} />
                <span className="text-[10px]">#{i + 1}</span>
              </button>
            );
          })}
        </div>

        {hydrationPercent >= 100 && (
          <div className="mt-4 p-3 rounded-2xl bg-emerald-100 text-emerald-900 text-xs font-bold flex items-center justify-center border border-emerald-300">
            <Sparkles className="w-4 h-4 mr-1.5 text-emerald-700" />
            Hydration Goal Achieved! Your organs and muscles thank you!
          </div>
        )}
      </div>

      {/* Physical Activity & Workout */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Workout Logged Box */}
        <div className="p-6 rounded-[32px] bg-white border border-emerald-100 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className={`p-3 rounded-2xl ${log.workoutCompleted ? 'bg-emerald-500 text-white' : 'bg-emerald-50 text-emerald-700'}`}>
                  <Activity className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900">Today's Workout</h3>
                  <span className="text-xs text-slate-500 font-normal">Home exercise, walk, or gym</span>
                </div>
              </div>
            </div>

            <button
              id="workout-toggle-btn"
              onClick={toggleWorkoutCompleted}
              className={`w-full py-4 px-4 rounded-2xl font-bold text-sm flex items-center justify-center gap-2 transition-all mb-4 ${
                log.workoutCompleted
                  ? 'bg-emerald-500 text-white shadow-md'
                  : 'bg-emerald-50 text-emerald-900 hover:bg-emerald-100 border border-emerald-200'
              }`}
            >
              <CheckCircle className={`w-5 h-5 ${log.workoutCompleted ? 'text-white fill-emerald-600' : 'text-emerald-500'}`} />
              {log.workoutCompleted ? 'Workout Completed Today! 🏆' : 'Mark Workout As Done'}
            </button>

            {/* Active Minutes input */}
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1.5 uppercase tracking-wide">
                Active Minutes Today
              </label>
              <div className="flex items-center space-x-2">
                <input
                  type="number"
                  min="0"
                  max="300"
                  value={log.activeMinutes || ''}
                  onChange={(e) => {
                    const val = parseInt(e.target.value) || 0;
                    setLog(prev => ({ ...prev, activeMinutes: val }));
                    triggerSaveNotice();
                  }}
                  className="w-24 px-3 py-2.5 rounded-2xl border border-emerald-100 text-sm font-black text-slate-900 focus:ring-2 focus:ring-emerald-500 bg-emerald-50/40"
                  placeholder="0"
                />
                <span className="text-xs text-slate-500 font-medium">minutes of dedicated movement</span>
              </div>
            </div>
          </div>
        </div>

        {/* Steps Counter */}
        <div className="p-6 rounded-[32px] bg-white border border-emerald-100 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <div className="p-3 rounded-2xl bg-orange-100 text-orange-700">
                <Footprints className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900">Daily Steps</h3>
                <span className="text-xs text-slate-500 font-normal">Target: 7,000 - 10,000 steps</span>
              </div>
            </div>

            <div className="text-center py-2 mb-3">
              <span className="text-4xl font-black text-emerald-600 tabular-nums">
                {log.stepsCount.toLocaleString()}
              </span>
              <span className="text-xs text-slate-400 font-bold block uppercase tracking-wider mt-0.5">Steps Logged</span>
            </div>

            <div className="flex items-center justify-center gap-2">
              <button
                onClick={() => addSteps(500)}
                className="px-3.5 py-2 rounded-xl bg-orange-50 hover:bg-orange-100 text-xs font-bold text-orange-800 border border-orange-200/60 transition-colors"
              >
                +500
              </button>
              <button
                onClick={() => addSteps(1000)}
                className="px-3.5 py-2 rounded-xl bg-orange-50 hover:bg-orange-100 text-xs font-bold text-orange-800 border border-orange-200/60 transition-colors"
              >
                +1,000
              </button>
              <button
                onClick={() => addSteps(2500)}
                className="px-3.5 py-2 rounded-xl bg-orange-50 hover:bg-orange-100 text-xs font-bold text-orange-800 border border-orange-200/60 transition-colors"
              >
                +2,500
              </button>
              <button
                onClick={() => {
                  setLog(prev => ({ ...prev, stepsCount: 0 }));
                  triggerSaveNotice();
                }}
                className="text-[11px] text-slate-400 hover:text-slate-700 px-2 font-semibold"
              >
                Reset
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Energy & Mood Check */}
      <div className="p-6 sm:p-7 rounded-[32px] bg-white border border-emerald-100 shadow-sm">
        <div className="flex items-center space-x-3 mb-4">
          <div className="p-3 rounded-2xl bg-purple-100 text-purple-800">
            <BatteryCharging className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-900">How is Your Energy & Body Today?</h3>
            <span className="text-xs text-slate-500 font-normal">Track physical stamina and mental focus</span>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {(['Low', 'Moderate', 'High', 'Unstoppable'] as const).map((lvl) => {
            const isSelected = log.energyLevel === lvl;
            return (
              <button
                key={lvl}
                onClick={() => {
                  setLog(prev => ({ ...prev, energyLevel: lvl }));
                  triggerSaveNotice();
                }}
                className={`p-4 rounded-2xl border text-center transition-all ${
                  isSelected
                    ? 'bg-emerald-500 text-white border-emerald-500 shadow-sm font-bold'
                    : 'bg-emerald-50/50 text-slate-700 border-emerald-100 hover:bg-emerald-100/60'
                }`}
              >
                <span className="text-sm font-black block mb-0.5">{lvl}</span>
                <span className={`text-[11px] ${isSelected ? 'text-white/90 font-medium' : 'text-slate-500'}`}>
                  {lvl === 'Low' && 'Needs rest & fluids'}
                  {lvl === 'Moderate' && 'Steady pace'}
                  {lvl === 'High' && 'Sharp & ready'}
                  {lvl === 'Unstoppable' && 'Naija powerhouse!'}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Personal Reflection Notes */}
      <div className="p-6 sm:p-7 rounded-[32px] bg-white border border-emerald-100 shadow-sm">
        <label className="text-sm font-bold text-slate-900 block mb-2">
          Daily Fitness & Health Note (Optional)
        </label>
        <textarea
          rows={2}
          value={log.notes}
          onChange={(e) => {
            setLog(prev => ({ ...prev, notes: e.target.value }));
            triggerSaveNotice();
          }}
          placeholder="e.g. Drank 2.5L water, ate Moi-Moi & egg for lunch, did 15 minutes of squats, felt energized!"
          className="w-full p-4 rounded-2xl border border-emerald-100 text-xs sm:text-sm text-slate-800 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 bg-emerald-50/30"
        />
      </div>
    </div>
  );
}
