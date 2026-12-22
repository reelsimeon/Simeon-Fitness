import { Crown, ShieldCheck, Activity } from 'lucide-react';
import { COACH_SIMEON_PORTRAIT } from '../data/exerciseVideoCatalog';

export function SimeonBrandBanner() {
  // Flagship oversized SIMEON FITNESS banner in luminous orange & green liquid glass above the app
  return (
    <section className="w-full max-w-7xl mx-auto px-2 sm:px-3 mb-5">
      <div className="liquid-glass-orange-green rounded-[42px] px-5 py-7 sm:px-10 sm:py-10 md:py-11 text-white">
        {/* Refractive floating liquid glass orbs */}
        <div className="absolute -left-20 -top-24 w-96 h-96 bg-orange-400/55 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute left-1/4 -bottom-24 w-72 h-72 bg-amber-300/35 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -right-20 -bottom-24 w-96 h-96 bg-emerald-400/55 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute right-1/4 -top-20 w-64 h-44 bg-green-300/30 rounded-full blur-3xl pointer-events-none" />
        {/* Crisp top liquid glass lens curve */}
        <div className="absolute inset-x-8 top-0 h-[1.5px] bg-gradient-to-r from-orange-100/20 via-white/90 to-emerald-100/20 pointer-events-none z-10" />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row items-center gap-5 sm:gap-7 text-center sm:text-left min-w-0 flex-1">
            <div className="w-28 h-28 sm:w-32 sm:h-32 md:w-36 md:h-36 rounded-[32px] p-1 bg-gradient-to-br from-orange-200/80 via-white/70 to-emerald-200/80 shadow-[0_18px_46px_rgba(234,88,12,0.5),0_10px_32px_rgba(16,185,129,0.42)] shrink-0 backdrop-blur-xl">
              <div className="w-full h-full rounded-[27px] overflow-hidden">
                <img
                  src={COACH_SIMEON_PORTRAIT}
                  alt="Coach Simeon"
                  referrerPolicy="no-referrer"
                  decoding="async"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-center sm:justify-start gap-2 flex-wrap mb-3">
                <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-orange-500/75 border border-orange-100/60 text-white text-[10px] sm:text-[11px] font-black uppercase tracking-widest shadow-[inset_0_1px_0_rgba(255,255,255,0.55),0_4px_14px_rgba(234,88,12,0.35)] whitespace-nowrap backdrop-blur-xl">
                  <Crown className="w-3.5 h-3.5 mr-1 fill-amber-200 text-amber-200" />
                  Official SF Athletics Brand
                </span>
                <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-emerald-500/45 border border-emerald-100/55 text-white text-[10px] sm:text-[11px] font-bold shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_4px_14px_rgba(16,185,129,0.3)] whitespace-nowrap backdrop-blur-xl">
                  <Activity className="w-3.5 h-3.5 mr-1 text-emerald-200" />
                  Coach Simeon Performance
                </span>
              </div>

              <h1 className="text-[3.5rem] sm:text-[5rem] md:text-[6.25rem] lg:text-[6.75rem] xl:text-[7.5rem] font-black font-brand-display tracking-tight text-white leading-[0.86] drop-shadow-[0_8px_28px_rgba(15,23,42,0.55)]">
                SIMEON <span className="bg-gradient-to-r from-orange-100 via-amber-100 to-emerald-100 bg-clip-text text-transparent">FITNESS</span>
              </h1>
              <p className="text-xs sm:text-sm md:text-base text-white/95 font-semibold mt-3 drop-shadow-[0_2px_10px_rgba(0,0,0,0.38)]">
                Personal Training · 15-Section Daily Fitness Guide · Full Performance Access
              </p>
            </div>
          </div>

          <div className="flex lg:flex-col items-center lg:items-end justify-center gap-2 shrink-0">
            <span className="inline-flex items-center px-4 py-2 rounded-2xl bg-white/20 border border-white/45 backdrop-blur-xl text-white text-xs font-bold whitespace-nowrap shadow-[inset_0_1.5px_0_rgba(255,255,255,0.55),0_8px_20px_rgba(4,120,87,0.3)]">
              <ShieldCheck className="w-4 h-4 mr-1.5 text-emerald-200" />
              All Access Enabled
            </span>
            <span className="text-[11px] font-semibold text-white/90 whitespace-nowrap drop-shadow-[0_1px_4px_rgba(0,0,0,0.28)]">
              All Workouts Unlocked
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
