import { 
  Flame, 
  Dumbbell, 
  Sparkles, 
  BookOpen, 
  Utensils, 
  Calculator, 
  CheckCircle2, 
  Share2, 
  User, 
  Layers, 
  Crown,
  Glasses,
  ShoppingBag,
  Camera,
  Zap
} from 'lucide-react';
import appIconImg from '../assets/images/simeon_fitness_icon_1788605387289.jpg';
import { MemberProfile } from '../types';

export type TabId = 
  | 'tips' 
  | 'github_monitor'
  | 'workouts' 
  | 'machines' 
  | 'audio_glasses' 
  | 'under_armour' 
  | 'equipment' 
  | 'premium' 
  | 'tracker' 
  | 'food' 
  | 'calculator';

interface HeaderProps {
  activeTab: TabId;
  setActiveTab: (tab: TabId) => void;
  streakCount: number;
  onOpenShare: () => void;
  onOpenSignUp: () => void;
  memberProfile: MemberProfile | null;
  hasActiveSubscription?: boolean;
}

export function Header({ 
  activeTab, 
  setActiveTab, 
  streakCount,
  onOpenShare,
  onOpenSignUp,
  memberProfile,
  hasActiveSubscription = false
}: HeaderProps) {
  const navItems: { id: TabId; label: string; icon: any; isVip?: boolean; isSpecial?: boolean; badge?: string }[] = [
    { id: 'tips', label: 'Daily Tips & Wisdom', icon: BookOpen },
    { id: 'github_monitor', label: 'GitHub Monitor', icon: Zap, isSpecial: true, badge: 'Live Alerts' },
    { id: 'machines', label: 'Machine Tracker', icon: Camera, badge: 'AI Live' },
    { id: 'audio_glasses', label: 'Smart Glasses Audio', icon: Glasses, badge: 'Live Hype' },
    { id: 'under_armour', label: 'Simeon Brand Gear', icon: ShoppingBag, isSpecial: true, badge: '60+ Outfits' },
    { id: 'workouts', label: 'Workouts', icon: Dumbbell },
    { id: 'equipment', label: 'Equipment Guide', icon: Layers },
    { id: 'premium', label: 'Premium Membership', icon: Crown, isVip: true },
    { id: 'tracker', label: 'Daily Tracker', icon: CheckCircle2 },
    { id: 'food', label: 'Naija Food Guide', icon: Utensils },
    { id: 'calculator', label: 'Health Calculator', icon: Calculator },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-orange-200/90 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Brand Logo & Name */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setActiveTab('tips')}>
            <div className="relative w-12 h-12 rounded-2xl overflow-hidden shadow-md border border-orange-200 ring-2 ring-orange-500/20 shrink-0">
              <img
                src={appIconImg}
                alt="Simeon Fitness Icon"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h1 className="font-black text-xl sm:text-2xl tracking-tight text-slate-900 leading-none">
                  SIMEON <span className="text-orange-500">FITNESS</span>
                </h1>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-orange-100 text-orange-800 border border-orange-200">
                  🇳🇬 Pro Athlete
                </span>
              </div>
              <p className="text-xs text-orange-900/70 font-semibold hidden sm:block mt-1">
                AI machine detection, smart eyewear, Simeon Brand apparel, Nike & Jordan shoes
              </p>
            </div>
          </div>

          {/* Right Header Status, Streak, Share & Member Actions */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            {/* GitHub Athlete Monitor Button */}
            <button
              id="header-github-btn"
              onClick={() => setActiveTab('github_monitor')}
              className={`flex items-center space-x-1.5 px-3 py-2 rounded-2xl border font-black text-xs transition-all shadow-xs active:scale-95 cursor-pointer ${
                activeTab === 'github_monitor'
                  ? 'bg-slate-900 text-orange-400 border-slate-900 shadow-slate-900/20'
                  : 'bg-white hover:bg-orange-50 text-slate-800 border-orange-200'
              }`}
              title="Monitor registered athletes & GitHub issues"
            >
              <Zap className="w-3.5 h-3.5 text-orange-500 fill-orange-500" />
              <span className="hidden md:inline">GitHub Monitor</span>
            </button>

            {/* VIP Pass Button */}
            <button
              id="header-vip-btn"
              onClick={() => setActiveTab('premium')}
              className={`flex items-center space-x-1.5 px-3 py-2 rounded-2xl border font-black text-xs transition-all shadow-xs active:scale-95 cursor-pointer ${
                hasActiveSubscription
                  ? 'bg-amber-400 text-slate-950 border-amber-400 shadow-amber-500/20'
                  : 'bg-amber-50 hover:bg-amber-100 text-amber-900 border-amber-300/80'
              }`}
              title={hasActiveSubscription ? "Active VIP Pass" : "Upgrade to VIP Coaching"}
            >
              <Crown className={`w-3.5 h-3.5 ${hasActiveSubscription ? 'fill-slate-950' : 'fill-amber-400 text-amber-600'}`} />
              <span className="hidden sm:inline">{hasActiveSubscription ? "VIP Pass" : "VIP"}</span>
            </button>

            {/* Share App Button */}
            <button
              id="header-share-btn"
              onClick={onOpenShare}
              className="flex items-center space-x-1.5 px-3 py-2 rounded-2xl bg-orange-50 hover:bg-orange-100 text-orange-900 border border-orange-200 font-bold text-xs transition-all shadow-xs active:scale-95 cursor-pointer"
              title="Share app with friends"
            >
              <Share2 className="w-3.5 h-3.5 text-orange-600" />
              <span className="hidden sm:inline">Share</span>
            </button>

            {/* Optional Member / Sign-Up Button */}
            <button
              id="header-profile-btn"
              onClick={onOpenSignUp}
              className={`flex items-center space-x-1.5 px-3 py-2 rounded-2xl border font-bold text-xs transition-all shadow-xs active:scale-95 cursor-pointer ${
                memberProfile
                  ? 'bg-white border-orange-300 text-slate-800 hover:border-orange-400'
                  : 'bg-orange-500 hover:bg-orange-600 border-orange-500 text-white shadow-orange-500/20'
              }`}
              title={memberProfile ? `View ${memberProfile.name}'s pass` : "Optional Sign-Up"}
            >
              <User className={`w-3.5 h-3.5 ${memberProfile ? 'text-orange-600' : 'text-white'}`} />
              <span className="max-w-[80px] sm:max-w-none truncate">
                {memberProfile ? memberProfile.name : "Sign Up"}
              </span>
            </button>

            {/* Streak Badge */}
            <div 
              id="streak-badge"
              className="flex items-center space-x-2 px-3 py-1.5 rounded-2xl bg-orange-500 text-white shadow-md border-2 border-white"
              title="Consecutive active days logged"
            >
              <div className="w-6 h-6 rounded-full bg-white/25 flex items-center justify-center shrink-0">
                <Flame className="w-3.5 h-3.5 text-white fill-white animate-pulse" />
              </div>
              <div className="flex flex-col text-left">
                <span className="text-[9px] uppercase font-bold text-orange-100 tracking-wider leading-none">Streak</span>
                <span className="text-xs font-black leading-tight">{streakCount} {streakCount === 1 ? 'Day' : 'Days'}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="flex items-center space-x-1 sm:space-x-2.5 overflow-x-auto scrollbar-none pb-2.5 pt-1 border-t border-orange-100">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                id={`nav-${item.id}`}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center whitespace-nowrap px-3.5 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-150 cursor-pointer ${
                  isActive
                    ? item.isVip
                      ? 'bg-amber-500 text-slate-950 shadow-sm shadow-amber-500/25 font-black'
                      : item.isSpecial
                      ? 'bg-gradient-to-r from-orange-600 to-amber-600 text-white shadow-md shadow-orange-600/30 font-black'
                      : 'bg-orange-500 text-white shadow-sm shadow-orange-500/20 font-black'
                    : item.isVip
                    ? 'text-amber-800 bg-amber-50/80 hover:bg-amber-100/80 border border-amber-300/60'
                    : item.isSpecial
                    ? 'text-orange-950 bg-orange-100/70 hover:bg-orange-100 border border-orange-300/80 font-black'
                    : 'text-slate-700 hover:text-orange-900 hover:bg-orange-50/70'
                }`}
              >
                <Icon className={`w-4 h-4 mr-1.5 ${
                  isActive 
                    ? (item.isVip ? 'text-slate-950 fill-current' : 'text-white') 
                    : (item.isVip ? 'text-amber-600 fill-amber-400' : item.isSpecial ? 'text-orange-600' : 'text-orange-500')
                }`} />
                <span>{item.label}</span>
                {item.badge && (
                  <span className={`ml-1.5 px-1.5 py-0.2 rounded-md text-[9px] font-black ${
                    isActive ? 'bg-black/30 text-white' : 'bg-orange-200 text-orange-900'
                  }`}>
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
}

