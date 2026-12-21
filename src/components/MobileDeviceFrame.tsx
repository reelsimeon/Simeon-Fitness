import { useState, useEffect, useRef, ReactNode } from 'react';
import {
  Smartphone,
  Wifi,
  Battery,
  Signal,
  Maximize2
} from 'lucide-react';
import { SimeonBrandBanner } from './SimeonBrandBanner';

export type DeviceMode = 'iphone' | 'android' | 'fullscreen';
export type DeviceFinish = 'liquid_glass' | 'titanium' | 'orange';

interface MobileDeviceFrameProps {
  children: ReactNode;
  pinnedHeader?: ReactNode;
  activeTabTitle?: string;
}

export function MobileDeviceFrame({ children, pinnedHeader }: MobileDeviceFrameProps) {
  const [deviceMode, setDeviceMode] = useState<DeviceMode>('iphone');
  const [deviceFinish, setDeviceFinish] = useState<DeviceFinish>('liquid_glass');
  const [zoomLevel, setZoomLevel] = useState<number>(100);
  const [currentTime, setCurrentTime] = useState<string>('9:41');
  const [isRealMobile, setIsRealMobile] = useState<boolean>(false);
  const [pinnedHeight, setPinnedHeight] = useState<number>(126);
  const pinnedHeaderRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      const hours = now.getHours();
      const minutes = now.getMinutes().toString().padStart(2, '0');
      setCurrentTime(`${hours}:${minutes}`);
    };
    updateClock();
    const interval = setInterval(updateClock, 10000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const checkScreen = () => {
      const isMobile = window.innerWidth < 768;
      setIsRealMobile(isMobile);
      if (isMobile) {
        setDeviceMode('fullscreen');
      }
    };
    checkScreen();
    window.addEventListener('resize', checkScreen);
    return () => window.removeEventListener('resize', checkScreen);
  }, []);

  // Measure fixed Layer 2 + Layer 3 stack height in fullscreen/mobile mode for exact responsive offset
  useEffect(() => {
    const el = pinnedHeaderRef.current;
    if (!el || (deviceMode !== 'fullscreen' && !isRealMobile)) return;

    const updateHeight = () => {
      setPinnedHeight(el.getBoundingClientRect().height || 126);
    };
    updateHeight();

    if (typeof ResizeObserver !== 'undefined') {
      const observer = new ResizeObserver(updateHeight);
      observer.observe(el);
      return () => observer.disconnect();
    }
    window.addEventListener('resize', updateHeight);
    return () => window.removeEventListener('resize', updateHeight);
  }, [deviceMode, isRealMobile, pinnedHeader]);

  const finishStyles: Record<DeviceFinish, { chassis: string; label: string }> = {
    liquid_glass: {
      chassis:
        'bg-gradient-to-b from-slate-200/80 via-white/70 to-slate-300/80 backdrop-blur-2xl border-white/90 shadow-[0_32px_80px_-18px_rgba(15,23,42,0.55),inset_0_1px_1px_rgba(255,255,255,0.95)]',
      label: 'Clear Liquid Glass'
    },
    titanium: {
      chassis:
        'bg-gradient-to-b from-zinc-600 via-zinc-800 to-zinc-900 border-zinc-400/50 shadow-[0_28px_70px_-15px_rgba(0,0,0,0.65)]',
      label: 'Natural Titanium'
    },
    orange: {
      chassis:
        'bg-gradient-to-b from-orange-500 via-amber-700 to-zinc-900 border-orange-300/70 shadow-[0_28px_75px_-12px_rgba(234,88,12,0.4)]',
      label: 'SF Flame'
    }
  };

  const currentFinish = finishStyles[deviceFinish];

  // Fullscreen / Native iPhone Screen Mode
  if (deviceMode === 'fullscreen' || isRealMobile) {
    const desktopBarOffset = !isRealMobile ? 44 : 0;

    return (
      <div className="min-h-screen flex flex-col bg-gradient-to-b from-orange-50 via-white to-amber-50/70 font-sans text-slate-900 antialiased relative overflow-x-hidden">
        {/* Ambient refractive liquid glass orbs */}
        <div className="fixed -top-24 -right-24 w-72 h-72 rounded-full bg-orange-400/20 blur-3xl pointer-events-none" />
        <div className="fixed top-1/3 -left-24 w-64 h-64 rounded-full bg-amber-300/20 blur-3xl pointer-events-none" />

        {/* Desktop Full-App Mode Switcher Bar (Layer 1 equivalent on Desktop Fullscreen) */}
        {!isRealMobile && (
          <div className="fixed top-0 left-0 right-0 z-50 h-11 liquid-glass-dark px-4 text-white flex items-center justify-between text-xs">
            <div className="flex items-center space-x-2">
              <span className="font-black text-orange-400 uppercase tracking-wide whitespace-nowrap">
                Full App View
              </span>
              <span className="text-zinc-300 hidden sm:inline">• 2026 Clear Liquid Glass</span>
            </div>
            <div className="flex items-center space-x-1.5">
              <button
                onClick={() => setDeviceMode('iphone')}
                className="px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold transition-colors cursor-pointer whitespace-nowrap"
              >
                iPhone 2026
              </button>
              <button
                onClick={() => setDeviceMode('android')}
                className="px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold transition-colors cursor-pointer whitespace-nowrap"
              >
                Android
              </button>
            </div>
          </div>
        )}

        {/* Permanently Fixed Layer 2 (Header) & Layer 3 (Animated SIMEON FITNESS Ribbon) */}
        {pinnedHeader && (
          <div
            ref={pinnedHeaderRef}
            style={{ top: `${desktopBarOffset}px` }}
            className={`fixed left-0 right-0 z-40 bg-white/85 backdrop-blur-2xl border-b border-white/90 shadow-[0_10px_28px_-14px_rgba(15,23,42,0.18)] ${
              isRealMobile ? 'pt-[env(safe-area-inset-top)]' : ''
            }`}
          >
            <div className="w-full max-w-5xl mx-auto">
              {pinnedHeader}
            </div>
          </div>
        )}

        {/* Scrollable Content Scrolls Cleanly Underneath Fixed Layer 2 & Layer 3 */}
        <div
          className="flex-1 w-full max-w-5xl mx-auto flex flex-col relative pb-24"
          style={{ paddingTop: `${desktopBarOffset + (pinnedHeader ? pinnedHeight : 0)}px` }}
        >
          <SimeonBrandBanner variant="mobile-compact" />
          {children}
        </div>
      </div>
    );
  }

  // Desktop View: Giant SIMEON FITNESS Banner ABOVE the 2026 iPhone Clear Liquid Glass Frame
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-zinc-900 to-orange-950/80 py-5 px-4 flex flex-col items-center justify-start relative overflow-x-hidden selection:bg-orange-500 selection:text-white">
      {/* Subtle Architectural Refractive Lighting */}
      <div className="absolute top-12 left-1/2 -translate-x-1/2 w-[720px] h-[420px] bg-orange-500/18 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-10 right-16 w-96 h-96 bg-amber-400/12 rounded-full blur-[130px] pointer-events-none" />

      {/* Giant SIMEON FITNESS Brand Header Positioned Prominently ABOVE the App */}
      <SimeonBrandBanner variant="desktop-above" />

      {/* Compact Liquid Glass Device Controls Bar */}
      <div className="z-20 w-full max-w-2xl mb-5 flex flex-wrap items-center justify-between gap-2.5 px-4 py-2 rounded-[22px] liquid-glass-dark text-white">
        <div className="flex items-center space-x-2.5">
          <div className="w-8 h-8 rounded-xl bg-orange-500/20 border border-orange-400/40 flex items-center justify-center text-orange-400">
            <Smartphone className="w-4 h-4" />
          </div>
          <div>
            <span className="text-xs font-black uppercase tracking-wider text-white block leading-tight">
              2026 Liquid Glass iPhone
            </span>
            <span className="text-[10px] text-zinc-300 font-medium">
              {currentFinish.label} Chassis
            </span>
          </div>
        </div>

        <div className="flex items-center gap-1 p-1 rounded-2xl bg-black/35 border border-white/10">
          <button
            onClick={() => setDeviceMode('iphone')}
            className={`px-3 py-1.5 rounded-xl text-xs font-black transition-all cursor-pointer whitespace-nowrap ${
              deviceMode === 'iphone'
                ? 'bg-orange-500 text-white shadow-sm'
                : 'text-zinc-300 hover:text-white hover:bg-white/10'
            }`}
          >
            iPhone 17 Liquid
          </button>
          <button
            onClick={() => setDeviceMode('android')}
            className={`px-3 py-1.5 rounded-xl text-xs font-black transition-all cursor-pointer whitespace-nowrap ${
              deviceMode === 'android'
                ? 'bg-orange-500 text-white shadow-sm'
                : 'text-zinc-300 hover:text-white hover:bg-white/10'
            }`}
          >
            Android
          </button>
          <button
            onClick={() => setDeviceMode('fullscreen')}
            className="px-3 py-1.5 rounded-xl text-xs font-bold text-zinc-300 hover:text-white hover:bg-white/10 transition-all cursor-pointer whitespace-nowrap inline-flex items-center"
            title="Expand to full-width view"
          >
            <Maximize2 className="w-3.5 h-3.5 mr-1" />
            <span>Full App</span>
          </button>
        </div>

        <div className="flex items-center space-x-2">
          <div className="flex items-center space-x-1.5 pl-2 border-l border-white/15">
            {(['liquid_glass', 'titanium', 'orange'] as const).map((finish) => (
              <button
                key={finish}
                onClick={() => setDeviceFinish(finish)}
                className={`w-5 h-5 rounded-full border-2 transition-transform cursor-pointer ${
                  finish === 'liquid_glass'
                    ? 'bg-slate-200'
                    : finish === 'titanium'
                    ? 'bg-zinc-600'
                    : 'bg-orange-500'
                } ${deviceFinish === finish ? 'border-orange-400 scale-110' : 'border-white/30 opacity-75 hover:opacity-100'}`}
                title={`Chassis: ${finish}`}
              />
            ))}
          </div>

          <button
            onClick={() => setZoomLevel((prev) => (prev === 100 ? 90 : prev === 90 ? 82 : 100))}
            className="px-2.5 py-1 rounded-xl bg-white/10 hover:bg-white/20 text-[11px] font-bold text-zinc-200 tabular-nums transition-colors cursor-pointer"
            title="Scale viewport"
          >
            {zoomLevel}%
          </button>
        </div>
      </div>

      {/* Realistic 2026 Clear Liquid Glass iPhone Chassis */}
      <div
        className="transition-transform duration-200 origin-top flex justify-center w-full"
        style={{ transform: `scale(${zoomLevel / 100})` }}
      >
        <div className="relative">
          {deviceMode === 'iphone' ? (
            <>
              <div className="absolute -left-[12px] top-[115px] w-[4px] h-[28px] bg-white/50 rounded-l-md" />
              <div className="absolute -left-[12px] top-[155px] w-[4px] h-[48px] bg-white/50 rounded-l-md" />
              <div className="absolute -left-[12px] top-[215px] w-[4px] h-[48px] bg-white/50 rounded-l-md" />
              <div className="absolute -right-[12px] top-[170px] w-[4px] h-[72px] bg-white/50 rounded-r-md" />
            </>
          ) : (
            <>
              <div className="absolute -right-[11px] top-[140px] w-[4px] h-[65px] bg-zinc-500 rounded-r-md" />
              <div className="absolute -right-[11px] top-[220px] w-[4px] h-[40px] bg-zinc-500 rounded-r-md" />
            </>
          )}

          {/* Outer Chassis Frame */}
          <div
            className={`relative p-[10px] transition-all duration-300 border-[2px] ${
              deviceMode === 'iphone'
                ? 'rounded-[56px] w-[428px]'
                : 'rounded-[44px] w-[420px]'
            } ${currentFinish.chassis}`}
          >
            {/* Inner Clear Liquid Glass Screen Viewport */}
            <div
              className={`relative overflow-hidden bg-gradient-to-b from-orange-50/90 via-white/95 to-amber-50/85 text-slate-900 shadow-inner flex flex-col ${
                deviceMode === 'iphone' ? 'rounded-[46px]' : 'rounded-[36px]'
              }`}
              style={{ height: '860px' }}
            >
              {/* Layer 1: iOS 26 Clear Liquid Status Bar */}
              <div className="relative z-50 bg-white/85 backdrop-blur-2xl px-6 pt-3 pb-2 flex items-center justify-between select-none shrink-0 border-b border-white/80">
                <div className="w-16">
                  <span className="text-xs font-black text-slate-900 tracking-tight tabular-nums">
                    {currentTime}
                  </span>
                </div>

                <div className="flex-1 flex justify-center">
                  {deviceMode === 'iphone' ? (
                    <div className="h-[26px] w-[108px] bg-slate-950 rounded-full flex items-center justify-between px-3 shadow-sm border border-white/10">
                      <div className="w-2.5 h-2.5 rounded-full bg-zinc-800 flex items-center justify-center">
                        <div className="w-1.5 h-1.5 rounded-full bg-indigo-950" />
                      </div>
                      <span className="text-[9px] font-black tracking-wider text-orange-400">SF</span>
                    </div>
                  ) : (
                    <div className="w-3.5 h-3.5 rounded-full bg-black ring-2 ring-zinc-700/70" />
                  )}
                </div>

                <div className="w-16 flex items-center justify-end space-x-1.5 text-slate-900">
                  <Signal className="w-3.5 h-3.5" />
                  <Wifi className="w-3.5 h-3.5" />
                  <div className="flex items-center tabular-nums">
                    <span className="text-[9px] font-black mr-0.5">98%</span>
                    <Battery className="w-4 h-4 fill-slate-900" />
                  </div>
                </div>
              </div>

              {/* Layer 2 & Layer 3: Permanently Pinned Top Stack Directly Below Status Bar */}
              {pinnedHeader && (
                <div className="relative z-40 shrink-0 bg-white/85 backdrop-blur-2xl border-b border-white/90 shadow-[0_8px_24px_-12px_rgba(15,23,42,0.14)]">
                  {pinnedHeader}
                </div>
              )}

              {/* Scrollable Screen Body (Scrolls Underneath Layers 1-3) */}
              <div className="flex-1 overflow-y-auto overscroll-contain scrollbar-none pb-24 relative">
                {/* Ambient Behind-Glass Kinetic SIMEON FITNESS Layer */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none sticky top-1/2 -translate-y-1/2 h-0 overflow-visible flex items-center justify-center select-none"
                >
                  <span className="animate-simeon-depth font-brand-kinetic text-6xl font-extrabold uppercase tracking-tighter text-orange-500/[0.06] whitespace-nowrap -rotate-12">
                    SIMEON FITNESS
                  </span>
                </div>
                {children}
              </div>

              {/* Bottom iOS 26 Home Indicator */}
              <div className="absolute bottom-0 left-0 right-0 z-50 pointer-events-none pb-2 pt-2 flex justify-center bg-gradient-to-t from-white/75 via-white/30 to-transparent">
                {deviceMode === 'iphone' ? (
                  <div className="w-32 h-1 bg-slate-900/75 rounded-full" />
                ) : (
                  <div className="w-20 h-1 bg-slate-700/75 rounded-full" />
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
