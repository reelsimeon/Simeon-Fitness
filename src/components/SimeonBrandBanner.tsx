import { Crown, ShieldCheck, Activity } from 'lucide-react';
import { COACH_SIMEON_PORTRAIT } from '../data/exerciseVideoCatalog';

export function SimeonBrandBanner() {
  // Flagship oversized SIMEON FITNESS banner positioned boldly above the app
  return (
    <section className="w-full max-w-5xl mx-auto px-2 sm:px-3 mb-5">
      <div className="liquid-glass-dark liquid-screen-surface rounded-[38px] px-7 py-7 sm:px-10 sm:py-9 text-white">
        <div className="absolute -right-14 -top-16 w-80 h-80 bg-orange-500/22 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -left-14 -bottom-16 w-72 h-72 bg-amber-400/12 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row items-center sm:items-center gap-5 sm:gap-7 text-center sm:text-left">
            <div className="w-28 h-28 sm:w-32 sm:h-32 md:w-36 md:h-36 rounded-[30px] overflow-hidden border-2 border-orange-400/85 shadow-[0_16px_38px_rgba(234,88,12,0.4)] shrink-0">
              <img
                src={COACH_SIMEON_PORTRAIT}
                alt="Coach Simeon"
                referrerPolicy="no-referrer"
                decoding="async"
                className="w-full h-full object-cover object-top"
              />
            </div>

            <div>
              <div className="flex items-center justify-center sm:justify-start gap-2 flex-wrap mb-2">
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-orange-500/90 text-white text-[10px] sm:text-[11px] font-black uppercase tracking-widest shadow-xs whitespace-nowrap">
                  <Crown className="w-3.5 h-3.5 mr-1 fill-amber-200 text-amber-200" />
                  Official SF Athletics Brand
                </span>
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-white/10 border border-white/20 text-amber-200 text-[10px] sm:text-[11px] font-bold whitespace-nowrap">
                  <Activity className="w-3.5 h-3.5 mr-1 text-orange-400" />
                  Coach Simeon Performance
                </span>
              </div>

              <h1 className="text-5xl sm:text-6xl md:text-7xl font-black font-brand-display tracking-tight text-white leading-[0.92] text-brand-glow">
                SIMEON <span className="text-orange-400">FITNESS</span>
              </h1>
              <p className="text-xs sm:text-sm md:text-base text-slate-300 font-medium mt-2">
                Personal Training · 15-Section Daily Fitness Guide · Full Performance Access
              </p>
            </div>
          </div>

          <div className="flex sm:flex-col items-center sm:items-end justify-center gap-2 shrink-0">
            <span className="inline-flex items-center px-4 py-2 rounded-2xl bg-white/10 border border-white/20 text-emerald-300 text-xs font-bold whitespace-nowrap">
              <ShieldCheck className="w-4 h-4 mr-1.5" />
              All Access Enabled
            </span>
            <span className="text-[11px] font-semibold text-slate-300 whitespace-nowrap">
              All Workouts Unlocked
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
