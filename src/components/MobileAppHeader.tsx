import { 
  Flame, 
  Share2, 
  Crown, 
  User, 
  BellRing,
  Sparkles
} from 'lucide-react';
import appIconImg from '../assets/images/simeon_fitness_icon_1788605387289.jpg';
import { MemberProfile } from '../types';
import { TabId } from './Header';

interface MobileAppHeaderProps {
  memberProfile: MemberProfile | null;
  streakCount: number;
  hasActiveSubscription: boolean;
  onOpenShare: () => void;
  onOpenSignUp: () => void;
  setActiveTab: (tab: TabId) => void;
}

export function MobileAppHeader({
  memberProfile,
  streakCount,
  hasActiveSubscription,
  onOpenShare,
  onOpenSignUp,
  setActiveTab
}: MobileAppHeaderProps) {
  return (
    <header className="sticky top-0 z-30 bg-gradient-to-r from-orange-50/95 via-white/95 to-amber-50/95 backdrop-blur-md border-b-2 border-orange-300 px-4 py-3 shadow-sm">
      <div className="flex items-center justify-between">
        {/* Brand & Coach Greeting */}
        <div 
          className="flex items-center space-x-2.5 cursor-pointer"
          onClick={() => setActiveTab('tips')}
        >
          <div className="relative w-10 h-10 rounded-2xl overflow-hidden shadow-sm border border-orange-300 ring-2 ring-orange-500/40 shrink-0">
            <img
              src={appIconImg}
              alt="Simeon Fitness Icon"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <div className="flex items-center space-x-1.5">
              <span className="text-[10px] font-black uppercase tracking-wider text-orange-600 flex items-center">
                <Flame className="w-3.5 h-3.5 mr-0.5 fill-orange-500 text-orange-600" />
                {memberProfile ? `Wassup, ${memberProfile.name.split(' ')[0]}!` : 'Wassup Squad!'}
              </span>
              {memberProfile && (
                <span className="text-[9px] font-black uppercase px-1.5 py-0.2 rounded-full bg-orange-100 text-orange-950 border border-orange-300">
                  {memberProfile.fitnessLevel}
                </span>
              )}
            </div>
            <h1 className="text-sm font-black text-slate-900 tracking-tight leading-none mt-0.5">
              Simeon Fitness <span className="text-white text-[10px] uppercase font-black ml-1 px-1.5 py-0.2 rounded-md bg-orange-600 shadow-xs">Pro</span>
            </h1>
          </div>
        </div>

        {/* Right Status Actions: Streak, VIP & Profile */}
        <div className="flex items-center space-x-2">
          {/* GitHub Monitor Quick Alert Bell */}
          <button
            onClick={() => setActiveTab('github_monitor')}
            className="p-2 rounded-xl bg-orange-50 hover:bg-orange-100 text-orange-600 border border-orange-200 transition-all active:scale-95 cursor-pointer"
            title="GitHub Athlete Monitor"
          >
            <BellRing className="w-4 h-4 text-orange-600 animate-pulse" />
          </button>

          {/* VIP Pass Button */}
          <button
            onClick={() => setActiveTab('premium')}
            className={`flex items-center space-x-1 px-2.5 py-1.5 rounded-xl border font-black text-[11px] transition-all active:scale-95 cursor-pointer ${
              hasActiveSubscription
                ? 'bg-amber-400 text-slate-950 border-amber-400 shadow-xs'
                : 'bg-amber-50 hover:bg-amber-100 text-amber-900 border-amber-300'
            }`}
            title="VIP Coaching Pass"
          >
            <Crown className={`w-3.5 h-3.5 ${hasActiveSubscription ? 'fill-slate-950 text-slate-950' : 'fill-amber-400 text-amber-600'}`} />
            <span>VIP</span>
          </button>

          {/* Streak Flame Badge */}
          <div 
            className="flex items-center space-x-1 px-2.5 py-1.5 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 text-white font-black text-[11px] shadow-xs"
            title={`${streakCount} Days Active Streak`}
          >
            <Flame className="w-3.5 h-3.5 fill-white text-white animate-pulse" />
            <span>{streakCount}d</span>
          </div>

          {/* Share Button */}
          <button
            onClick={onOpenShare}
            className="p-2 rounded-xl bg-white hover:bg-orange-50 text-slate-700 border border-slate-200 transition-all active:scale-95 cursor-pointer"
            title="Share app"
          >
            <Share2 className="w-4 h-4 text-orange-600" />
          </button>

          {/* Member Profile Avatar Button */}
          <button
            onClick={onOpenSignUp}
            className={`w-8 h-8 rounded-xl flex items-center justify-center font-black text-xs transition-all active:scale-95 cursor-pointer border ${
              memberProfile
                ? 'bg-orange-500 text-white border-orange-500 shadow-xs'
                : 'bg-slate-100 text-slate-600 border-slate-200 hover:bg-orange-50'
            }`}
            title={memberProfile ? `Pass: ${memberProfile.name}` : 'Sign Up'}
          >
            {memberProfile ? (
              memberProfile.name.charAt(0).toUpperCase()
            ) : (
              <User className="w-4 h-4" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
