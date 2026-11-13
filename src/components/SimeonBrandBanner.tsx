import React from 'react';
import { Flame, Crown, ShieldCheck, Zap, Video, CheckCircle2 } from 'lucide-react';

export function SimeonBrandBanner() {
  const coachImage = '/public/assets/aistudio/E68EF888-4496-4CB8-B4F8-8287D26E3C48_d1135bcc.jpeg';

  return (
    <div className="w-full bg-gradient-to-r from-slate-950 via-orange-950 to-slate-950 text-white py-3.5 px-4 border-b-2 border-orange-500 shadow-2xl relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute inset-0 bg-orange-600/15 pointer-events-none animate-pulse" />
      
      <div className="relative z-10 flex items-center justify-between flex-wrap gap-3">
        {/* Massive Simeon Fitness Brand Title & Founder Photo */}
        <div className="flex items-center space-x-3.5">
          <div className="relative w-14 h-14 rounded-2xl overflow-hidden border-2 border-orange-400 shadow-lg shadow-orange-500/30 shrink-0">
            <img 
              src={coachImage} 
              alt="Coach Simeon" 
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-top"
            />
            <span className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-emerald-500 rounded-full border-2 border-black" title="Coach Online & Verified" />
          </div>

          <div>
            <div className="flex items-center space-x-1.5">
              <span className="text-[10px] font-black uppercase tracking-widest px-2 py-0.5 rounded bg-orange-500 text-white shadow-xs">
                Founder & Lead Model 🇳🇬
              </span>
              <span className="text-[10px] font-bold text-amber-300">
                Official Pro Store
              </span>
            </div>
            {/* VERY BIG SIMEON FITNESS NAME ABOVE APP */}
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-black font-brand-display tracking-tight text-white leading-none mt-0.5 text-brand-glow">
              SIMEON <span className="text-orange-500">FITNESS</span>
            </h1>
          </div>
        </div>

        {/* Status Badges */}
        <div className="flex items-center space-x-2 text-xs">
          <span className="hidden sm:flex items-center px-3.5 py-1.5 rounded-xl bg-amber-500/20 text-amber-300 border border-amber-500/40 font-bold">
            <Crown className="w-4 h-4 mr-1 fill-amber-300" />
            Elite Brand
          </span>
          <span className="flex items-center px-3.5 py-1.5 rounded-xl bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-bold">
            <ShieldCheck className="w-4 h-4 mr-1" />
            OPay Direct Gateway
          </span>
        </div>
      </div>

      {/* Marquee Ticker Stripe with Video Masterclass Notice */}
      <div className="mt-2.5 overflow-hidden whitespace-nowrap bg-orange-600/25 text-orange-200 py-1.5 px-3 rounded-xl text-[11px] font-black uppercase tracking-wider border border-orange-500/40 shadow-inner">
        <div className="inline-block animate-marquee">
          🔥 COACH SIMEON & MODELS VIDEO MASTERCLASS • HOW TO USE ALL GYM INSTRUMENTS WITH STEP-BY-STEP INSTRUCTIONS • OVER 60 OUTFIT STYLES & SNEAKERS • SECURE OPAY & PAYSTACK REDIRECT GATEWAY 🇳🇬
        </div>
      </div>
    </div>
  );
}
