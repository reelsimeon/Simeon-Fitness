/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Header, TabId } from './components/Header';
import { DailyTipsView } from './components/DailyTipsView';
import { WorkoutRunner } from './components/WorkoutRunner';
import { EquipmentGuideView } from './components/EquipmentGuideView';
import { PremiumMembershipView } from './components/PremiumMembershipView';
import { DailyTracker } from './components/DailyTracker';
import { NigerianFoodGuide } from './components/NigerianFoodGuide';
import { HealthCalculator } from './components/HealthCalculator';
import { MachineTrackerView } from './components/MachineTrackerView';
import { BluetoothEyewearController } from './components/BluetoothEyewearController';
import { UnderArmourStoreView } from './components/UnderArmourStoreView';
import { GitHubAthleteMonitor } from './components/GitHubAthleteMonitor';
import { ShareModal } from './components/ShareModal';
import { SignUpModal } from './components/SignUpModal';
import { SocialContactBar } from './components/SocialContactBar';
import { MemberProfile } from './types';
import { 
  loadFavorites, 
  saveFavorites, 
  loadStreak, 
  loadTodayLog, 
  saveTodayLog,
  loadSoundPref,
  saveSoundPref,
  loadMemberProfile,
  saveMemberProfile,
  clearMemberProfile,
  loadSubscriptionMembership
} from './utils/storage';
import { Heart, Sparkles, Share2, UserCheck, Dumbbell, Crown, Glasses, Camera, ShoppingBag, Flame, BellRing } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabId>('tips');
  const [favorites, setFavorites] = useState<string[]>([]);
  const [streakCount, setStreakCount] = useState<number>(1);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [todayLog, setTodayLog] = useState(loadTodayLog());
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [isShareModalOpen, setIsShareModalOpen] = useState<boolean>(false);
  const [isSignUpModalOpen, setIsSignUpModalOpen] = useState<boolean>(false);
  const [memberProfile, setMemberProfile] = useState<MemberProfile | null>(null);
  const [hasActiveSubscription, setHasActiveSubscription] = useState<boolean>(false);

  // Initialize from LocalStorage
  useEffect(() => {
    setFavorites(loadFavorites());
    const streak = loadStreak();
    setStreakCount(streak.count);
    setSoundEnabled(loadSoundPref());
    setTodayLog(loadTodayLog());
    setMemberProfile(loadMemberProfile());
    const sub = loadSubscriptionMembership();
    setHasActiveSubscription(Boolean(sub?.isActive));
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handleSaveProfile = (profile: MemberProfile) => {
    saveMemberProfile(profile);
    setMemberProfile(profile);
    setIsSignUpModalOpen(false);
    showToast(`Welcome to Simeon's Squad, ${profile.name}! 🇳🇬 Let's train!`);
  };

  const handleClearProfile = () => {
    clearMemberProfile();
    setMemberProfile(null);
    setIsSignUpModalOpen(false);
    showToast('Logged out of member pass');
  };

  const handleToggleFavorite = (tipId: string) => {
    setFavorites((prev) => {
      let updated: string[];
      if (prev.includes(tipId)) {
        updated = prev.filter((id) => id !== tipId);
        showToast('Removed tip from bookmarks');
      } else {
        updated = [...prev, tipId];
        showToast('Saved tip to your bookmarks! 📌');
      }
      saveFavorites(updated);
      return updated;
    });
  };

  const handleToggleSound = () => {
    const newVal = !soundEnabled;
    setSoundEnabled(newVal);
    saveSoundPref(newVal);
  };

  const handleCompleteChallenge = () => {
    if (todayLog.completedChallengeToday) return;
    const updated = { ...todayLog, completedChallengeToday: true };
    setTodayLog(updated);
    saveTodayLog(updated);
    showToast('Daily challenge completed! Great consistency! 🎉');
  };

  const handleWorkoutComplete = (workoutName: string, durationMinutes: number) => {
    const updated = {
      ...todayLog,
      workoutCompleted: true,
      workoutName,
      activeMinutes: (todayLog.activeMinutes || 0) + durationMinutes
    };
    setTodayLog(updated);
    saveTodayLog(updated);
    const streak = loadStreak();
    setStreakCount(streak.count);
    showToast(`Workout "${workoutName}" logged to today's streak! 💪`);
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-orange-50/80 via-amber-50/40 to-orange-100/40 font-sans text-slate-900">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 px-4 py-2.5 rounded-2xl bg-slate-900 text-white text-xs sm:text-sm font-semibold shadow-2xl flex items-center space-x-2 animate-fade-in border border-orange-500/40">
          <Sparkles className="w-4 h-4 text-orange-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Main App Navigation Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        streakCount={streakCount}
        onOpenShare={() => setIsShareModalOpen(true)}
        onOpenSignUp={() => setIsSignUpModalOpen(true)}
        memberProfile={memberProfile}
        hasActiveSubscription={hasActiveSubscription}
      />

      {/* Main Page Greeting: Updated to "Wassup Squad" with Orange Athletic Theme */}
      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-6 pb-2">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center space-x-2 flex-wrap">
              <p className="text-orange-600 font-black uppercase tracking-wider text-xs sm:text-sm flex items-center">
                <Flame className="w-4 h-4 mr-1 fill-orange-500 text-orange-600" />
                {memberProfile ? `Wassup Squad, ${memberProfile.name}! • Simeon Fitness Pro` : 'Wassup Squad! • Simeon Fitness Nigeria'}
              </p>
              {memberProfile && (
                <span className="text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full bg-orange-100 text-orange-900 border border-orange-300">
                  {memberProfile.fitnessLevel}
                </span>
              )}
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 leading-tight">
              Your Daily <span className="text-orange-500">Glow-Up & Power</span>
            </h2>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3 flex-wrap">
            {/* Quick Access to Machine Tracker & Eyewear */}
            <button
              onClick={() => setActiveTab('machines')}
              className="flex items-center space-x-1.5 px-3 py-2.5 rounded-2xl bg-orange-500 hover:bg-orange-600 text-white font-black text-xs uppercase tracking-wider transition-all shadow-md shadow-orange-500/25 active:scale-95 cursor-pointer"
              title="Open AI Gym Machine Tracker"
            >
              <Camera className="w-3.5 h-3.5" />
              <span>Scan Machine</span>
            </button>

            <button
              onClick={() => setActiveTab('audio_glasses')}
              className="flex items-center space-x-1.5 px-3 py-2.5 rounded-2xl bg-slate-900 hover:bg-black text-orange-300 font-black text-xs uppercase tracking-wider transition-all shadow-md active:scale-95 cursor-pointer border border-orange-400/30"
              title="Connect Smart Glasses & Workout Music"
            >
              <Glasses className="w-3.5 h-3.5 text-orange-400" />
              <span>Eyewear Audio</span>
            </button>

            <button
              onClick={() => setActiveTab('github_monitor')}
              className="flex items-center space-x-1.5 px-3 py-2.5 rounded-2xl bg-orange-600 hover:bg-orange-700 text-white font-black text-xs uppercase tracking-wider transition-all shadow-md active:scale-95 cursor-pointer border border-orange-500"
              title="Monitor Athlete Registrations & GitHub Issues"
            >
              <BellRing className="w-3.5 h-3.5 text-amber-200 animate-pulse" />
              <span>GitHub Monitor</span>
            </button>

            <div className="bg-white p-2.5 sm:p-3.5 rounded-2xl shadow-sm border border-orange-200 flex flex-col items-center min-w-[95px] sm:min-w-[110px]">
              <span className="text-lg sm:text-xl font-black text-orange-600">
                {todayLog.waterGlasses * 250 >= 1000 ? `${(todayLog.waterGlasses * 0.25).toFixed(1)}L` : `${todayLog.waterGlasses * 250}ml`}
              </span>
              <span className="text-[9px] uppercase font-bold text-slate-400">Water Drank</span>
            </div>

            <div className="bg-gradient-to-r from-orange-500 to-amber-500 p-2.5 sm:p-3.5 rounded-2xl shadow-md flex flex-col items-center min-w-[95px] sm:min-w-[110px] text-white">
              <span className="text-lg sm:text-xl font-black">
                {todayLog.workoutCompleted ? '100%' : todayLog.completedChallengeToday ? '75%' : todayLog.waterGlasses >= 4 ? '50%' : '25%'}
              </span>
              <span className="text-[9px] uppercase font-bold opacity-90">Goal Met</span>
            </div>
          </div>
        </div>
      </div>

      {/* Active Tab View */}
      <main className="flex-1 pb-16">
        {activeTab === 'tips' && (
          <DailyTipsView
            favorites={favorites}
            onToggleFavorite={handleToggleFavorite}
            completedChallengeToday={todayLog.completedChallengeToday}
            onCompleteChallenge={handleCompleteChallenge}
          />
        )}

        {activeTab === 'github_monitor' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <GitHubAthleteMonitor
              onToast={showToast}
            />
          </div>
        )}

        {activeTab === 'machines' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <MachineTrackerView
              onToast={showToast}
              onWorkoutLogged={handleWorkoutComplete}
            />
          </div>
        )}

        {activeTab === 'audio_glasses' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <BluetoothEyewearController
              onToast={showToast}
            />
          </div>
        )}

        {activeTab === 'under_armour' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <UnderArmourStoreView
              onToast={showToast}
            />
          </div>
        )}

        {activeTab === 'workouts' && (
          <WorkoutRunner
            onWorkoutComplete={handleWorkoutComplete}
            soundEnabled={soundEnabled}
            onToggleSound={handleToggleSound}
          />
        )}

        {activeTab === 'equipment' && (
          <EquipmentGuideView
            onStartWorkoutTab={() => setActiveTab('workouts')}
          />
        )}

        {activeTab === 'premium' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <PremiumMembershipView
              memberProfile={memberProfile}
              onToast={showToast}
              onNavigateToWorkout={() => setActiveTab('workouts')}
              onSubscriptionChange={(sub) => setHasActiveSubscription(Boolean(sub?.isActive))}
            />
          </div>
        )}

        {activeTab === 'tracker' && (
          <DailyTracker
            onStreakUpdate={setStreakCount}
          />
        )}

        {activeTab === 'food' && (
          <NigerianFoodGuide />
        )}

        {activeTab === 'calculator' && (
          <HealthCalculator />
        )}
      </main>

      {/* Social Media & Direct Contact Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-4">
        <SocialContactBar onToast={showToast} />
      </div>

      {/* Share Modal */}
      <ShareModal
        isOpen={isShareModalOpen}
        onClose={() => setIsShareModalOpen(false)}
        onOpenSignUp={() => setIsSignUpModalOpen(true)}
      />

      {/* Optional Sign Up / Profile Modal */}
      <SignUpModal
        isOpen={isSignUpModalOpen}
        onClose={() => setIsSignUpModalOpen(false)}
        currentProfile={memberProfile}
        onSaveProfile={handleSaveProfile}
        onClearProfile={handleClearProfile}
      />

      {/* Footer with Orange Athletic Brand Details */}
      <footer className="mt-auto border-t border-orange-200 bg-white py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-2 text-xs font-bold text-slate-400 uppercase tracking-tight">
            <span>&copy; {new Date().getFullYear()} SIMEON FITNESS NIGERIA</span>
            <span>•</span>
            <span className="text-orange-600">FITNESS MODEL BRAND</span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsShareModalOpen(true)}
              className="flex items-center space-x-1 font-bold text-xs text-orange-800 bg-orange-50 hover:bg-orange-100 px-3 py-1.5 rounded-xl border border-orange-200 transition-colors cursor-pointer"
            >
              <Share2 className="w-3.5 h-3.5 mr-1 text-orange-600" />
              <span>Share with Squad</span>
            </button>

            <div className="flex items-center space-x-1 font-medium text-xs text-slate-500">
              <span>Made for Simeon Squad Vitality</span>
              <Heart className="w-3.5 h-3.5 text-orange-500 fill-orange-500 inline ml-1" />
            </div>

            <div className="flex gap-2">
              <div className="w-2.5 h-2.5 rounded-full bg-orange-500"></div>
              <div className="w-2.5 h-2.5 rounded-full bg-amber-400"></div>
              <div className="w-2.5 h-2.5 rounded-full bg-orange-200"></div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

