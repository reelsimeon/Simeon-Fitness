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
  ChevronRight,
  Sparkles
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
  streakCount,
  hasActiveSubscription = false,
}: MobileBottomNavProps) {
  const [isMoreSheetOpen, setIsMoreSheetOpen] = useState(false);

  // Quick switch tab and close sheet
  const handleSelectTab = (tab: TabId) => {
    setActiveTab(tab);
    setIsMoreSheetOpen(false);
  };

  const moreItems: { id: TabId; label: string; desc: string; icon: any; badge?: string; isSpecial?: boolean }[] = [
    {
      id: 'audio_glasses',
      label: 'Smart Glasses Audio',
      desc: 'Bluetooth eyewear volume, music & Coach Simeon live hype shouts',
      icon: Glasses,
      badge: 'Live Hype',
      isSpecial: true,
    },
    {
      id: 'github_monitor',
      label: 'GitHub Athlete Monitor',
      desc: 'Monitor people who register on Simeon Fitness with live GitHub alerts',
      icon: Zap,
      badge: 'Live Sync',
      isSpecial: true,
    },
    {
      id: 'food',
      label: 'Naija Food & Fuel Guide',
      desc: 'Local calorie & protein breakdowns: moi-moi, eggs, beans & grilled fish',
      icon: Utensils,
    },
    {
      id: 'calculator',
      label: 'Health & Calorie Calculator',
      desc: 'Calculate your daily target calories, BMI, water and target macros',
      icon: Calculator,
    },
    {
      id: 'tracker',
      label: 'Daily Habit & Water Tracker',
      desc: 'Track your daily 2.5L hydration, challenges, and log workout progress',
      icon: CheckCircle2,
    },
    {
      id: 'equipment',
      label: 'Gym Equipment Directory',
      desc: 'Guide to dumbbells, cable crossover, leg press and barbells',
      icon: Layers,
    },
    {
      id: 'premium',
      label: 'VIP Coach Simeon Membership',
      desc: '1-on-1 WhatsApp fitness model coaching & personalized meal plans',
      icon: Crown,
      badge: hasActiveSubscription ? 'Active VIP' : 'VIP Upgrade',
    },
  ];

  const isMoreActive = moreItems.some((item) => item.id === activeTab);

  return (
    <>
      {/* Native Mobile Bottom Tab Bar */}
      <nav className="fixed bottom-0 left-0 right-0 z-40 bg-gradient-to-r from-orange-50/95 via-white/95 to-amber-50/95 backdrop-blur-xl border-t-2 border-orange-400 shadow-[0_-8px_25px_rgba(234,88,12,0.18)] px-2 pb-safe">
        <div className="flex items-center justify-around h-16 max-w-lg mx-auto relative">
          {/* Tab 1: Daily Tips / Feed */}
          <button
            onClick={() => handleSelectTab('tips')}
            className={`flex flex-col items-center justify-center flex-1 h-full transition-all active:scale-95 cursor-pointer ${
              activeTab === 'tips' ? 'text-orange-600' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <div className={`p-1 rounded-xl transition-all ${activeTab === 'tips' ? 'bg-orange-100/90' : ''}`}>
              <BookOpen className="w-5 h-5" />
            </div>
            <span className={`text-[10px] tracking-tight font-bold mt-0.5 ${activeTab === 'tips' ? 'font-black text-orange-600' : ''}`}>
              Daily Feed
            </span>
          </button>

          {/* Tab 2: Workouts */}
          <button
            onClick={() => handleSelectTab('workouts')}
            className={`flex flex-col items-center justify-center flex-1 h-full transition-all active:scale-95 cursor-pointer ${
              activeTab === 'workouts' ? 'text-orange-600' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <div className={`p-1 rounded-xl transition-all ${activeTab === 'workouts' ? 'bg-orange-100/90' : ''}`}>
              <Dumbbell className="w-5 h-5" />
            </div>
            <span className={`text-[10px] tracking-tight font-bold mt-0.5 ${activeTab === 'workouts' ? 'font-black text-orange-600' : ''}`}>
              Workouts
            </span>
          </button>

          {/* Tab 3: Center Elevated AI Machine Scanner Button */}
          <div className="flex-1 flex justify-center -mt-5">
            <button
              onClick={() => handleSelectTab('machines')}
              className={`relative flex flex-col items-center justify-center w-14 h-14 rounded-full shadow-lg transition-all transform active:scale-90 cursor-pointer ${
                activeTab === 'machines'
                  ? 'bg-gradient-to-tr from-orange-600 to-amber-500 text-white ring-4 ring-orange-300 shadow-orange-500/40'
                  : 'bg-gradient-to-tr from-orange-500 to-amber-500 text-white ring-4 ring-white shadow-orange-500/30 hover:scale-105'
              }`}
              title="Scan Gym Machine with AI"
            >
              <Camera className="w-6 h-6 animate-pulse" />
              <span className="absolute -bottom-5 text-[9px] font-black text-orange-600 tracking-tight whitespace-nowrap">
                Scan AI
              </span>
            </button>
          </div>

          {/* Tab 4: Simeon Brand Store */}
          <button
            onClick={() => handleSelectTab('under_armour')}
            className={`flex flex-col items-center justify-center flex-1 h-full transition-all active:scale-95 cursor-pointer ${
              activeTab === 'under_armour' ? 'text-orange-600' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <div className={`p-1 rounded-xl transition-all ${activeTab === 'under_armour' ? 'bg-orange-100/90' : ''}`}>
              <ShoppingBag className="w-5 h-5" />
            </div>
            <span className={`text-[10px] tracking-tight font-bold mt-0.5 ${activeTab === 'under_armour' ? 'font-black text-orange-600' : ''}`}>
              Simeon Brand
            </span>
          </button>

          {/* Tab 5: More Features Hub */}
          <button
            onClick={() => setIsMoreSheetOpen(true)}
            className={`flex flex-col items-center justify-center flex-1 h-full transition-all active:scale-95 cursor-pointer ${
              isMoreActive || isMoreSheetOpen ? 'text-orange-600' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <div className={`p-1 rounded-xl relative transition-all ${isMoreActive ? 'bg-orange-100/90' : ''}`}>
              <Menu className="w-5 h-5" />
              {/* Notification pip for active/new tools */}
              <span className="absolute top-0 right-0 w-2 h-2 rounded-full bg-orange-500 ring-2 ring-white" />
            </div>
            <span className={`text-[10px] tracking-tight font-bold mt-0.5 ${isMoreActive ? 'font-black text-orange-600' : ''}`}>
              More Tools
            </span>
          </button>
        </div>
      </nav>

      {/* Slide-Up Action Sheet for "More Tools" */}
      {isMoreSheetOpen && (
        <div className="fixed inset-0 z-50 flex flex-col justify-end bg-black/60 backdrop-blur-xs animate-fade-in">
          <div 
            className="flex-1"
            onClick={() => setIsMoreSheetOpen(false)}
          />

          <div className="bg-white rounded-t-[32px] border-t border-orange-200 shadow-2xl p-5 pb-8 max-h-[82vh] overflow-y-auto space-y-4 animate-slide-up">
            {/* Sheet Handle */}
            <div className="flex justify-center">
              <div className="w-12 h-1.5 rounded-full bg-slate-300" />
            </div>

            {/* Sheet Header */}
            <div className="flex items-center justify-between border-b border-orange-100 pb-3">
              <div>
                <div className="flex items-center space-x-1.5">
                  <Flame className="w-4 h-4 text-orange-600 fill-orange-500" />
                  <h3 className="text-base font-black text-slate-900">Simeon Fitness App Hub</h3>
                </div>
                <p className="text-[11px] text-slate-500">
                  Select any feature or tool to open immediately
                </p>
              </div>
              <button
                onClick={() => setIsMoreSheetOpen(false)}
                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center font-bold text-xs"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* List of Features */}
            <div className="space-y-2">
              {moreItems.map((item) => {
                const Icon = item.icon;
                const isCurrent = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleSelectTab(item.id)}
                    className={`w-full flex items-center justify-between p-3.5 rounded-2xl border transition-all text-left active:scale-98 cursor-pointer ${
                      isCurrent
                        ? 'bg-orange-500 text-white border-orange-500 shadow-md shadow-orange-500/25'
                        : 'bg-white hover:bg-orange-50/70 border-slate-200/90 text-slate-900'
                    }`}
                  >
                    <div className="flex items-center space-x-3.5 pr-2">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                        isCurrent 
                          ? 'bg-white/20 text-white' 
                          : item.isSpecial 
                          ? 'bg-orange-100 text-orange-600' 
                          : 'bg-slate-100 text-slate-700'
                      }`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="flex items-center space-x-2">
                          <span className="text-xs font-black">{item.label}</span>
                          {item.badge && (
                            <span className={`text-[9px] font-black uppercase px-2 py-0.5 rounded-full ${
                              isCurrent 
                                ? 'bg-white text-orange-700' 
                                : 'bg-orange-100 text-orange-900 border border-orange-200'
                            }`}>
                              {item.badge}
                            </span>
                          )}
                        </div>
                        <p className={`text-[11px] leading-tight line-clamp-1 mt-0.5 ${
                          isCurrent ? 'text-orange-100' : 'text-slate-500'
                        }`}>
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
