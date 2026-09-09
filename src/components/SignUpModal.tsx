import { useState, useEffect, FormEvent } from 'react';
import { 
  UserCheck, 
  Target, 
  Sparkles, 
  Flame, 
  Dumbbell, 
  Heart, 
  Zap, 
  Award, 
  LogOut,
  Edit3,
  Check
} from 'lucide-react';
import { MemberProfile } from '../types';
import appIconImg from '../assets/images/simeon_fitness_icon_1788605387289.jpg';

interface SignUpModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentProfile: MemberProfile | null;
  onSaveProfile: (profile: MemberProfile) => void;
  onClearProfile: () => void;
}

export function SignUpModal({
  isOpen,
  onClose,
  currentProfile,
  onSaveProfile,
  onClearProfile
}: SignUpModalProps) {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [fitnessGoal, setFitnessGoal] = useState<'fat_loss' | 'muscle_gain' | 'stamina' | 'general_health'>('fat_loss');
  const [fitnessLevel, setFitnessLevel] = useState<'Beginner' | 'Intermediate' | 'Advanced'>('Beginner');
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    if (currentProfile) {
      setName(currentProfile.name);
      setContact(currentProfile.contact || '');
      setFitnessGoal(currentProfile.fitnessGoal);
      setFitnessLevel(currentProfile.fitnessLevel);
      setIsEditing(false);
    } else {
      setName('');
      setContact('');
      setFitnessGoal('fat_loss');
      setFitnessLevel('Beginner');
      setIsEditing(true);
    }
  }, [currentProfile, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    const profile: MemberProfile = {
      name: name.trim(),
      contact: contact.trim() || undefined,
      fitnessGoal,
      fitnessLevel,
      joinedAt: currentProfile?.joinedAt || new Date().toISOString()
    };

    onSaveProfile(profile);

    // Sync registration with server & GitHub monitor in background
    fetch('/api/athletes/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: profile.name,
        contact: profile.contact,
        fitnessGoal: profile.fitnessGoal,
        fitnessLevel: profile.fitnessLevel,
        joinedAt: profile.joinedAt,
        notes: `Registered via live app member pass modal`
      })
    }).catch(err => console.error('Error syncing registration to server:', err));

    setIsEditing(false);
  };

  const goals = [
    { id: 'fat_loss', label: 'Fat Loss & Flat Belly', icon: Flame, desc: 'Caloric awareness, HIIT & portion control' },
    { id: 'muscle_gain', label: 'Build Muscle & Strength', icon: Dumbbell, desc: 'Progressive overload & high-protein Naija staples' },
    { id: 'stamina', label: 'Stamina & Agility', icon: Zap, desc: 'Cardiovascular endurance & jump rope drills' },
    { id: 'general_health', label: 'Healthy Living & Longevity', icon: Heart, desc: 'Daily hydration, brisk steps & blood pressure care' },
  ] as const;

  const goalAdvice: Record<string, { advice: string; workoutRec: string }> = {
    fat_loss: {
      advice: "Prioritize water before meals and apply the 'Fist-Sized Swallow' rule. Stick with high-fiber vegetable soups (Efo Riro, Okra) and complete at least 7,000 steps daily.",
      workoutRec: "Morning Energy Blast & 10-Minute Core & Belly Burner"
    },
    muscle_gain: {
      advice: "Double down on local proteins: boiled eggs, beans, moi-moi, grilled mackerel/catfish, and chicken. Progressive overload with dumbbells or heavy water jugs.",
      workoutRec: "Compound Full-Body Strength (3x per week)"
    },
    stamina: {
      advice: "Incorporate jump rope intervals, brisk compound walking, and stay well hydrated in the hot sun. Keep rest intervals short during circuits.",
      workoutRec: "Cardio Agility & Speed Jump Rope Intervals"
    },
    general_health: {
      advice: "Consistency over intensity! Drink at least 8-10 glasses of water, reduce saturated palm oil, avoid sugary bottled drinks, and get 7 hours of rest.",
      workoutRec: "Daily Mobility & Posture Routine"
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
      <div className="max-w-lg w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 rounded-[36px] bg-white border border-emerald-100 shadow-2xl space-y-6 animate-scale-up">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 rounded-2xl overflow-hidden shadow-md border border-emerald-200">
              <img
                src={appIconImg}
                alt="Simeon Fitness"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <h3 className="text-xl font-black text-slate-900 leading-tight">
                {currentProfile && !isEditing ? "Simeon's Fitness Pass" : "Join Simeon's Squad"}
              </h3>
              <span className="text-xs text-emerald-600 font-bold">
                Optional Member Profile • Learn & Grow
              </span>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center font-bold text-sm"
          >
            ✕
          </button>
        </div>

        {/* Existing Member View */}
        {currentProfile && !isEditing ? (
          <div className="space-y-6">
            <div className="p-6 rounded-[28px] bg-gradient-to-br from-emerald-500 to-emerald-700 text-white shadow-lg space-y-4 relative overflow-hidden">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/20 text-white">
                  Official Squad Member 🇳🇬
                </span>
                <span className="text-xs font-bold text-emerald-100">
                  Level: {currentProfile.fitnessLevel}
                </span>
              </div>

              <div>
                <h4 className="text-2xl font-black">{currentProfile.name}</h4>
                <p className="text-xs text-emerald-100 font-medium">
                  Goal: {goals.find(g => g.id === currentProfile.fitnessGoal)?.label}
                </p>
              </div>

              <div className="pt-2 border-t border-white/20 flex items-center justify-between text-xs font-semibold text-emerald-100">
                <span>Learning with Coach Simeon</span>
                <span>Active 2026</span>
              </div>
            </div>

            {/* Coach Simeon's Custom Plan For This Member */}
            <div className="p-5 rounded-2xl bg-emerald-50 border border-emerald-100 space-y-3">
              <h4 className="text-xs font-black uppercase tracking-wider text-emerald-900 flex items-center">
                <Sparkles className="w-4 h-4 mr-1.5 text-emerald-600" />
                Coach Simeon's Recommendation for {currentProfile.name}
              </h4>
              <p className="text-xs text-slate-700 leading-relaxed font-normal">
                {goalAdvice[currentProfile.fitnessGoal]?.advice}
              </p>
              <div className="pt-2 border-t border-emerald-200/60 flex items-center justify-between text-xs">
                <span className="font-bold text-emerald-800">Suggested Routine:</span>
                <span className="font-extrabold text-orange-600">
                  {goalAdvice[currentProfile.fitnessGoal]?.workoutRec}
                </span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3">
              <button
                onClick={() => setIsEditing(true)}
                className="flex-1 flex items-center justify-center px-4 py-3 rounded-2xl bg-white hover:bg-slate-50 text-slate-800 font-bold text-xs uppercase tracking-wider border border-slate-200 shadow-xs"
              >
                <Edit3 className="w-4 h-4 mr-1.5" />
                Edit Profile
              </button>
              <button
                onClick={onClearProfile}
                className="flex items-center justify-center px-4 py-3 rounded-2xl bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold text-xs transition-colors"
                title="Switch or reset profile"
              >
                <LogOut className="w-4 h-4 mr-1.5" />
                Log Out
              </button>
            </div>
          </div>
        ) : (
          /* Sign-Up Form */
          <form onSubmit={handleSubmit} className="space-y-4">
            <p className="text-xs text-slate-500 font-normal leading-relaxed">
              Signing up is completely optional! It customizes your daily fitness experience, stores your training streak, and lets Coach Simeon give you personalized health advice.
            </p>

            {/* Name */}
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1 uppercase tracking-wide">
                Your Name / Nickname *
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Simeon, Chinedu, Amina"
                className="w-full px-4 py-3 rounded-2xl border border-emerald-100 font-bold text-slate-900 focus:ring-2 focus:ring-emerald-500 bg-emerald-50/20 text-sm"
              />
            </div>

            {/* Optional Contact */}
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1 uppercase tracking-wide">
                WhatsApp or Email (Optional)
              </label>
              <input
                type="text"
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                placeholder="e.g. 08012345678 or name@gmail.com"
                className="w-full px-4 py-3 rounded-2xl border border-emerald-100 font-medium text-slate-900 focus:ring-2 focus:ring-emerald-500 bg-emerald-50/20 text-sm"
              />
            </div>

            {/* Fitness Goal */}
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-2 uppercase tracking-wide">
                Primary Goal to Learn from Simeon
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {goals.map((g) => {
                  const Icon = g.icon;
                  const isSelected = fitnessGoal === g.id;
                  return (
                    <div
                      key={g.id}
                      onClick={() => setFitnessGoal(g.id)}
                      className={`cursor-pointer p-3 rounded-2xl border transition-all ${
                        isSelected
                          ? 'border-emerald-500 bg-emerald-50 text-emerald-950 shadow-xs'
                          : 'border-slate-200 bg-white hover:border-emerald-200'
                      }`}
                    >
                      <div className="flex items-center space-x-2 mb-1">
                        <Icon className={`w-4 h-4 ${isSelected ? 'text-emerald-600' : 'text-slate-400'}`} />
                        <span className="text-xs font-bold">{g.label}</span>
                      </div>
                      <p className="text-[10px] text-slate-500 font-normal leading-tight">
                        {g.desc}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Fitness Level */}
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1.5 uppercase tracking-wide">
                Fitness Experience Level
              </label>
              <div className="grid grid-cols-3 gap-2">
                {(['Beginner', 'Intermediate', 'Advanced'] as const).map((lvl) => (
                  <button
                    type="button"
                    key={lvl}
                    onClick={() => setFitnessLevel(lvl)}
                    className={`py-2 px-1 text-xs font-bold rounded-xl border transition-all ${
                      fitnessLevel === lvl
                        ? 'bg-emerald-500 text-white border-emerald-500 shadow-xs'
                        : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    {lvl}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-4 rounded-2xl bg-orange-500 hover:bg-orange-600 text-white font-black text-sm uppercase tracking-wider transition-all shadow-md active:scale-98 cursor-pointer"
            >
              {currentProfile ? "Update Profile" : "Save & Start Training with Simeon"}
            </button>

            <div className="flex items-center justify-center space-x-1.5 text-[11px] text-slate-500 pt-1">
              <Sparkles className="w-3.5 h-3.5 text-orange-500" />
              <span>Auto-synced with Coach Simeon's athlete roster & GitHub monitor</span>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
