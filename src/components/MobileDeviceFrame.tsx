import { useState, useEffect, ReactNode } from 'react';
import { 
  Smartphone, 
  Wifi, 
  Battery, 
  Signal, 
  Maximize2, 
  Minimize2, 
  RotateCw, 
  Sparkles,
  Layers,
  ChevronDown
} from 'lucide-react';

export type DeviceMode = 'iphone' | 'android' | 'fullscreen';
export type DeviceFinish = 'titanium' | 'black' | 'orange';

interface MobileDeviceFrameProps {
  children: ReactNode;
  activeTabTitle?: string;
}

export function MobileDeviceFrame({ children, activeTabTitle }: MobileDeviceFrameProps) {
  const [deviceMode, setDeviceMode] = useState<DeviceMode>('iphone');
  const [deviceFinish, setDeviceFinish] = useState<DeviceFinish>('orange');
  const [zoomLevel, setZoomLevel] = useState<number>(100);
  const [currentTime, setCurrentTime] = useState<string>('9:41');
  const [isRealMobile, setIsRealMobile] = useState<boolean>(false);

  // Update clock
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

  // Detect if browser is on an actual mobile screen (< 768px)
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

  // Frame finish border styles
  const finishStyles = {
    titanium: {
      chassis: 'bg-gradient-to-b from-zinc-700 via-zinc-800 to-zinc-900 border-zinc-500/50 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.5)]',
      accent: 'border-zinc-400/40',
      label: 'Titanium'
    },
    black: {
      chassis: 'bg-gradient-to-b from-slate-900 via-zinc-950 to-black border-zinc-800 shadow-[0_25px_70px_-12px_rgba(0,0,0,0.7)]',
      accent: 'border-zinc-700/50',
      label: 'Space Black'
    },
    orange: {
      chassis: 'bg-gradient-to-b from-orange-600 via-amber-700 to-zinc-900 border-orange-500/50 shadow-[0_25px_70px_-12px_rgba(234,88,12,0.35)]',
      accent: 'border-orange-400/60',
      label: 'Simeon Orange'
    }
  };

  const currentFinish = finishStyles[deviceFinish];

  // If viewing in fullscreen mode (or on real mobile phone)
  if (deviceMode === 'fullscreen' || isRealMobile) {
    return (
      <div className="min-h-screen flex flex-col bg-gradient-to-b from-orange-50 via-amber-50/60 to-orange-100/60 font-sans text-slate-900 antialiased">
        {/* Floating Switcher Toolbar on Desktop if user toggled to fullscreen */}
        {!isRealMobile && (
          <div className="sticky top-0 z-50 bg-slate-900/90 backdrop-blur-md px-4 py-2 text-white flex items-center justify-between text-xs border-b border-white/10">
            <div className="flex items-center space-x-2">
              <span className="font-black text-orange-400 uppercase tracking-wide">Full Mobile View</span>
              <span className="text-zinc-400">• Edge-to-edge smartphone layout</span>
            </div>
            <div className="flex items-center space-x-1.5">
              <button
                onClick={() => setDeviceMode('iphone')}
                className="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-white font-bold transition-colors cursor-pointer"
              >
                🍏 iPhone View
              </button>
              <button
                onClick={() => setDeviceMode('android')}
                className="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-white font-bold transition-colors cursor-pointer"
              >
                🤖 Android View
              </button>
            </div>
          </div>
        )}

        <div className="flex-1 w-full max-w-lg mx-auto flex flex-col relative pb-20">
          {children}
        </div>
      </div>
    );
  }

  // Desktop Framed Smartphone View (iPhone or Android)
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-orange-950/40 to-slate-950 py-6 px-4 flex flex-col items-center justify-start relative overflow-x-hidden selection:bg-orange-500 selection:text-white">
      {/* Background Ambience Glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-orange-500/20 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-amber-500/15 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-10 left-10 w-80 h-80 bg-orange-600/15 rounded-full blur-[100px] pointer-events-none" />

      {/* Top Device Control Panel */}
      <header className="z-20 w-full max-w-3xl mb-5 flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 rounded-2xl bg-zinc-900/80 backdrop-blur-xl border border-zinc-800 shadow-xl text-white">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 rounded-xl bg-orange-500/20 border border-orange-500/40 flex items-center justify-center text-orange-400 font-black">
            <Smartphone className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-xs font-black uppercase tracking-wider text-white">Device Screen View</span>
              <span className="text-[10px] px-2 py-0.2 rounded-full font-bold bg-orange-500/20 text-orange-400 border border-orange-500/30">
                Live Interactive
              </span>
            </div>
            <p className="text-[11px] text-zinc-400 font-medium">
              Toggle between iPhone, Android, and Full Mobile
            </p>
          </div>
        </div>

        {/* View Switcher Tabs */}
        <div className="flex items-center gap-1.5 p-1 rounded-xl bg-black/40 border border-white/5">
          <button
            onClick={() => setDeviceMode('iphone')}
            className={`px-3 py-1.5 rounded-lg text-xs font-black transition-all cursor-pointer ${
              deviceMode === 'iphone'
                ? 'bg-orange-500 text-white shadow-md shadow-orange-500/20'
                : 'text-zinc-400 hover:text-white hover:bg-white/5'
            }`}
          >
            🍏 iPhone 16 Pro
          </button>

          <button
            onClick={() => setDeviceMode('android')}
            className={`px-3 py-1.5 rounded-lg text-xs font-black transition-all cursor-pointer ${
              deviceMode === 'android'
                ? 'bg-orange-500 text-white shadow-md shadow-orange-500/20'
                : 'text-zinc-400 hover:text-white hover:bg-white/5'
            }`}
          >
            🤖 Android Galaxy
          </button>

          <button
            onClick={() => setDeviceMode('fullscreen')}
            className="px-2.5 py-1.5 rounded-lg text-xs font-bold text-zinc-400 hover:text-white hover:bg-white/5 transition-all cursor-pointer"
            title="Expand to Fullscreen Mobile View"
          >
            <Maximize2 className="w-3.5 h-3.5 inline mr-1" />
            <span>Full</span>
          </button>
        </div>

        {/* Finish / Color Switcher & Zoom */}
        <div className="flex items-center space-x-2">
          <div className="flex items-center space-x-1 pl-2 border-l border-zinc-800">
            {(['black', 'titanium', 'orange'] as const).map((finish) => (
              <button
                key={finish}
                onClick={() => setDeviceFinish(finish)}
                className={`w-5 h-5 rounded-full border-2 transition-transform ${
                  finish === 'black' ? 'bg-zinc-900' : finish === 'titanium' ? 'bg-zinc-400' : 'bg-orange-500'
                } ${deviceFinish === finish ? 'border-orange-400 scale-110' : 'border-transparent opacity-70 hover:opacity-100'}`}
                title={`Chassis Finish: ${finish}`}
              />
            ))}
          </div>

          <div className="flex items-center space-x-1 pl-2 border-l border-zinc-800">
            <button
              onClick={() => setZoomLevel(prev => prev === 100 ? 90 : prev === 90 ? 82 : 100)}
              className="px-2 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-[11px] font-bold text-zinc-300 transition-colors"
              title="Scale viewport"
            >
              {zoomLevel}%
            </button>
          </div>
        </div>
      </header>

      {/* Realistic Smartphone Chassis Container */}
      <div 
        className="transition-transform duration-200 origin-top flex justify-center w-full"
        style={{ transform: `scale(${zoomLevel / 100})` }}
      >
        <div className="relative">
          {/* Hardware Buttons on the Chassis Edges */}
          {deviceMode === 'iphone' ? (
            <>
              {/* iPhone Action Button (Left) */}
              <div className="absolute -left-[14px] top-[115px] w-[5px] h-[28px] bg-zinc-700 rounded-l-md" />
              {/* Volume Up (Left) */}
              <div className="absolute -left-[14px] top-[155px] w-[5px] h-[48px] bg-zinc-700 rounded-l-md" />
              {/* Volume Down (Left) */}
              <div className="absolute -left-[14px] top-[215px] w-[5px] h-[48px] bg-zinc-700 rounded-l-md" />
              {/* Power / Siri Button (Right) */}
              <div className="absolute -right-[14px] top-[170px] w-[5px] h-[72px] bg-zinc-700 rounded-r-md" />
            </>
          ) : (
            <>
              {/* Android Volume Rocker (Right) */}
              <div className="absolute -right-[13px] top-[140px] w-[5px] h-[65px] bg-zinc-700 rounded-r-md" />
              {/* Android Power Button (Right) */}
              <div className="absolute -right-[13px] top-[220px] w-[5px] h-[40px] bg-zinc-700 rounded-r-md" />
            </>
          )}

          {/* Main Bezel Body */}
          <div 
            className={`relative p-[11px] transition-all duration-300 ${
              deviceMode === 'iphone' 
                ? 'rounded-[54px] w-[425px]' 
                : 'rounded-[46px] w-[418px]'
            } ${currentFinish.chassis} border-[3px]`}
          >
            {/* Inner Metallic Bezel Ring */}
            <div 
              className={`relative overflow-hidden bg-white text-slate-900 shadow-inner flex flex-col ${
                deviceMode === 'iphone' ? 'rounded-[44px]' : 'rounded-[36px]'
              }`}
              style={{ height: '860px' }}
            >
              {/* Device Status Bar */}
              <div className="relative z-40 bg-white/95 backdrop-blur-md px-6 pt-3 pb-2 flex items-center justify-between select-none shrink-0 border-b border-orange-100/50">
                {/* Status Bar Left: Clock */}
                <div className="w-16">
                  <span className="text-xs font-black text-slate-900 tracking-tight">
                    {currentTime}
                  </span>
                </div>

                {/* Center Hardware Notch / Dynamic Island / Punch Hole */}
                <div className="flex-1 flex justify-center">
                  {deviceMode === 'iphone' ? (
                    /* iPhone Dynamic Island */
                    <div className="h-[26px] w-[105px] bg-black rounded-full flex items-center justify-between px-2.5 shadow-xs">
                      <div className="w-2.5 h-2.5 rounded-full bg-zinc-900/90 flex items-center justify-center">
                        <div className="w-1.5 h-1.5 rounded-full bg-blue-950/60" />
                      </div>
                      <div className="flex items-center space-x-1">
                        <div className="w-2 h-2 rounded-full bg-emerald-500/80 animate-pulse" title="Microphone / Live Track Active" />
                      </div>
                    </div>
                  ) : (
                    /* Android Punch Hole Camera */
                    <div className="w-3.5 h-3.5 rounded-full bg-black ring-2 ring-zinc-800/80 flex items-center justify-center">
                      <div className="w-1.5 h-1.5 rounded-full bg-blue-900/80" />
                    </div>
                  )}
                </div>

                {/* Status Bar Right: Cellular, Wi-Fi & Battery */}
                <div className="w-16 flex items-center justify-end space-x-1.5 text-slate-900">
                  <Signal className="w-3.5 h-3.5" />
                  <Wifi className="w-3.5 h-3.5" />
                  <div className="flex items-center">
                    <span className="text-[9px] font-black mr-0.5">98%</span>
                    <Battery className="w-4 h-4 fill-slate-900" />
                  </div>
                </div>
              </div>

              {/* Scrollable Screen Body */}
              <div className="flex-1 overflow-y-auto overscroll-contain scrollbar-thin scrollbar-thumb-orange-300 hover:scrollbar-thumb-orange-400 pb-20 relative bg-gradient-to-b from-orange-50 via-amber-50/60 to-orange-100/60">
                {children}
              </div>

              {/* Bottom Gesture Bar / Home Indicator */}
              <div className="absolute bottom-0 left-0 right-0 z-50 pointer-events-none pb-2 pt-1 flex justify-center bg-gradient-to-t from-white/90 via-white/50 to-transparent">
                {deviceMode === 'iphone' ? (
                  /* iOS Home Indicator Bar */
                  <div className="w-32 h-1 bg-slate-900 rounded-full opacity-80" />
                ) : (
                  /* Android Gesture Pill */
                  <div className="w-20 h-1 bg-slate-700 rounded-full opacity-70" />
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
