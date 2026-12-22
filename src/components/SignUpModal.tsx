import { useState, useEffect, FormEvent } from 'react';
import { 
  Target, 
  Sparkles, 
  Flame, 
  Dumbbell, 
  Heart, 
  Zap, 
  LogOut,
  Edit3,
  Volume2,
  BellRing,
  CheckCircle2,
  Calendar
} from 'lucide-react';
import { MemberProfile } from '../types';
import appIconImg from '../assets/images/simeon_fitness_icon_1788605387289.jpg';
import { bluetoothAudio } from '../utils/bluetoothAudioService';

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
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [aiWelcomeData, setAiWelcomeData] = useState<{
    headline: string;
    greeting: string;
    personalMessage: string;
    customWorkoutFocus: string;
    dailyTipSchedule: string;
  } | null>(null);
  const [welcomeEmailStatus, setWelcomeEmailStatus] = useState<{
    success: boolean;
    recipient?: string;
    simulated?: boolean;
  } | null>(null);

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
    setAiWelcomeData(null);
    setWelcomeEmailStatus(null);
  }, [currentProfile, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    setIsSubmitting(true);
    const profile: MemberProfile = {
      name: name.trim(),
      contact: contact.trim() || undefined,
      fitnessGoal,
      fitnessLevel,
      joinedAt: currentProfile?.joinedAt || new Date().toISOString()
    };

    onSaveProfile(profile);

    try {
      // Sync registration with server, trigger AI welcome notification, and post GitHub alert
      const res = await fetch('/api/athletes/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: profile.name,
          contact: profile.contact,
          fitnessGoal: profile.fitnessGoal,
          fitnessLevel: profile.fitnessLevel,
          joinedAt: profile.joinedAt,
          notes: `Registered via native mobile member pass modal`
        })
      });

      if (res.ok) {
        const data = await res.json();
        if (data.welcomeNotification) {
          setAiWelcomeData(data.welcomeNotification);
          // Play audio greeting via bluetooth service
          if (data.welcomeNotification.greeting) {
            bluetoothAudio.speakInEyewear(data.welcomeNotification.greeting);
          }
        }
        if (data.welcomeEmailResult) {
          setWelcomeEmailStatus({
            success: data.welcomeEmailResult.success,
            recipient: data.welcomeEmailResult.recipient || profile.contact,
            simulated: data.welcomeEmailResult.simulated
          });
        }
      }
    } catch (err) {
      console.error('Error syncing registration to server:', err);
    } finally {
      setIsSubmitting(false);
      setIsEditing(false);
    }
  };

  const handleSpeakWelcome = () => {
    if (!aiWelcomeData) return;
    const speechText = `${aiWelcomeData.greeting}. ${aiWelcomeData.personalMessage}. Focus: ${aiWelcomeData.customWorkoutFocus}`;
    bluetoothAudio.speakInEyewear(speechText);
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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs animate-fade-in">
      <div className="max-w-lg w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 rounded-[36px] bg-white border border-orange-200 shadow-2xl space-y-6">
        
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 rounded-2xl overflow-hidden shadow-md border border-orange-300">
              <img
                src={appIconImg}
                alt="Simeon Fitness"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <h3 className="text-xl font-black text-slate-900 leading-tight">
                {currentProfile && !isEditing ? "Simeon's Athlete Pass" : "Join Simeon's Squad"}
              </h3>
              <span className="text-xs text-orange-600 font-bold">
                Welcome Email &amp; Twice-Daily Fitness Tips
              </span>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center font-bold text-sm cursor-pointer"
          >
            ✕
          </button>
        </div>

        {/* AI WELCOME NOTIFICATION BANNER (When generated upon registration) */}
        {aiWelcomeData && (
          <div className="p-5 rounded-3xl bg-gradient-to-br from-slate-950 via-slate-900 to-orange-950 text-white border border-orange-500/40 shadow-xl space-y-3 animate-scale-up">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full bg-orange-500 text-white flex items-center">
                <Sparkles className="w-3 h-3 mr-1" />
                AI Welcome Notification Dispatched
              </span>
              <button
                onClick={handleSpeakWelcome}
                className="p-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-amber-300 transition-colors flex items-center space-x-1 cursor-pointer"
                title="Hear Coach Simeon's greeting"
              >
                <Volume2 className="w-3.5 h-3.5" />
                <span className="text-[10px] font-bold">Listen</span>
              </button>
            </div>

            <div>
              <h4 className="text-base font-black text-amber-300 leading-snug">
                {aiWelcomeData.headline}
              </h4>
              <p className="text-xs text-slate-200 mt-1 leading-relaxed font-normal">
                {aiWelcomeData.personalMessage}
              </p>
            </div>

            <div className="p-3 rounded-2xl bg-white/5 border border-white/10 space-y-1.5 text-xs">
              <div className="flex items-center justify-between text-slate-300">
                <span className="font-bold text-orange-400">Custom Training Focus:</span>
                <span className="font-semibold text-white">{aiWelcomeData.customWorkoutFocus}</span>
              </div>
              <div className="flex items-center justify-between text-slate-300">
                <span className="font-bold text-amber-400">Daily Tip Broadcast:</span>
                <span className="font-semibold text-white">{aiWelcomeData.dailyTipSchedule}</span>
              </div>
            </div>

            <div className="flex items-center space-x-2 text-[11px] text-orange-300 pt-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <span>Automated fitness tips are delivered twice daily (morning &amp; evening) to your {contact.includes('@') ? 'email inbox' : 'saved contact'}!</span>
            </div>

            {welcomeEmailStatus && (
              <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-start space-x-2 text-xs text-emerald-300">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold text-emerald-200">
                    Welcome Email Sent
                  </div>
                  <div className="text-[11px] text-emerald-300/90 mt-0.5">
                    Sent to <strong>{welcomeEmailStatus.recipient}</strong>. You are now enrolled for twice-daily fitness tips (06:00 morning &amp; 18:00 evening).
                    {welcomeEmailStatus.simulated && (
                      <span className="ml-1 text-[10px] text-amber-300 font-mono bg-amber-950/60 px-1.5 py-0.5 rounded">
                        (Preview Mode — configure Gmail credentials for inbox delivery)
                      </span>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Existing Member Profile Card */}
        {currentProfile && !isEditing ? (
          <div className="space-y-6">
            <div className="p-6 rounded-[28px] bg-gradient-to-br from-orange-600 to-amber-600 text-white shadow-lg space-y-4 relative overflow-hidden">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full bg-black/20 text-white border border-white/20">
                  Official Squad Member 🇳🇬
                </span>
                <span className="text-xs font-bold text-orange-100">
                  Level: {currentProfile.fitnessLevel}
                </span>
              </div>

              <div>
                <h4 className="text-2xl font-black">{currentProfile.name}</h4>
                <p className="text-xs text-orange-100 font-medium">
                  Goal: {goals.find(g => g.id === currentProfile.fitnessGoal)?.label}
                </p>
                {currentProfile.contact && (
                  <p className="text-[11px] text-orange-200 mt-0.5">
                    Contact: {currentProfile.contact}
                  </p>
                )}
              </div>

              <div className="pt-2 border-t border-white/20 flex items-center justify-between text-xs font-semibold text-orange-100">
                <span>Simeon Fitness Athlete</span>
                <span className="flex items-center">
                  <BellRing className="w-3.5 h-3.5 mr-1" />
                  Daily AI Tips Active
                </span>
              </div>
            </div>

            {/* Coach Simeon's Custom Plan For This Member */}
            <div className="p-5 rounded-2xl bg-orange-50 border border-orange-200 space-y-3">
              <h4 className="text-xs font-black uppercase tracking-wider text-orange-950 flex items-center">
                <Sparkles className="w-4 h-4 mr-1.5 text-orange-600" />
                Coach Simeon's Plan for {currentProfile.name}
              </h4>
              <p className="text-xs text-slate-700 leading-relaxed font-normal">
                {goalAdvice[currentProfile.fitnessGoal]?.advice}
              </p>
              <div className="pt-2 border-t border-orange-200 flex items-center justify-between text-xs">
                <span className="font-bold text-orange-900">Suggested Routine:</span>
                <span className="font-extrabold text-orange-600">
                  {goalAdvice[currentProfile.fitnessGoal]?.workoutRec}
                </span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3">
              <button
                onClick={() => setIsEditing(true)}
                className="flex-1 flex items-center justify-center px-4 py-3 rounded-2xl bg-white hover:bg-slate-50 text-slate-800 font-bold text-xs uppercase tracking-wider border border-slate-200 shadow-xs cursor-pointer"
              >
                <Edit3 className="w-4 h-4 mr-1.5" />
                Edit Profile
              </button>
              <button
                onClick={onClearProfile}
                className="flex items-center justify-center px-4 py-3 rounded-2xl bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold text-xs transition-colors cursor-pointer"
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
              Sign up with your name and email address to automatically receive your Simeon Fitness welcome email plus fitness tips delivered twice a day (morning &amp; evening).
            </p>

            {/* Name */}
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1 uppercase tracking-wide">
                Your Full Name / Nickname *
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Coach Simeon, Chinedu, Amina"
                className="w-full px-4 py-3 rounded-2xl border border-orange-200 font-bold text-slate-900 focus:ring-2 focus:ring-orange-500 bg-orange-50/20 text-sm"
              />
            </div>

            {/* Contact (Phone or Email) */}
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1 uppercase tracking-wide">
                WhatsApp Phone Number or Email *
              </label>
              <input
                type="text"
                required
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                placeholder="e.g. 08012345678 or athlete@gmail.com"
                className="w-full px-4 py-3 rounded-2xl border border-orange-200 font-medium text-slate-900 focus:ring-2 focus:ring-orange-500 bg-orange-50/20 text-sm"
              />
              <span className="text-[10px] text-slate-400 mt-1 block">
                Enter your email to automatically receive your welcome email and twice-daily coaching tips.
              </span>
            </div>

            {/* Fitness Goal */}
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-2 uppercase tracking-wide">
                Primary Fitness Goal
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
                          ? 'border-orange-500 bg-orange-50 text-orange-950 shadow-xs'
                          : 'border-slate-200 bg-white hover:border-orange-200'
                      }`}
                    >
                      <div className="flex items-center space-x-2 mb-1">
                        <Icon className={`w-4 h-4 ${isSelected ? 'text-orange-600' : 'text-slate-400'}`} />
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
                    className={`py-2 px-1 text-xs font-bold rounded-xl border transition-all cursor-pointer ${
                      fitnessLevel === lvl
                        ? 'bg-orange-500 text-white border-orange-500 shadow-xs'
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
              disabled={isSubmitting}
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-black text-sm uppercase tracking-wider transition-all shadow-md active:scale-98 cursor-pointer disabled:opacity-50"
            >
              {isSubmitting ? "Generating AI Welcome & Syncing..." : (currentProfile ? "Update Profile" : "Register & Receive AI Welcome")}
            </button>

            <div className="flex items-center justify-center space-x-1.5 text-[11px] text-slate-500 pt-1">
              <Sparkles className="w-3.5 h-3.5 text-orange-500" />
              <span>Automatic welcome email • Twice-daily fitness tips (morning &amp; evening)</span>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
