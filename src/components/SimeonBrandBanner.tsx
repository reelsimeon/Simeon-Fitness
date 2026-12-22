import { Crown, ShieldCheck, Activity } from 'lucide-react';
import { COACH_SIMEON_PORTRAIT } from '../data/exerciseVideoCatalog';

export function SimeonBrandBanner() {
  // Flagship oversized SIMEON FITNESS banner in orange & green liquid glass above the app
  return (
    <section className="w-full max-w-6xl mx-auto px-2 sm:px-3 mb-5">
      <div className="liquid-glass-orange-green liquid-screen-surface rounded-[40px] px-6 py-8 sm:px-10 sm:py-10 text-white">
        <div className="absolute -left-16 -top-20 w-80 h-80 bg-orange-400/35 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -right-16 -bottom-20 w-80 h-80 bg-emerald-400/35 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute left-1/2 -top-12 -translate-x-1/2 w-72 h-40 bg-amber-300/18 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row items-center gap-5 sm:gap-7 text-center sm:text-left min-w-0">
            <div className="w-28 h-28 sm:w-32 sm:h-32 md:w-36 md:h-36 rounded-[30px] overflow-hidden border-2 border-white/55 shadow-[0_16px_42px_rgba(234,88,12,0.45),0_8px_28px_rgba(16,185,129,0.35)] shrink-0">
              <img
                src={COACH_SIMEON_PORTRAIT}
                alt="Coach Simeon"
                referrerPolicy="no-referrer"
                decoding="async"
                className="w-full h-full object-cover object-top"
              />
            </div>

            <div className="min-w-0">
              <div className="flex items-center justify-center sm:justify-start gap-2 flex-wrap mb-2.5">
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-orange-500/85 border border-orange-200/40 text-white text-[10px] sm:text-[11px] font-black uppercase tracking-widest shadow-xs whitespace-nowrap backdrop-blur-md">
                  <Crown className="w-3.5 h-3.5 mr-1 fill-amber-200 text-amber-200" />
                  Official SF Athletics Brand
                </span>
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-emerald-500/30 border border-emerald-200/40 text-emerald-100 text-[10px] sm:text-[11px] font-bold whitespace-nowrap backdrop-blur-md">
                  <Activity className="w-3.5 h-3.5 mr-1 text-emerald-300" />
                  Coach Simeon Performance
                </span>
              </div>

              <h1 className="text-[3.25rem] sm:text-[4.75rem] md:text-[5.5rem] lg:text-[6.25rem] font-black font-brand-display tracking-tight text-white leading-[0.88] drop-shadow-[0_6px_26px_rgba(15,23,42,0.45)]">
                SIMEON <span className="bg-gradient-to-r from-orange-200 via-amber-200 to-emerald-200 bg-clip-text text-transparent">FITNESS</span>
              </h1>
              <p className="text-xs sm:text-sm md:text-base text-white/90 font-semibold mt-2.5 drop-shadow-[0_2px_8px_rgba(0,0,0,0.28)]">
                Personal Training · 15-Section Daily Fitness Guide · Full Performance Access
              </p>
            </div>
          </div>

          <div className="flex sm:flex-col items-center sm:items-end justify-center gap-2 shrink-0">
            <span className="inline-flex items-center px-4 py-2 rounded-2xl bg-white/15 border border-white/30 backdrop-blur-md text-emerald-100 text-xs font-bold whitespace-nowrap shadow-[inset_0_1px_0_rgba(255,255,255,0.35)]">
              <ShieldCheck className="w-4 h-4 mr-1.5 text-emerald-300" />
              All Access Enabled
            </span>
            <span className="text-[11px] font-semibold text-white/85 whitespace-nowrap">
              All Workouts Unlocked
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
