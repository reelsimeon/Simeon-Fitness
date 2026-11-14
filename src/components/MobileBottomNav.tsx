import { useState } from 'react';
import {
  BookOpen,
  Dumbbell,
  Camera,
  ShoppingBag,
  Menu,
  Glasses,
  Zap,
  Utensils,
  Calculator,
  CheckCircle2,
  Layers,
  Crown,
  X,
  Flame,
  ChevronRight
} from 'lucide-react';
import { TabId } from './Header';

interface MobileBottomNavProps {
  activeTab: TabId;
  setActiveTab: (tab: TabId) => void;
  streakCount: number;
  hasActiveSubscription?: boolean;
}

export function MobileBottomNav({
  activeTab,
  setActiveTab,
  hasActiveSubscription = false
}: MobileBottomNavProps) {
  const [isMoreSheetOpen, setIsMoreSheetOpen] = useState(false);

  const handleSelectTab = (tab: TabId) => {
    setActiveTab(tab);
    setIsMoreSheetOpen(false);
  };

  const moreItems: { id: TabId; label: string; desc: string; icon: any; badge?: string; isSpecial?: boolean }[] = [
    {
      id: 'equipment',
      label: 'SF Model Video Equipment Academy',
      desc: 'Watch SF models teach every gym instrument & posture',
      icon: Layers,
      badge: 'Video Lab',
      isSpecial: true
    },
    {
      id: 'audio_glasses',
      label: 'Smart Glasses Audio',
      desc: 'Bluetooth eyewear volume, music & Coach Simeon voice shouts',
      icon: Glasses,
      badge: 'Audio',
      isSpecial: true
    },
    {
      id: 'github_monitor',
      label: 'Athlete Monitor',
      desc: 'Track registered athletes & dispatches',
      icon: Zap,
      badge: 'Sync'
    },
    {
      id: 'food',
      label: 'Naija Food & Fuel Guide',
      desc: 'Local calorie & protein breakdowns for daily meals',
      icon: Utensils
    },
    {
      id: 'calculator',
      label: 'Health & Calorie Calculator',
      desc: 'Calculate daily calories, BMI, hydration & macros',
      icon: Calculator
    },
    {
      id: 'tracker',
      label: 'Daily Habit & Water Tracker',
      desc: 'Track hydration, daily steps, and workout streaks',
      icon: CheckCircle2
    },
    {
      id: 'premium',
      label: 'VIP Coach Simeon Membership',
      desc: 'OPay direct checkout & 1-on-1 fitness coaching',
      icon: Crown,
      badge: hasActiveSubscription ? 'Active VIP' : 'Upgrade'
    }
  ];

  const isMoreActive = moreItems.some((item) => item.id === activeTab);

  return (
    <>
      {/* 2026 iPhone Floating Clear Liquid Glass Capsule Dock */}
      <div className="fixed bottom-2.5 left-3 right-3 z-40 pointer-events-none pb-safe flex justify-center">
        <nav className="pointer-events-auto w-full max-w-md liquid-glass-capsule rounded-[28px] px-2 py-1.5">
          <div className="flex items-center justify-around h-13 relative">
            <button
              type="button"
              onClick={() => handleSelectTab('tips')}
              className={`flex flex-col items-center justify-center flex-1 min-h-[44px] rounded-2xl transition-all active:scale-95 cursor-pointer ${
                activeTab === 'tips' ? 'text-orange-600 bg-orange-500/12' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <BookOpen className="w-5 h-5" />
              <span className="text-[10px] tracking-tight font-extrabold mt-0.5 whitespace-nowrap">
                Feed
              </span>
            </button>

            <button
              type="button"
              onClick={() => handleSelectTab('workouts')}
              className={`flex flex-col items-center justify-center flex-1 min-h-[44px] rounded-2xl transition-all active:scale-95 cursor-pointer ${
                activeTab === 'workouts' ? 'text-orange-600 bg-orange-500/12' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Dumbbell className="w-5 h-5" />
              <span className="text-[10px] tracking-tight font-extrabold mt-0.5 whitespace-nowrap">
                Workouts
              </span>
            </button>

            {/* Center Elevated Liquid Glass Scanner Orb */}
            <div className="flex-1 flex justify-center -mt-4">
              <button
                type="button"
                onClick={() => handleSelectTab('machines')}
                className={`flex flex-col items-center justify-center w-12 h-12 rounded-full shadow-lg transition-all active:scale-90 cursor-pointer border-2 border-white ${
                  activeTab === 'machines'
                    ? 'bg-gradient-to-tr from-orange-600 to-amber-500 text-white shadow-orange-500/35'
                    : 'bg-gradient-to-tr from-orange-500 to-amber-500 text-white shadow-orange-500/25 hover:scale-105'
                }`}
                title="Scan Gym Machine"
              >
                <Camera className="w-5 h-5" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => handleSelectTab('under_armour')}
              className={`flex flex-col items-center justify-center flex-1 min-h-[44px] rounded-2xl transition-all active:scale-95 cursor-pointer ${
                activeTab === 'under_armour' ? 'text-orange-600 bg-orange-500/12' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <ShoppingBag className="w-5 h-5" />
              <span className="text-[10px] tracking-tight font-extrabold mt-0.5 whitespace-nowrap">
                SF Store
              </span>
            </button>

            <button
              type="button"
              onClick={() => setIsMoreSheetOpen(true)}
              className={`flex flex-col items-center justify-center flex-1 min-h-[44px] rounded-2xl transition-all active:scale-95 cursor-pointer ${
                isMoreActive || isMoreSheetOpen ? 'text-orange-600 bg-orange-500/12' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Menu className="w-5 h-5" />
              <span className="text-[10px] tracking-tight font-extrabold mt-0.5 whitespace-nowrap">
                Hub
              </span>
            </button>
          </div>
        </nav>
      </div>

      {/* Liquid Glass Action Sheet for More Tools */}
      {isMoreSheetOpen && (
        <div className="fixed inset-0 z-50 flex flex-col justify-end bg-slate-950/50 backdrop-blur-md">
          <div className="flex-1" onClick={() => setIsMoreSheetOpen(false)} />

          <div className="liquid-glass rounded-t-[34px] p-5 pb-8 max-h-[82vh] overflow-y-auto space-y-4">
            <div className="flex justify-center">
              <div className="w-12 h-1.5 rounded-full bg-slate-400/50" />
            </div>

            <div className="flex items-center justify-between border-b border-slate-200/70 pb-3">
              <div>
                <div className="flex items-center space-x-1.5">
                  <Flame className="w-4 h-4 text-orange-600 fill-orange-500" />
                  <h3 className="text-base font-black text-slate-900">Simeon Fitness App Hub</h3>
                </div>
                <p className="text-[11px] text-slate-600">
                  Select a studio guide, store, or training tool
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsMoreSheetOpen(false)}
                className="w-10 h-10 rounded-full bg-white/80 hover:bg-white text-slate-700 flex items-center justify-center border border-slate-200 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-2">
              {moreItems.map((item) => {
                const Icon = item.icon;
                const isCurrent = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelectTab(item.id)}
                    className={`w-full flex items-center justify-between p-3.5 min-h-[54px] rounded-2xl border transition-all text-left active:scale-98 cursor-pointer ${
                      isCurrent
                        ? 'bg-orange-600 text-white border-orange-500 shadow-md shadow-orange-500/25'
                        : 'bg-white/75 hover:bg-white border-white text-slate-900'
                    }`}
                  >
                    <div className="flex items-center space-x-3.5 pr-2 min-w-0">
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                          isCurrent
                            ? 'bg-white/20 text-white'
                            : item.isSpecial
                            ? 'bg-orange-100 text-orange-600'
                            : 'bg-slate-100 text-slate-700'
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center space-x-2">
                          <span className="text-xs font-black truncate">{item.label}</span>
                          {item.badge && (
                            <span
                              className={`text-[9px] font-black uppercase px-2 py-0.5 rounded-full whitespace-nowrap ${
                                isCurrent
                                  ? 'bg-white text-orange-700'
                                  : 'bg-orange-100 text-orange-900 border border-orange-200'
                              }`}
                            >
                              {item.badge}
                            </span>
                          )}
                        </div>
                        <p
                          className={`text-[11px] leading-tight line-clamp-1 mt-0.5 ${
                            isCurrent ? 'text-orange-100' : 'text-slate-500'
                          }`}
                        >
                          {item.desc}
                        </p>
                      </div>
                    </div>
                    <ChevronRight className={`w-4 h-4 shrink-0 ${isCurrent ? 'text-white' : 'text-slate-400'}`} />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
