import {
  Share2,
  User,
  BellRing
} from 'lucide-react';
import appIconImg from '../assets/images/simeon_fitness_icon_1788605387289.jpg';
import { MemberProfile } from '../types';
import { TabId } from './Header';

interface MobileAppHeaderProps {
  memberProfile: MemberProfile | null;
  streakCount?: number;
  hasActiveSubscription?: boolean;
  onOpenShare: () => void;
  onOpenSignUp: () => void;
  setActiveTab: (tab: TabId) => void;
}

export function MobileAppHeader({
  memberProfile,
  onOpenShare,
  onOpenSignUp,
  setActiveTab
}: MobileAppHeaderProps) {
  return (
    <header className="sticky top-0 z-30 bg-white/70 backdrop-blur-2xl border-b border-white/85 px-3.5 py-2 shadow-[0_6px_24px_-12px_rgba(15,23,42,0.12)]">
      <div className="flex items-center justify-between gap-2 min-h-[44px]">
        {/* Brand Crest */}
        <button
          type="button"
          onClick={() => setActiveTab('tips')}
          className="flex items-center space-x-2.5 min-w-0 text-left cursor-pointer group"
        >
          <div className="w-9 h-9 rounded-2xl overflow-hidden border border-white shadow-sm ring-1 ring-orange-400/50 shrink-0 transition-transform group-hover:scale-105">
            <img
              src={appIconImg}
              alt="Simeon Fitness Crest"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="min-w-0">
            <p className="text-xs sm:text-sm font-black font-brand-kinetic text-slate-900 tracking-tight leading-none whitespace-nowrap">
              SIMEON <span className="text-orange-600">FITNESS</span>
            </p>
            <span className="text-[9px] font-bold uppercase tracking-widest text-slate-500 block mt-0.5 whitespace-nowrap">
              Official Athletic OS
            </span>
          </div>
        </button>

        {/* Clean Utility Actions (VIP, 1d, and Wassup Squad badges cleared) */}
        <div className="flex items-center space-x-1.5 shrink-0">
          <button
            type="button"
            onClick={() => setActiveTab('github_monitor')}
            className="w-10 h-10 rounded-2xl bg-white/75 hover:bg-white text-orange-600 border border-white shadow-xs flex items-center justify-center transition-all active:scale-95 cursor-pointer"
            title="Athlete Monitor"
          >
            <BellRing className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={onOpenShare}
            className="w-10 h-10 rounded-2xl bg-white/75 hover:bg-white text-slate-700 border border-white shadow-xs flex items-center justify-center transition-all active:scale-95 cursor-pointer"
            title="Share app"
          >
            <Share2 className="w-4 h-4 text-orange-600" />
          </button>

          <button
            type="button"
            onClick={onOpenSignUp}
            className={`w-10 h-10 rounded-2xl flex items-center justify-center font-black text-xs transition-all active:scale-95 cursor-pointer border shadow-xs ${
              memberProfile
                ? 'bg-orange-600 text-white border-orange-400'
                : 'bg-white/75 text-slate-700 border-white hover:bg-white'
            }`}
            title={memberProfile ? `Pass: ${memberProfile.name}` : 'Member Account'}
          >
            {memberProfile ? memberProfile.name.charAt(0).toUpperCase() : <User className="w-4 h-4" />}
          </button>
        </div>
      </div>
    </header>
  );
}
