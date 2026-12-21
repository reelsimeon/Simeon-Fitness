import { useState } from 'react';
import {
  MessageCircle,
  Mail,
  Send,
  Copy,
  Check,
  X,
  Dumbbell,
  Crown,
  ShoppingBag,
  Video
} from 'lucide-react';
import { TabId } from './Header';

interface AnimatedSimeonRibbonProps {
  activeTab: TabId;
  setActiveTab: (tab: TabId) => void;
  onToast?: (msg: string) => void;
}

const TAB_LABELS: Record<TabId, string> = {
  tips: 'DAILY FEED',
  workouts: 'LIVE WORKOUTS',
  equipment: 'SF MODEL VIDEO ACADEMY',
  machines: 'AI MACHINE SCANNER',
  audio_glasses: 'SMART EYEWEAR AUDIO',
  under_armour: 'SF BRAND STORE',
  premium: 'VIP COACHING',
  tracker: 'DAILY TRACKER',
  food: 'NAIJA NUTRITION',
  calculator: 'HEALTH CALCULATOR',
  github_monitor: 'ATHLETE MONITOR'
};

export function AnimatedSimeonRibbon({
  activeTab,
  setActiveTab,
  onToast
}: AnimatedSimeonRibbonProps) {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const activeLabel = TAB_LABELS[activeTab] || 'SIMEON FITNESS';

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('aondoaversimeon.business@gmail.com');
    setCopiedEmail(true);
    onToast?.('Copied Coach Simeon email to clipboard');
    setTimeout(() => setCopiedEmail(false), 2200);
  };

  return (
    <div className="relative z-10 px-3.5 sm:px-4 pt-1.5 pb-2 pointer-events-auto">
      <div className="liquid-glass rounded-[20px] relative overflow-hidden border border-white/90 shadow-[0_8px_24px_-10px_rgba(234,88,12,0.22)]">
        {/* Behind-to-End-Corner Ambient Watermark Layer */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center overflow-hidden select-none"
        >
          <span className="animate-simeon-depth font-brand-kinetic text-4xl sm:text-5xl font-extrabold uppercase tracking-tighter text-orange-600/15 whitespace-nowrap">
            SIMEON FITNESS • SIMEON FITNESS • SIMEON FITNESS
          </span>
        </div>

        {/* Specular Clear Liquid Glass Sheen Sweep */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 w-24 bg-gradient-to-r from-transparent via-white/70 to-transparent animate-glass-sheen"
        />

        {/* Foreground Kinetic Passing Runway + Live Interface & Contact Corner */}
        <div className="relative z-10 flex items-center justify-between gap-2 min-h-[48px] pl-2 pr-1.5 py-1">
          {/* Animated SIMEON FITNESS Passing From Behind Right Edge to End Left Corner */}
          <div className="flex-1 overflow-hidden relative flex items-center h-9">
            {/* Soft edge fade masks so wordmark enters & exits cleanly across corners */}
            <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-5 bg-gradient-to-r from-white/85 to-transparent z-10" />
            <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-5 bg-gradient-to-l from-white/85 to-transparent z-10" />

            <div className="animate-simeon-pass items-center space-x-6">
              <span className="font-brand-kinetic text-lg sm:text-xl font-extrabold uppercase tracking-tight bg-gradient-to-r from-slate-950 via-orange-600 to-amber-500 bg-clip-text text-transparent">
                SIMEON FITNESS
              </span>
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-700">
                • {activeLabel} •
              </span>
              <span className="font-brand-kinetic text-lg sm:text-xl font-extrabold uppercase tracking-tight bg-gradient-to-r from-orange-600 via-slate-900 to-orange-500 bg-clip-text text-transparent">
                SIMEON FITNESS
              </span>
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-orange-700">
                • SF PRO MODELS • DIRECT OPAY •
              </span>
            </div>
          </div>

          {/* Persistent Quick Contact Trigger on All App Interfaces */}
          <button
            type="button"
            onClick={() => setIsContactOpen((prev) => !prev)}
            className={`shrink-0 inline-flex items-center space-x-1.5 px-3 min-h-[38px] rounded-2xl text-[11px] font-black uppercase tracking-wider transition-all active:scale-95 cursor-pointer whitespace-nowrap border ${
              isContactOpen
                ? 'bg-slate-950 text-orange-300 border-slate-800 shadow-sm'
                : 'bg-gradient-to-r from-orange-600 to-amber-500 hover:from-orange-700 hover:to-amber-600 text-white border-orange-400/60 shadow-xs'
            }`}
            title="Contact Coach Simeon from any interface"
          >
            {isContactOpen ? (
              <X className="w-3.5 h-3.5" />
            ) : (
              <MessageCircle className="w-3.5 h-3.5" />
            )}
            <span>Contact</span>
          </button>
        </div>

        {/* Closing outer glass card before dropdown so dropdown isn't clipped by overflow-hidden */}
      </div>

      {/* Live Interactive Interface & Contact Drawer (Persistent Across All Views) */}
      {isContactOpen && (
        <div className="absolute left-3.5 right-3.5 top-full mt-1 z-50 rounded-2xl border border-white/90 bg-white/95 backdrop-blur-2xl p-3 space-y-2.5 shadow-[0_18px_40px_-10px_rgba(15,23,42,0.28)]">
            <div className="flex items-center justify-between gap-2">
              <div>
                <p className="text-[11px] font-black uppercase tracking-wider text-slate-900 font-brand-kinetic">
                  Coach Simeon Direct Contact
                </p>
                <p className="text-[10px] text-slate-600">
                  Active Interface: <strong className="text-orange-600">{activeLabel}</strong>
                </p>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center space-x-1 px-2.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-[10px] font-bold cursor-pointer transition-colors"
              >
                {copiedEmail ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3 text-orange-600" />}
                <span>{copiedEmail ? 'Copied Email' : 'Copy Email'}</span>
              </button>
            </div>

            {/* Direct Contact Channels */}
            <div className="grid grid-cols-3 gap-1.5">
              <a
                href={`https://wa.me/2349033333333?text=${encodeURIComponent(`Hello Coach Simeon! Reaching out from Simeon Fitness (${activeLabel}).`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center space-x-1.5 min-h-[40px] px-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-black transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5 shrink-0" />
                <span>WhatsApp</span>
              </a>

              <a
                href="https://t.me/reelsimeon"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center space-x-1.5 min-h-[40px] px-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-[11px] font-black transition-colors"
              >
                <Send className="w-3.5 h-3.5 shrink-0" />
                <span>Telegram</span>
              </a>

              <a
                href={`mailto:aondoaversimeon.business@gmail.com?subject=${encodeURIComponent(`Simeon Fitness Inquiry (${activeLabel})`)}`}
                className="flex items-center justify-center space-x-1.5 min-h-[40px] px-2 rounded-xl bg-slate-900 hover:bg-black text-white text-[11px] font-black transition-colors"
              >
                <Mail className="w-3.5 h-3.5 shrink-0 text-orange-400" />
                <span>Email</span>
              </a>
            </div>

            {/* Live Quick Interface Switcher */}
            <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none pt-0.5">
              <button
                type="button"
                onClick={() => {
                  setActiveTab('equipment');
                  setIsContactOpen(false);
                }}
                className="inline-flex items-center space-x-1 px-2.5 py-1.5 rounded-xl bg-orange-100/90 hover:bg-orange-200 text-orange-950 text-[10px] font-black whitespace-nowrap cursor-pointer"
              >
                <Video className="w-3 h-3 text-orange-600" />
                <span>Video Guides</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setActiveTab('workouts');
                  setIsContactOpen(false);
                }}
                className="inline-flex items-center space-x-1 px-2.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-900 text-[10px] font-black whitespace-nowrap cursor-pointer"
              >
                <Dumbbell className="w-3 h-3 text-orange-600" />
                <span>Workouts</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setActiveTab('under_armour');
                  setIsContactOpen(false);
                }}
                className="inline-flex items-center space-x-1 px-2.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-900 text-[10px] font-black whitespace-nowrap cursor-pointer"
              >
                <ShoppingBag className="w-3 h-3 text-orange-600" />
                <span>SF Store</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setActiveTab('premium');
                  setIsContactOpen(false);
                }}
                className="inline-flex items-center space-x-1 px-2.5 py-1.5 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-950 text-[10px] font-black whitespace-nowrap cursor-pointer"
              >
                <Crown className="w-3 h-3 text-amber-600" />
                <span>OPay VIP</span>
              </button>
          </div>
        </div>
      )}
    </div>
  );
}
