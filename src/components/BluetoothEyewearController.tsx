import React, { useState, useEffect } from 'react';
import { 
  Glasses, 
  Volume2, 
  VolumeX, 
  Play, 
  Pause, 
  SkipForward, 
  SkipBack, 
  Radio, 
  BatteryCharging, 
  Mic, 
  MicOff, 
  Sliders, 
  Sparkles, 
  Activity, 
  Headphones, 
  Check, 
  Flame,
  Music2,
  HelpCircle
} from 'lucide-react';
import { bluetoothAudio, WORKOUT_TRACKS } from '../utils/bluetoothAudioService';
import { BluetoothEyewearState, WorkoutMusicTrack } from '../types';

interface BluetoothEyewearControllerProps {
  onToast: (msg: string) => void;
  compact?: boolean;
}

export function BluetoothEyewearController({ onToast, compact = false }: BluetoothEyewearControllerProps) {
  const [eyewearState, setEyewearState] = useState<BluetoothEyewearState>(bluetoothAudio.state);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [currentTrack, setCurrentTrack] = useState<WorkoutMusicTrack>(WORKOUT_TRACKS[0]);
  const [isConnecting, setIsConnecting] = useState<boolean>(false);
  const [showGestureGuide, setShowGestureGuide] = useState<boolean>(false);

  useEffect(() => {
    const unsubscribe = bluetoothAudio.subscribe((state, playing, track) => {
      setEyewearState({ ...state });
      setIsPlaying(playing);
      setCurrentTrack(track);
    });
    return () => unsubscribe();
  }, []);

  const handleConnectToggle = async () => {
    if (eyewearState.isConnected) {
      bluetoothAudio.disconnectEyewear();
      onToast('Bluetooth smart eyewear disconnected.');
    } else {
      setIsConnecting(true);
      const res = await bluetoothAudio.connectEyewear();
      setIsConnecting(false);
      onToast(res.message);
    }
  };

  const handleAmbientToggle = async () => {
    const active = await bluetoothAudio.toggleAmbientListening();
    onToast(active ? 'Transparency mic active: Hearing gym surroundings.' : 'Transparency mic turned off.');
  };

  const handleGesture = (gesture: 'single_tap' | 'double_tap' | 'triple_tap' | 'long_press') => {
    bluetoothAudio.handleTempleGesture(gesture);
    const names = {
      single_tap: 'Single Tap: Play/Pause toggled',
      double_tap: 'Double Tap: Next track played',
      triple_tap: 'Triple Tap: Voice rep callout triggered',
      long_press: 'Long Press: Ambient transparency mode toggled'
    };
    onToast(names[gesture]);
  };

  return (
    <div className={`bg-white rounded-3xl border border-orange-200/90 shadow-xl overflow-hidden ${compact ? 'p-5' : 'p-6 sm:p-8'} relative`}>
      {/* Subtle Orange Glow Ambient Background */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-br from-orange-400/10 via-amber-300/10 to-transparent rounded-full blur-3xl pointer-events-none" />

      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-orange-100 relative z-10">
        <div className="flex items-center space-x-3.5">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-orange-500 to-amber-500 text-white flex items-center justify-center shadow-md shadow-orange-500/25">
            <Glasses className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-[11px] font-black uppercase tracking-wider text-orange-600 bg-orange-50 px-2.5 py-0.5 rounded-full border border-orange-200">
                Audio Eyewear Link
              </span>
              <span className={`inline-flex items-center text-[10px] font-extrabold px-2 py-0.5 rounded-full ${
                eyewearState.isConnected 
                  ? 'bg-emerald-100 text-emerald-800 border border-emerald-300' 
                  : 'bg-slate-100 text-slate-600'
              }`}>
                <span className={`w-1.5 h-1.5 rounded-full mr-1.5 ${eyewearState.isConnected ? 'bg-emerald-500 animate-pulse' : 'bg-slate-400'}`} />
                {eyewearState.isConnected ? 'Connected & Active' : 'Standby / Paired'}
              </span>
            </div>
            <h3 className="text-xl font-black text-slate-900 mt-1">
              Bluetooth Smart Eyewear & Live Music
            </h3>
          </div>
        </div>

        {/* Connect Action & Status Badges */}
        <div className="flex items-center space-x-2.5 flex-wrap">
          {eyewearState.isConnected && (
            <div className="flex items-center space-x-2 bg-orange-50/70 border border-orange-200 px-3 py-1.5 rounded-xl text-xs font-bold text-slate-800">
              <BatteryCharging className="w-4 h-4 text-emerald-600" />
              <span>{eyewearState.batteryLevel}%</span>
              <span className="text-slate-300">|</span>
              <span className="text-orange-700">{eyewearState.latencyMs}ms Low Latency</span>
            </div>
          )}

          <button
            onClick={handleConnectToggle}
            disabled={isConnecting}
            className={`px-4 py-2.5 rounded-2xl font-black text-xs uppercase tracking-wider transition-all shadow-sm active:scale-95 flex items-center space-x-2 cursor-pointer ${
              eyewearState.isConnected
                ? 'bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-300'
                : 'bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white shadow-orange-500/30'
            }`}
          >
            <Glasses className="w-4 h-4" />
            <span>{isConnecting ? 'Connecting...' : eyewearState.isConnected ? 'Disconnect Glasses' : 'Connect Smart Eyewear'}</span>
          </button>
        </div>
      </div>

      {/* Main Music & Eyewear Body */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-6 relative z-10">
        
        {/* Left Column: Live Workout Music Player (7 cols) */}
        <div className="lg:col-span-7 bg-gradient-to-br from-slate-950 via-slate-900 to-orange-950/80 rounded-3xl p-6 text-white shadow-2xl border border-orange-500/30 flex flex-col justify-between">
          
          {/* Top Track Info */}
          <div>
            <div className="flex items-center justify-between text-xs font-bold text-orange-400 mb-3">
              <div className="flex items-center space-x-1.5">
                <Music2 className="w-4 h-4 text-orange-500" />
                <span className="uppercase tracking-wider">Coach Simeon Workout Hype Radio</span>
              </div>
              <span className="px-2.5 py-0.5 rounded-full bg-orange-500/20 text-orange-300 border border-orange-500/40 text-[10px] font-black">
                {currentTrack.genre} • {currentTrack.bpm} BPM
              </span>
            </div>

            <h4 className="text-xl sm:text-2xl font-black text-white tracking-tight leading-snug">
              {currentTrack.title}
            </h4>
            <p className="text-sm font-medium text-slate-300 mt-1">
              {currentTrack.artist}
            </p>
          </div>

          {/* Animated Waveform Visualizer */}
          <div className="my-6 py-4 px-3 rounded-2xl bg-black/40 border border-orange-500/20 flex items-center justify-center space-x-1.5 h-20">
            {[45, 75, 90, 30, 85, 100, 60, 40, 95, 70, 80, 50, 100, 65, 85, 40, 75, 90, 60, 30].map((h, i) => (
              <div
                key={i}
                className={`w-1.5 rounded-full transition-all duration-200 ${
                  isPlaying 
                    ? 'bg-gradient-to-t from-orange-500 to-amber-300 animate-pulse' 
                    : 'bg-slate-700'
                }`}
                style={{
                  height: isPlaying ? `${Math.max(15, (h * (i % 2 === 0 ? 0.9 : 1.1)))}%` : '20%',
                  animationDelay: `${(i * 0.08)}s`
                }}
              />
            ))}
          </div>

          {/* Playback Controls */}
          <div className="space-y-4">
            <div className="flex items-center justify-center space-x-4">
              <button
                onClick={() => bluetoothAudio.prevTrack()}
                className="w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-all cursor-pointer active:scale-90"
                title="Previous Track"
              >
                <SkipBack className="w-5 h-5" />
              </button>

              <button
                onClick={() => bluetoothAudio.togglePlayMusic()}
                className="w-16 h-16 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-slate-950 font-black flex items-center justify-center shadow-lg shadow-orange-500/40 transition-all cursor-pointer active:scale-95"
                title={isPlaying ? "Pause Music" : "Play Workout Hype"}
              >
                {isPlaying ? <Pause className="w-7 h-7 fill-slate-950 text-slate-950" /> : <Play className="w-7 h-7 fill-slate-950 text-slate-950 ml-1" />}
              </button>

              <button
                onClick={() => bluetoothAudio.nextTrack()}
                className="w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-all cursor-pointer active:scale-90"
                title="Next Track"
              >
                <SkipForward className="w-5 h-5" />
              </button>
            </div>

            {/* Volume Slider & Ambient Mic Pass-Through */}
            <div className="flex items-center justify-between pt-2 border-t border-white/10 text-xs font-semibold text-slate-300 gap-3">
              <div className="flex items-center space-x-2 flex-1 max-w-xs">
                {eyewearState.volume === 0 ? (
                  <VolumeX className="w-4 h-4 text-slate-400 shrink-0" />
                ) : (
                  <Volume2 className="w-4 h-4 text-orange-400 shrink-0" />
                )}
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={eyewearState.volume}
                  onChange={(e) => bluetoothAudio.setVolume(Number(e.target.value))}
                  className="w-full accent-orange-500 h-1.5 bg-slate-700 rounded-lg cursor-pointer"
                />
                <span className="w-8 text-right font-mono text-[11px]">{eyewearState.volume}%</span>
              </div>

              {/* Ambient Transparency Button */}
              <button
                onClick={handleAmbientToggle}
                className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  eyewearState.isListeningAmbient
                    ? 'bg-emerald-500 text-slate-950 font-black shadow-md shadow-emerald-500/30'
                    : 'bg-white/10 hover:bg-white/20 text-slate-200'
                }`}
                title="Hear gym surroundings through smart glass mic"
              >
                {eyewearState.isListeningAmbient ? <Mic className="w-3.5 h-3.5" /> : <MicOff className="w-3.5 h-3.5 text-slate-400" />}
                <span className="hidden sm:inline">Ambient Mic</span>
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Eyewear Controls, Temple Gestures & EQ (5 cols) */}
        <div className="lg:col-span-5 space-y-5">
          
          {/* Eyewear EQ Presets */}
          <div className="bg-orange-50/60 rounded-2xl p-5 border border-orange-200/90">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-black uppercase tracking-wider text-orange-900 flex items-center">
                <Sliders className="w-3.5 h-3.5 mr-1.5 text-orange-600" />
                Audio EQ Tuning
              </span>
              <span className="text-[10px] font-bold text-orange-700 bg-orange-100 px-2 py-0.5 rounded-md">
                Dual Micro-Speakers
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2">
              {(['Afrobeats Bass Boost', 'Heavy Iron Power', 'Cardio Treble', 'Vocal Motivation'] as const).map((eq) => (
                <button
                  key={eq}
                  onClick={() => bluetoothAudio.setEqPreset(eq)}
                  className={`p-2.5 rounded-xl text-xs font-bold transition-all text-left flex items-center justify-between cursor-pointer ${
                    eyewearState.eqPreset === eq
                      ? 'bg-orange-500 text-white shadow-sm shadow-orange-500/25'
                      : 'bg-white hover:bg-orange-100/70 text-slate-700 border border-orange-100'
                  }`}
                >
                  <span className="truncate mr-1">{eq}</span>
                  {eyewearState.eqPreset === eq && <Check className="w-3.5 h-3.5 shrink-0" />}
                </button>
              ))}
            </div>
          </div>

          {/* Eyewear Temple Touch Gestures Controller (Simulate physical taps on glasses frame) */}
          <div className="bg-slate-900 rounded-2xl p-5 text-white border border-slate-800 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-orange-400 block">
                  Smart Eyewear Touch Bar
                </span>
                <h4 className="text-sm font-black text-white">
                  Right Temple Touch Sensor
                </h4>
              </div>
              <button
                onClick={() => setShowGestureGuide(!showGestureGuide)}
                className="text-slate-400 hover:text-white transition-colors"
                title="Touch sensor instructions"
              >
                <HelpCircle className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs text-slate-300 mb-3.5 leading-relaxed font-normal">
              Tap the simulated sensors below as if tapping your physical Bluetooth smart glasses frame during lifts:
            </p>

            <div className="grid grid-cols-2 gap-2.5">
              <button
                onClick={() => handleGesture('single_tap')}
                className="p-3 rounded-xl bg-slate-800 hover:bg-orange-600/80 border border-slate-700 text-xs font-bold text-center transition-all cursor-pointer active:scale-95"
              >
                <span className="block text-orange-300 text-[10px] uppercase font-mono">1x Tap</span>
                Play / Pause
              </button>

              <button
                onClick={() => handleGesture('double_tap')}
                className="p-3 rounded-xl bg-slate-800 hover:bg-orange-600/80 border border-slate-700 text-xs font-bold text-center transition-all cursor-pointer active:scale-95"
              >
                <span className="block text-orange-300 text-[10px] uppercase font-mono">2x Tap</span>
                Skip Next Track
              </button>

              <button
                onClick={() => handleGesture('triple_tap')}
                className="p-3 rounded-xl bg-slate-800 hover:bg-orange-600/80 border border-slate-700 text-xs font-bold text-center transition-all cursor-pointer active:scale-95"
              >
                <span className="block text-orange-300 text-[10px] uppercase font-mono">3x Tap</span>
                Callout Rep Count
              </button>

              <button
                onClick={() => handleGesture('long_press')}
                className="p-3 rounded-xl bg-slate-800 hover:bg-orange-600/80 border border-slate-700 text-xs font-bold text-center transition-all cursor-pointer active:scale-95"
              >
                <span className="block text-orange-300 text-[10px] uppercase font-mono">Hold 2s</span>
                Ambient Mic On/Off
              </button>
            </div>
          </div>

          {/* Coach Simeon Voice Prompts in Eyewear */}
          <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-xs text-slate-800 space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-extrabold text-amber-900 flex items-center">
                <Radio className="w-3.5 h-3.5 mr-1.5 text-amber-600 animate-pulse" />
                Whispered Audio Coaching Prompts
              </span>
              <button
                onClick={() => bluetoothAudio.calloutReps(12)}
                className="px-2.5 py-1 rounded-lg bg-amber-200/80 hover:bg-amber-300 text-amber-950 font-bold text-[10px] transition-colors cursor-pointer"
              >
                Test Voice
              </button>
            </div>
            <p className="text-slate-600 text-[11px] leading-relaxed font-normal">
              Coach Simeon speaks real-time form cues and countdown alerts directly through the directional open-ear micro-speakers on your smart frames while your workout tunes keep pumping!
            </p>
          </div>

        </div>

      </div>
    </div>
  );
}
