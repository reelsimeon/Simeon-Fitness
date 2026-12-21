import { DailyLog, MemberProfile, SubscriberMembership, VIPWelcomePack, AIVipTip } from '../types';

const FAVORITES_KEY = 'simeon_fitness_favorites_v1';
const DAILY_LOGS_KEY = 'simeon_fitness_daily_logs_v1';
const STREAK_KEY = 'simeon_fitness_streak_v1';
const SOUND_ENABLED_KEY = 'simeon_fitness_sound_pref_v1';
const MEMBER_PROFILE_KEY = 'simeon_fitness_member_profile_v1';
const SUBSCRIPTION_MEMBERSHIP_KEY = 'simeon_fitness_subscriber_membership_v1';
const VIP_WELCOME_PACK_KEY = 'simeon_fitness_vip_welcome_pack_v1';
const AI_VIP_TIPS_ARCHIVE_KEY = 'simeon_fitness_ai_vip_tips_archive_v1';
const COMPLETED_GUIDE_EXERCISES_KEY = 'simeon_fitness_completed_guide_exercises_v1';

export function getTodayDateString(): string {
  const d = new Date();
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function loadFavorites(): string[] {
  try {
    const raw = localStorage.getItem(FAVORITES_KEY);
    return raw ? JSON.parse(raw) : ['tip-1', 'tip-2', 'tip-6'];
  } catch {
    return ['tip-1', 'tip-2', 'tip-6'];
  }
}

export function saveFavorites(favorites: string[]): void {
  try {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
  } catch (e) {
    console.error('Failed to save favorites', e);
  }
}

export function loadTodayLog(): DailyLog {
  const today = getTodayDateString();
  const defaultLog: DailyLog = {
    date: today,
    waterGlasses: 0,
    waterTarget: 10, // 10 glasses = 2.5L
    workoutCompleted: false,
    workoutName: '',
    activeMinutes: 0,
    stepsCount: 0,
    energyLevel: 'Moderate',
    completedChallengeToday: false,
    notes: ''
  };

  try {
    const raw = localStorage.getItem(DAILY_LOGS_KEY);
    if (!raw) return defaultLog;
    const allLogs: Record<string, DailyLog> = JSON.parse(raw);
    return allLogs[today] || defaultLog;
  } catch {
    return defaultLog;
  }
}

export function saveTodayLog(log: DailyLog): void {
  try {
    const today = getTodayDateString();
    const raw = localStorage.getItem(DAILY_LOGS_KEY);
    const allLogs: Record<string, DailyLog> = raw ? JSON.parse(raw) : {};
    allLogs[today] = { ...log, date: today };
    localStorage.setItem(DAILY_LOGS_KEY, JSON.stringify(allLogs));

    // Update streak if active
    if (log.workoutCompleted || log.waterGlasses >= 6 || log.completedChallengeToday) {
      updateStreak();
    }
  } catch (e) {
    console.error('Failed to save log', e);
  }
}

export function loadStreak(): { count: number; lastDate: string } {
  try {
    const raw = localStorage.getItem(STREAK_KEY);
    if (!raw) return { count: 1, lastDate: getTodayDateString() };
    return JSON.parse(raw);
  } catch {
    return { count: 1, lastDate: getTodayDateString() };
  }
}

export function updateStreak(): number {
  try {
    const today = getTodayDateString();
    const streak = loadStreak();

    if (streak.lastDate === today) {
      return streak.count;
    }

    const last = new Date(streak.lastDate);
    const curr = new Date(today);
    const diffDays = Math.round((curr.getTime() - last.getTime()) / (1000 * 3600 * 24));

    let newCount = streak.count;
    if (diffDays === 1) {
      newCount += 1;
    } else if (diffDays > 1) {
      newCount = 1;
    }

    localStorage.setItem(STREAK_KEY, JSON.stringify({ count: newCount, lastDate: today }));
    return newCount;
  } catch {
    return 1;
  }
}

export function loadSoundPref(): boolean {
  try {
    const raw = localStorage.getItem(SOUND_ENABLED_KEY);
    return raw === null ? true : raw === 'true';
  } catch {
    return true;
  }
}

export function saveSoundPref(enabled: boolean): void {
  try {
    localStorage.setItem(SOUND_ENABLED_KEY, String(enabled));
  } catch (e) {
    console.error('Failed to save sound pref', e);
  }
}

export function loadMemberProfile(): MemberProfile | null {
  try {
    const raw = localStorage.getItem(MEMBER_PROFILE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function saveMemberProfile(profile: MemberProfile): void {
  try {
    localStorage.setItem(MEMBER_PROFILE_KEY, JSON.stringify(profile));
  } catch (e) {
    console.error('Failed to save member profile', e);
  }
}

export function clearMemberProfile(): void {
  try {
    localStorage.removeItem(MEMBER_PROFILE_KEY);
  } catch (e) {
    console.error('Failed to clear member profile', e);
  }
}

export function loadSubscriptionMembership(): SubscriberMembership | null {
  try {
    const raw = localStorage.getItem(SUBSCRIPTION_MEMBERSHIP_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function saveSubscriptionMembership(membership: SubscriberMembership): void {
  try {
    localStorage.setItem(SUBSCRIPTION_MEMBERSHIP_KEY, JSON.stringify(membership));
  } catch (e) {
    console.error('Failed to save subscription', e);
  }
}

export function clearSubscriptionMembership(): void {
  try {
    localStorage.removeItem(SUBSCRIPTION_MEMBERSHIP_KEY);
  } catch (e) {
    console.error('Failed to clear subscription', e);
  }
}

export function loadVipWelcomePack(): VIPWelcomePack | null {
  try {
    const raw = localStorage.getItem(VIP_WELCOME_PACK_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function saveVipWelcomePack(pack: VIPWelcomePack): void {
  try {
    localStorage.setItem(VIP_WELCOME_PACK_KEY, JSON.stringify(pack));
  } catch (e) {
    console.error('Failed to save welcome pack', e);
  }
}

export function loadAITipsArchive(): AIVipTip[] {
  try {
    const raw = localStorage.getItem(AI_VIP_TIPS_ARCHIVE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveAITipToArchive(tip: AIVipTip): void {
  try {
    const existing = loadAITipsArchive();
    const updated = [tip, ...existing.filter(t => t.id !== tip.id)].slice(0, 30);
    localStorage.setItem(AI_VIP_TIPS_ARCHIVE_KEY, JSON.stringify(updated));
  } catch (e) {
    console.error('Failed to save AI tip', e);
  }
}

export function loadCompletedGuideExercises(): string[] {
  try {
    const raw = localStorage.getItem(COMPLETED_GUIDE_EXERCISES_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function toggleCompletedGuideExercise(exerciseId: string): string[] {
  try {
    const existing = loadCompletedGuideExercises();
    const updated = existing.includes(exerciseId)
      ? existing.filter((id) => id !== exerciseId)
      : [...existing, exerciseId];
    localStorage.setItem(COMPLETED_GUIDE_EXERCISES_KEY, JSON.stringify(updated));
    return updated;
  } catch (e) {
    console.error('Failed to save completed exercise', e);
    return [];
  }
}
