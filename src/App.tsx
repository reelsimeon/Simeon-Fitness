/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { TabId } from './components/Header';
import { DailyTipsView } from './components/DailyTipsView';
import { WorkoutRunner } from './components/WorkoutRunner';
import { EquipmentGuideView } from './components/EquipmentGuideView';
import { PremiumMembershipView } from './components/PremiumMembershipView';
import { DailyTracker } from './components/DailyTracker';
import { NigerianFoodGuide } from './components/NigerianFoodGuide';
import { HealthCalculator } from './components/HealthCalculator';
import { MachineTrackerView } from './components/MachineTrackerView';
import { BluetoothEyewearController } from './components/BluetoothEyewearController';
import { SimeonFitnessStoreView } from './components/SimeonFitnessStoreView';
import { GitHubAthleteMonitor } from './components/GitHubAthleteMonitor';
import { ErrorBoundary } from './components/ErrorBoundary';
import { MobileDeviceFrame } from './components/MobileDeviceFrame';
import { MobileAppHeader } from './components/MobileAppHeader';
import { MobileBottomNav } from './components/MobileBottomNav';
import { ShareModal } from './components/ShareModal';
import { SignUpModal } from './components/SignUpModal';
import { SocialContactBar } from './components/SocialContactBar';
import { AnimatedSimeonRibbon } from './components/AnimatedSimeonRibbon';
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
import { Heart, Sparkles, Dumbbell, Glasses, Camera, ShoppingBag, BellRing } from 'lucide-react';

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
    <MobileDeviceFrame activeTabTitle={activeTab}>
      {/* Liquid Glass Toast Notification */}
      {toastMessage && (
        <div className="fixed top-14 left-4 right-4 z-50 px-4 py-2.5 rounded-2xl liquid-glass-dark text-white text-xs font-semibold flex items-center space-x-2">
          <Sparkles className="w-4 h-4 text-orange-400 shrink-0" />
          <span className="truncate">{toastMessage}</span>
        </div>
      )}

      {/* 2026 Liquid Glass Mobile App Header */}
      <MobileAppHeader
        memberProfile={memberProfile}
        streakCount={streakCount}
        hasActiveSubscription={hasActiveSubscription}
        onOpenShare={() => setIsShareModalOpen(true)}
        onOpenSignUp={() => setIsSignUpModalOpen(true)}
        setActiveTab={setActiveTab}
      />

      {/* Persistent Animated SIMEON FITNESS Passing Ribbon (Clears Wassup Squad / VIP / 1d & Maintains Contact Across All Interfaces) */}
      <AnimatedSimeonRibbon
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onToast={showToast}
      />

      {/* Quick App Shortcut Chips */}
      <div className="px-3.5 sm:px-4 pt-1 pb-1">
        <div className="flex items-center space-x-1.5 overflow-x-auto scrollbar-none py-1.5">
          <button
            onClick={() => setActiveTab('equipment')}
            className={`flex items-center space-x-1 px-3 min-h-[38px] rounded-2xl text-[11px] font-black uppercase tracking-wider transition-all shrink-0 cursor-pointer active:scale-95 whitespace-nowrap ${
              activeTab === 'equipment'
                ? 'bg-orange-600 text-white shadow-sm'
                : 'liquid-glass text-slate-800 hover:bg-white'
            }`}
          >
            <Dumbbell className="w-3.5 h-3.5 text-orange-500" />
            <span>Model Video Guides</span>
          </button>

          <button
            onClick={() => setActiveTab('machines')}
            className={`flex items-center space-x-1 px-3 min-h-[38px] rounded-2xl text-[11px] font-black uppercase tracking-wider transition-all shrink-0 cursor-pointer active:scale-95 whitespace-nowrap ${
              activeTab === 'machines'
                ? 'bg-orange-600 text-white shadow-sm'
                : 'liquid-glass text-slate-800 hover:bg-white'
            }`}
          >
            <Camera className="w-3.5 h-3.5 text-orange-500" />
            <span>Scan Machine</span>
          </button>

          <button
            onClick={() => setActiveTab('audio_glasses')}
            className={`flex items-center space-x-1 px-3 min-h-[38px] rounded-2xl text-[11px] font-black uppercase tracking-wider transition-all shrink-0 cursor-pointer active:scale-95 whitespace-nowrap ${
              activeTab === 'audio_glasses'
                ? 'bg-slate-900 text-orange-300 shadow-sm'
                : 'liquid-glass text-slate-800 hover:bg-white'
            }`}
          >
            <Glasses className="w-3.5 h-3.5 text-orange-500" />
            <span>Eyewear Audio</span>
          </button>

          <button
            onClick={() => setActiveTab('under_armour')}
            className={`flex items-center space-x-1 px-3 min-h-[38px] rounded-2xl text-[11px] font-black uppercase tracking-wider transition-all shrink-0 cursor-pointer active:scale-95 whitespace-nowrap ${
              activeTab === 'under_armour'
                ? 'bg-orange-600 text-white shadow-sm'
                : 'liquid-glass text-slate-800 hover:bg-white'
            }`}
          >
            <ShoppingBag className="w-3.5 h-3.5 text-orange-600" />
            <span>SF Store</span>
          </button>

          <button
            onClick={() => setActiveTab('github_monitor')}
            className={`flex items-center space-x-1 px-3 min-h-[38px] rounded-2xl text-[11px] font-black uppercase tracking-wider transition-all shrink-0 cursor-pointer active:scale-95 whitespace-nowrap ${
              activeTab === 'github_monitor'
                ? 'bg-slate-900 text-amber-300 shadow-sm'
                : 'liquid-glass text-slate-800 hover:bg-white'
            }`}
          >
            <BellRing className="w-3.5 h-3.5 text-orange-500" />
            <span>Athlete Monitor</span>
          </button>
        </div>
      </div>

      {/* Active Tab View */}
      <main className="flex-1 px-3.5 sm:px-4 py-2 pb-24">
        {activeTab === 'tips' && (
          <DailyTipsView
            favorites={favorites}
            onToggleFavorite={handleToggleFavorite}
            completedChallengeToday={todayLog.completedChallengeToday}
            onCompleteChallenge={handleCompleteChallenge}
          />
        )}

        {activeTab === 'github_monitor' && (
          <ErrorBoundary fallbackTitle="GitHub Monitor & AI Dispatch">
            <GitHubAthleteMonitor
              onToast={showToast}
              currentProfile={memberProfile}
            />
          </ErrorBoundary>
        )}

        {activeTab === 'machines' && (
          <MachineTrackerView
            onToast={showToast}
            onWorkoutLogged={handleWorkoutComplete}
          />
        )}

        {activeTab === 'audio_glasses' && (
          <BluetoothEyewearController
            onToast={showToast}
          />
        )}

        {activeTab === 'under_armour' && (
          <SimeonFitnessStoreView
            onToast={showToast}
          />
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
          <PremiumMembershipView
            memberProfile={memberProfile}
            onToast={showToast}
            onNavigateToWorkout={() => setActiveTab('workouts')}
            onSubscriptionChange={(sub) => setHasActiveSubscription(Boolean(sub?.isActive))}
          />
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

        {/* Social Media & Direct Contact Bar */}
        <div className="pt-6 pb-2">
          <SocialContactBar onToast={showToast} />
        </div>

        {/* Mobile Brand Footer */}
        <div className="pt-4 pb-8 text-center border-t border-orange-200/60 mt-4 space-y-1">
          <p className="text-[11px] font-black uppercase tracking-wider text-slate-600">
            SIMEON FITNESS NIGERIA • FITNESS MODEL
          </p>
          <p className="text-[10px] text-slate-600 flex items-center justify-center">
            Made with <Heart className="w-3 h-3 text-orange-500 fill-orange-500 inline mx-1" /> for Simeon Squad Vitality
          </p>
        </div>
      </main>

      {/* Native Mobile Bottom Navigation Bar */}
      <MobileBottomNav
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        streakCount={streakCount}
        hasActiveSubscription={hasActiveSubscription}
      />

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
    </MobileDeviceFrame>
  );
}
