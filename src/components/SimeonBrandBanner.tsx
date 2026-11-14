import { Crown, ShieldCheck, Video } from 'lucide-react';
import { COACH_SIMEON_PORTRAIT } from '../data/exerciseVideoCatalog';

interface SimeonBrandBannerProps {
  variant?: 'desktop-above' | 'mobile-compact';
}

export function SimeonBrandBanner({ variant = 'desktop-above' }: SimeonBrandBannerProps) {
  if (variant === 'mobile-compact') {
    return (
      <section className="w-full px-3.5 pt-3 pb-1">
        <div className="liquid-glass-dark rounded-[28px] p-4 text-white relative overflow-hidden">
          <div className="absolute -right-8 -top-10 w-44 h-44 bg-orange-500/20 rounded-full blur-2xl pointer-events-none" />
          <div className="relative z-10 flex items-center gap-3.5">
            <div className="w-16 h-16 rounded-2xl overflow-hidden border border-white/30 shadow-lg shrink-0">
              <img
                src={COACH_SIMEON_PORTRAIT}
                alt="Coach Simeon"
                className="w-full h-full object-cover object-top"
              />
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="text-[10px] font-black uppercase tracking-widest px-2 py-0.5 rounded-full bg-orange-500/90 text-white whitespace-nowrap">
                  Founder & SF Model
                </span>
                <span className="text-[10px] font-bold text-amber-300 inline-flex items-center whitespace-nowrap">
                  <ShieldCheck className="w-3 h-3 mr-0.5" />
                  OPay Direct
                </span>
              </div>
              <h1 className="text-3xl font-black font-brand-display tracking-tight text-white leading-none mt-1.5 text-brand-glow">
                SIMEON <span className="text-orange-400">FITNESS</span>
              </h1>
            </div>
          </div>
        </div>
      </section>
    );
  }

  // Flagship giant SIMEON FITNESS above the app viewport
  return (
    <section className="w-full max-w-4xl mx-auto px-2 mb-5">
      <div className="liquid-glass-dark rounded-[34px] px-6 py-5 sm:px-8 sm:py-6 text-white relative overflow-hidden">
        <div className="absolute -right-12 -top-16 w-72 h-72 bg-orange-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -left-12 -bottom-16 w-64 h-64 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div className="flex items-center gap-4 sm:gap-5">
            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-[26px] overflow-hidden border-2 border-orange-400/80 shadow-[0_12px_30px_rgba(234,88,12,0.35)] shrink-0">
              <img
                src={COACH_SIMEON_PORTRAIT}
                alt="Coach Simeon Portrait"
                className="w-full h-full object-cover object-top"
              />
            </div>

            <div>
              <div className="flex items-center gap-2 flex-wrap mb-1.5">
                <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-orange-500/90 text-white text-[10px] font-black uppercase tracking-widest shadow-xs whitespace-nowrap">
                  <Crown className="w-3 h-3 mr-1 fill-amber-200 text-amber-200" />
                  Official SF Athletics Brand
                </span>
                <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-white/10 border border-white/20 text-amber-200 text-[10px] font-bold whitespace-nowrap">
                  <Video className="w-3 h-3 mr-1 text-orange-400" />
                  Live SF Model Video Guides
                </span>
              </div>

              {/* Giant Monumental SIMEON FITNESS Name Above App */}
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-black font-brand-display tracking-tight text-white leading-[0.95] text-brand-glow">
                SIMEON <span className="text-orange-400">FITNESS</span>
              </h1>
              <p className="text-xs sm:text-sm text-slate-300 font-medium mt-1.5">
                Coach Simeon & SF Pro Models • Complete Instrument Video Academy • Direct OPay Checkout
              </p>
            </div>
          </div>

          <div className="flex sm:flex-col items-start sm:items-end gap-2 shrink-0">
            <span className="inline-flex items-center px-3.5 py-1.5 rounded-2xl bg-white/10 border border-white/20 text-emerald-300 text-xs font-bold whitespace-nowrap">
              <ShieldCheck className="w-4 h-4 mr-1.5" />
              OPay Direct Gateway
            </span>
            <span className="text-[11px] font-semibold text-slate-300 whitespace-nowrap">
              iOS 26 Clear Liquid Glass
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
