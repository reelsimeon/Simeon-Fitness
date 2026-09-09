import { useState, useEffect } from 'react';
import { Play, Pause, RotateCcw, Activity, ShieldCheck, Sparkles, FastForward } from 'lucide-react';

export type ExerciseAnimationType = 
  | 'squat'
  | 'pushup'
  | 'row'
  | 'shoulder_press'
  | 'rdl'
  | 'bicep_curl'
  | 'plank'
  | 'kettlebell_swing'
  | 'skipping'
  | 'bench_press'
  | 'lunges'
  | 'band_pullapart';

interface AnimatedFitnessModelProps {
  exerciseType?: ExerciseAnimationType | string;
  exerciseName?: string;
  focusMuscles?: string;
  compact?: boolean;
  autoPlay?: boolean;
}

// Map any exercise title or string to one of our animation types
export function detectAnimationType(name: string): ExerciseAnimationType {
  const lower = name.toLowerCase();
  if (lower.includes('squat') || lower.includes('goblet')) return 'squat';
  if (lower.includes('push-up') || lower.includes('push up') || lower.includes('floor press')) return 'pushup';
  if (lower.includes('row') || lower.includes('pull-up') || lower.includes('lat')) return 'row';
  if (lower.includes('shoulder') || lower.includes('overhead press') || lower.includes('military')) return 'shoulder_press';
  if (lower.includes('deadlift') || lower.includes('rdl') || lower.includes('good morning')) return 'rdl';
  if (lower.includes('curl') || lower.includes('bicep') || lower.includes('hammer')) return 'bicep_curl';
  if (lower.includes('plank') || lower.includes('core') || lower.includes('hold')) return 'plank';
  if (lower.includes('swing') || lower.includes('kettlebell')) return 'kettlebell_swing';
  if (lower.includes('skip') || lower.includes('rope') || lower.includes('jump') || lower.includes('cardio')) return 'skipping';
  if (lower.includes('bench') || lower.includes('incline') || lower.includes('chest press')) return 'bench_press';
  if (lower.includes('lunge') || lower.includes('step') || lower.includes('march') || lower.includes('farmer')) return 'lunges';
  if (lower.includes('band') || lower.includes('pull-apart') || lower.includes('rear delt')) return 'band_pullapart';
  return 'squat';
}

export function AnimatedFitnessModel({
  exerciseType,
  exerciseName = 'Form Demonstration',
  focusMuscles = 'Target Muscles',
  compact = false,
  autoPlay = true
}: AnimatedFitnessModelProps) {
  const [isPlaying, setIsPlaying] = useState(autoPlay);
  const [speed, setSpeed] = useState<number>(1);
  const [cycleProgress, setCycleProgress] = useState(0); // 0 to 100

  // Resolve type
  const activeType: ExerciseAnimationType = exerciseType 
    ? (exerciseType as ExerciseAnimationType) 
    : detectAnimationType(exerciseName);

  // Animation cycle timer
  useEffect(() => {
    if (!isPlaying) return;
    const intervalTime = 30 / speed;
    const timer = setInterval(() => {
      setCycleProgress((prev) => (prev >= 100 ? 0 : prev + 1.2));
    }, intervalTime);
    return () => clearInterval(timer);
  }, [isPlaying, speed]);

  // Derive phase from progress (sine wave cycle: 0 -> 50 eccentric, 50-60 hold, 60-100 concentric)
  const normalizedPhase = Math.sin((cycleProgress / 100) * Math.PI * 2);
  const phaseLabel = cycleProgress < 45 
    ? 'Eccentric (Controlled Lowering)' 
    : cycleProgress < 55 
    ? 'Isometric (Deep Contraction Hold)' 
    : 'Concentric (Power Drive Up)';

  // Height / offset translations based on cycle progress
  const depthFactor = (Math.sin((cycleProgress / 100) * Math.PI * 2 - Math.PI / 2) + 1) / 2; // 0 to 1

  return (
    <div className={`relative bg-gradient-to-b from-slate-900 via-slate-800 to-slate-950 rounded-2xl overflow-hidden border border-emerald-500/20 shadow-lg text-white ${compact ? 'p-3' : 'p-4 sm:p-5'}`}>
      {/* Top Controls & Status Bar */}
      <div className="flex items-center justify-between gap-2 mb-3">
        <div className="flex items-center space-x-2 min-w-0">
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse shrink-0" />
          <div className="min-w-0">
            <span className="text-[10px] font-black tracking-wider text-emerald-400 uppercase block leading-none">
              Animated Form Guide
            </span>
            <h4 className="text-xs sm:text-sm font-bold text-white truncate leading-tight">
              {exerciseName}
            </h4>
          </div>
        </div>

        {/* Speed & Playback Controls */}
        <div className="flex items-center space-x-1.5 shrink-0">
          <button
            onClick={() => setSpeed((s) => (s === 1 ? 0.5 : s === 0.5 ? 1.5 : 1))}
            className="px-2 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-[10px] font-bold text-emerald-300 transition-colors flex items-center space-x-1"
            title="Toggle playback speed"
          >
            <FastForward className="w-3 h-3" />
            <span>{speed}x</span>
          </button>
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="p-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-white transition-colors"
            title={isPlaying ? 'Pause model' : 'Play model'}
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-current" />}
          </button>
          <button
            onClick={() => setCycleProgress(0)}
            className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-slate-300 transition-colors"
            title="Restart cycle"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Main Animated Visual Canvas (Vector Athletic Figure) */}
      <div className={`relative flex items-center justify-center overflow-hidden rounded-xl bg-slate-950/70 border border-white/5 ${compact ? 'h-44' : 'h-56 sm:h-64'}`}>
        {/* Subtle Gym Grid & Glow Backdrop */}
        <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#10b981_1px,transparent_1px)] [background-size:16px_16px]" />
        <div className="absolute bottom-0 inset-x-0 h-1/3 bg-gradient-to-t from-emerald-500/10 to-transparent pointer-events-none" />

        {/* Dynamic Floor Platform */}
        <div className="absolute bottom-4 inset-x-8 h-1 bg-gradient-to-r from-transparent via-emerald-500/40 to-transparent rounded-full shadow-[0_0_12px_rgba(16,185,129,0.5)]" />

        {/* The Animated SVG Athletic Avatar */}
        <svg 
          viewBox="0 0 200 200" 
          className="w-full h-full max-h-[92%] select-none transition-transform duration-75"
        >
          <defs>
            {/* Athletic gradient definitions */}
            <linearGradient id="bodyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#10b981" />
              <stop offset="100%" stopColor="#047857" />
            </linearGradient>
            <linearGradient id="jointGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fbbf24" />
              <stop offset="100%" stopColor="#f59e0b" />
            </linearGradient>
            <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="3" result="glow" />
              <feComposite in="SourceGraphic" in2="glow" operator="over" />
            </filter>
          </defs>

          {/* RENDER DIVERSE EXERCISE MOVEMENTS */}

          {/* 1. SQUAT / GOBLET SQUAT */}
          {activeType === 'squat' && (() => {
            const hipY = 110 + depthFactor * 32;
            const kneeY = 145 + depthFactor * 10;
            const torsoY = 70 + depthFactor * 32;
            return (
              <g>
                {/* Torso & Head */}
                <circle cx="100" cy={torsoY - 26} r="10" fill="#f8fafc" stroke="#10b981" strokeWidth="2.5" />
                <line x1="100" y1={torsoY - 16} x2="100" y2={hipY} stroke="#10b981" strokeWidth="9" strokeLinecap="round" />
                
                {/* Arms holding weight */}
                <line x1="100" y1={torsoY - 8} x2="90" y2={torsoY + 8} stroke="#34d399" strokeWidth="5" strokeLinecap="round" />
                <line x1="100" y1={torsoY - 8} x2="110" y2={torsoY + 8} stroke="#34d399" strokeWidth="5" strokeLinecap="round" />
                {/* Dumbbell / Water Keg */}
                <rect x="91" y={torsoY} width="18" height="14" rx="3" fill="#f59e0b" filter="url(#glow)" />

                {/* Left Leg */}
                <line x1="94" y1={hipY} x2={78 - depthFactor * 8} y2={kneeY} stroke="#10b981" strokeWidth="8" strokeLinecap="round" />
                <line x1={78 - depthFactor * 8} y1={kneeY} x2="80" y2="182" stroke="#047857" strokeWidth="7" strokeLinecap="round" />
                
                {/* Right Leg */}
                <line x1="106" y1={hipY} x2={122 + depthFactor * 8} y2={kneeY} stroke="#10b981" strokeWidth="8" strokeLinecap="round" />
                <line x1={122 + depthFactor * 8} y1={kneeY} x2="120" y2="182" stroke="#047857" strokeWidth="7" strokeLinecap="round" />

                {/* Feet */}
                <ellipse cx="76" cy="184" rx="8" ry="3" fill="#f59e0b" />
                <ellipse cx="124" cy="184" rx="8" ry="3" fill="#f59e0b" />

                {/* Muscle Activation Glow Indicators */}
                <circle cx={78 - depthFactor * 8} cy={kneeY - 14} r="5" fill="#f59e0b" opacity={0.6 + depthFactor * 0.4} filter="url(#glow)" />
                <circle cx={122 + depthFactor * 8} cy={kneeY - 14} r="5" fill="#f59e0b" opacity={0.6 + depthFactor * 0.4} filter="url(#glow)" />
              </g>
            );
          })()}

          {/* 2. PUSHUP */}
          {activeType === 'pushup' && (() => {
            const chestDrop = depthFactor * 24;
            const shoulderY = 120 + chestDrop;
            const hipY = 132 + chestDrop * 0.7;
            return (
              <g>
                <circle cx="55" cy={shoulderY - 14} r="9" fill="#f8fafc" stroke="#10b981" strokeWidth="2" />
                {/* Body line (rigid spine) */}
                <line x1="65" y1={shoulderY} x2="115" y2={hipY} stroke="#10b981" strokeWidth="8" strokeLinecap="round" />
                <line x1="115" y1={hipY} x2="165" y2="168" stroke="#047857" strokeWidth="7" strokeLinecap="round" />
                
                {/* Arm bending at elbow */}
                <line x1="72" y1={shoulderY} x2={82 + depthFactor * 10} y2={148 + chestDrop * 0.4} stroke="#34d399" strokeWidth="6" strokeLinecap="round" />
                <line x1={82 + depthFactor * 10} y1={148 + chestDrop * 0.4} x2="80" y2="175" stroke="#34d399" strokeWidth="6" strokeLinecap="round" />

                {/* Hands & Toes Contact */}
                <circle cx="80" cy="176" r="4" fill="#f59e0b" />
                <circle cx="166" cy="169" r="4" fill="#f59e0b" />

                {/* Chest & Tricep Activation */}
                <circle cx="72" cy={shoulderY + 6} r="6" fill="#f59e0b" opacity={0.8} filter="url(#glow)" />
              </g>
            );
          })()}

          {/* 3. BENT-OVER ROW */}
          {activeType === 'row' && (() => {
            const pullFactor = 1 - depthFactor; // pulls up
            const handY = 145 - pullFactor * 28;
            return (
              <g>
                {/* Head */}
                <circle cx="132" cy="74" r="9" fill="#f8fafc" stroke="#10b981" strokeWidth="2" />
                {/* Torso hinged at 45 deg */}
                <line x1="126" y1="84" x2="95" y2="120" stroke="#10b981" strokeWidth="8" strokeLinecap="round" />
                {/* Legs with slight knee bend */}
                <line x1="95" y1="120" x2="92" y2="150" stroke="#047857" strokeWidth="8" strokeLinecap="round" />
                <line x1="92" y1="150" x2="90" y2="182" stroke="#047857" strokeWidth="7" strokeLinecap="round" />
                <ellipse cx="90" cy="184" rx="8" ry="3" fill="#f59e0b" />

                {/* Arm rowing back */}
                <line x1="116" y1="94" x2={102 - pullFactor * 8} y2={handY - 10} stroke="#34d399" strokeWidth="6" strokeLinecap="round" />
                <line x1={102 - pullFactor * 8} y1={handY - 10} x2="108" y2={handY} stroke="#34d399" strokeWidth="6" strokeLinecap="round" />
                
                {/* Weight */}
                <rect x="100" y={handY - 3} width="16" height="10" rx="2" fill="#f59e0b" filter="url(#glow)" />
                {/* Upper back pinch indicator */}
                <circle cx="112" cy="98" r="5" fill="#f59e0b" opacity={0.5 + pullFactor * 0.5} filter="url(#glow)" />
              </g>
            );
          })()}

          {/* 4. OVERHEAD SHOULDER PRESS */}
          {activeType === 'shoulder_press' && (() => {
            const pressHeight = (1 - depthFactor) * 36; // 0 (lowered) to 36 (overhead lockout)
            const handY = 92 - pressHeight;
            return (
              <g>
                {/* Head & Torso Standing */}
                <circle cx="100" cy="62" r="9" fill="#f8fafc" stroke="#10b981" strokeWidth="2" />
                <line x1="100" y1="71" x2="100" y2="128" stroke="#10b981" strokeWidth="8" strokeLinecap="round" />

                {/* Legs */}
                <line x1="96" y1="128" x2="88" y2="182" stroke="#047857" strokeWidth="7" strokeLinecap="round" />
                <line x1="104" y1="128" x2="112" y2="182" stroke="#047857" strokeWidth="7" strokeLinecap="round" />
                <ellipse cx="86" cy="184" rx="7" ry="3" fill="#f59e0b" />
                <ellipse cx="114" cy="184" rx="7" ry="3" fill="#f59e0b" />

                {/* Left Arm & Weight */}
                <line x1="96" y1="78" x2="82" y2={handY + 12} stroke="#34d399" strokeWidth="6" strokeLinecap="round" />
                <line x1="82" y1={handY + 12} x2="82" y2={handY} stroke="#34d399" strokeWidth="6" strokeLinecap="round" />
                <rect x="74" y={handY - 5} width="16" height="8" rx="2" fill="#f59e0b" filter="url(#glow)" />

                {/* Right Arm & Weight */}
                <line x1="104" y1="78" x2="118" y2={handY + 12} stroke="#34d399" strokeWidth="6" strokeLinecap="round" />
                <line x1="118" y1={handY + 12} x2="118" y2={handY} stroke="#34d399" strokeWidth="6" strokeLinecap="round" />
                <rect x="110" y={handY - 5} width="16" height="8" rx="2" fill="#f59e0b" filter="url(#glow)" />

                {/* Deltoids Highlight */}
                <circle cx="94" cy="78" r="4.5" fill="#f59e0b" opacity={0.8} filter="url(#glow)" />
                <circle cx="106" cy="78" r="4.5" fill="#f59e0b" opacity={0.8} filter="url(#glow)" />
              </g>
            );
          })()}

          {/* 5. ROMANIAN DEADLIFT (RDL) */}
          {activeType === 'rdl' && (() => {
            const hingeFactor = depthFactor; // hinges forward
            const hipX = 85 - hingeFactor * 14;
            const headY = 60 + hingeFactor * 42;
            const headX = 110 + hingeFactor * 18;
            const weightY = 115 + hingeFactor * 46;
            return (
              <g>
                {/* Head */}
                <circle cx={headX} cy={headY} r="9" fill="#f8fafc" stroke="#10b981" strokeWidth="2" />
                {/* Back Hinged Straight */}
                <line x1={headX - 6} y1={headY + 8} x2={hipX} y2="122" stroke="#10b981" strokeWidth="8" strokeLinecap="round" />

                {/* Legs (Hips shifted back) */}
                <line x1={hipX} y1="122" x2="94" y2="152" stroke="#047857" strokeWidth="8" strokeLinecap="round" />
                <line x1="94" y1="152" x2="92" y2="182" stroke="#047857" strokeWidth="7" strokeLinecap="round" />
                <ellipse cx="92" cy="184" rx="8" ry="3" fill="#f59e0b" />

                {/* Arms hanging vertically */}
                <line x1={headX - 10} y1={headY + 14} x2="96" y2={weightY} stroke="#34d399" strokeWidth="6" strokeLinecap="round" />
                <rect x="88" y={weightY - 4} width="18" height="10" rx="2" fill="#f59e0b" filter="url(#glow)" />

                {/* Hamstring stretch glow */}
                <line x1={hipX} y1="124" x2="94" y2="152" stroke="#f59e0b" strokeWidth="3" strokeDasharray="3,3" opacity={0.8 * hingeFactor} />
              </g>
            );
          })()}

          {/* 6. BICEP / HAMMER CURL */}
          {activeType === 'bicep_curl' && (() => {
            const curlProgress = 1 - depthFactor; // curls up
            const forearmAngle = -1.2 + curlProgress * 2.3;
            const handX = 100 + Math.cos(forearmAngle) * 22;
            const handY = 104 + Math.sin(forearmAngle) * 22;
            return (
              <g>
                <circle cx="100" cy="62" r="9" fill="#f8fafc" stroke="#10b981" strokeWidth="2" />
                <line x1="100" y1="71" x2="100" y2="128" stroke="#10b981" strokeWidth="8" strokeLinecap="round" />
                <line x1="96" y1="128" x2="90" y2="182" stroke="#047857" strokeWidth="7" strokeLinecap="round" />
                <line x1="104" y1="128" x2="110" y2="182" stroke="#047857" strokeWidth="7" strokeLinecap="round" />

                {/* Upper Arm Pinned */}
                <line x1="102" y1="78" x2="102" y2="104" stroke="#34d399" strokeWidth="6" strokeLinecap="round" />
                {/* Forearm Curling */}
                <line x1="102" y1="104" x2={handX} y2={handY} stroke="#34d399" strokeWidth="6" strokeLinecap="round" />
                <circle cx={handX} cy={handY} r="6" fill="#f59e0b" filter="url(#glow)" />

                {/* Bicep muscle peak highlight */}
                <circle cx="103" cy="92" r={3 + curlProgress * 4} fill="#f59e0b" opacity={0.6 + curlProgress * 0.4} filter="url(#glow)" />
              </g>
            );
          })()}

          {/* 7. PLANK */}
          {activeType === 'plank' && (() => {
            const pulse = Math.sin(cycleProgress * 0.2) * 2;
            return (
              <g>
                <circle cx="60" cy="120" r="9" fill="#f8fafc" stroke="#10b981" strokeWidth="2" />
                <line x1="68" y1="126" x2="118" y2="132" stroke="#10b981" strokeWidth="8" strokeLinecap="round" />
                <line x1="118" y1="132" x2="168" y2="155" stroke="#047857" strokeWidth="7" strokeLinecap="round" />
                {/* Forearm on ground */}
                <line x1="74" y1="128" x2="74" y2="158" stroke="#34d399" strokeWidth="6" strokeLinecap="round" />
                <line x1="74" y1="158" x2="90" y2="158" stroke="#34d399" strokeWidth="6" strokeLinecap="round" />
                <circle cx="168" cy="156" r="4" fill="#f59e0b" />
                {/* Core Bracing Pulsing Rays */}
                <circle cx="100" cy="130" r={8 + pulse} fill="none" stroke="#f59e0b" strokeWidth="2.5" opacity={0.7} filter="url(#glow)" />
              </g>
            );
          })()}

          {/* 8. KETTLEBELL SWING */}
          {activeType === 'kettlebell_swing' && (() => {
            const swingFactor = 1 - depthFactor; // 0 = back between legs, 1 = projected forward
            const bellX = 85 + swingFactor * 42;
            const bellY = 150 - swingFactor * 48;
            return (
              <g>
                <circle cx="94" cy="74" r="9" fill="#f8fafc" stroke="#10b981" strokeWidth="2" />
                <line x1="94" y1="84" x2="88" y2="128" stroke="#10b981" strokeWidth="8" strokeLinecap="round" />
                <line x1="88" y1="128" x2="82" y2="182" stroke="#047857" strokeWidth="7" strokeLinecap="round" />
                <line x1="96" y1="128" x2="106" y2="182" stroke="#047857" strokeWidth="7" strokeLinecap="round" />
                
                {/* Arms swinging forward */}
                <line x1="94" y1="88" x2={bellX} y2={bellY} stroke="#34d399" strokeWidth="6" strokeLinecap="round" />
                {/* Kettlebell */}
                <circle cx={bellX} cy={bellY} r="9" fill="#f59e0b" filter="url(#glow)" />
                <path d={`M ${bellX - 4} ${bellY - 9} A 5 5 0 0 1 ${bellX + 4} ${bellY - 9}`} fill="none" stroke="#f8fafc" strokeWidth="2" />

                {/* Glute Snap Indicator */}
                <circle cx="86" cy="130" r="5" fill="#f59e0b" opacity={0.5 + swingFactor * 0.5} filter="url(#glow)" />
              </g>
            );
          })()}

          {/* 9. SKIPPING / CARDIO */}
          {activeType === 'skipping' && (() => {
            const bounce = Math.abs(Math.sin(cycleProgress * 0.2)) * 14;
            const ropeAngle = cycleProgress * 3.6;
            const ropeY = 130 + Math.sin((ropeAngle * Math.PI) / 180) * 55;
            return (
              <g>
                <circle cx="100" cy={66 - bounce} r="9" fill="#f8fafc" stroke="#10b981" strokeWidth="2" />
                <line x1="100" y1={75 - bounce} x2="100" y2={128 - bounce} stroke="#10b981" strokeWidth="8" strokeLinecap="round" />
                <line x1="96" y1={128 - bounce} x2="92" y2={178 - bounce} stroke="#047857" strokeWidth="7" strokeLinecap="round" />
                <line x1="104" y1={128 - bounce} x2="108" y2={178 - bounce} stroke="#047857" strokeWidth="7" strokeLinecap="round" />

                {/* Arms turning rope */}
                <circle cx="80" cy={110 - bounce} r="4" fill="#34d399" />
                <circle cx="120" cy={110 - bounce} r="4" fill="#34d399" />

                {/* Jump Rope Arc */}
                <path 
                  d={`M 80 ${110 - bounce} Q 100 ${ropeY} 120 ${110 - bounce}`} 
                  fill="none" 
                  stroke="#fbbf24" 
                  strokeWidth="2.5" 
                  strokeDasharray="4,2"
                  filter="url(#glow)"
                />
              </g>
            );
          })()}

          {/* 10. BENCH PRESS */}
          {activeType === 'bench_press' && (() => {
            const pressY = 120 - (1 - depthFactor) * 28;
            return (
              <g>
                {/* Bench outline */}
                <rect x="55" y="145" width="90" height="8" rx="2" fill="#334155" />
                <line x1="65" y1="153" x2="65" y2="182" stroke="#475569" strokeWidth="5" />
                <line x1="135" y1="153" x2="135" y2="182" stroke="#475569" strokeWidth="5" />

                {/* Lying athlete */}
                <circle cx="70" cy="136" r="8" fill="#f8fafc" stroke="#10b981" strokeWidth="2" />
                <line x1="78" y1="140" x2="125" y2="140" stroke="#10b981" strokeWidth="8" strokeLinecap="round" />
                {/* Bent knees with feet on ground */}
                <line x1="125" y1="140" x2="138" y2="155" stroke="#047857" strokeWidth="7" />
                <line x1="138" y1="155" x2="138" y2="182" stroke="#047857" strokeWidth="7" />

                {/* Arms pressing weight */}
                <line x1="95" y1="140" x2="95" y2={pressY} stroke="#34d399" strokeWidth="6" strokeLinecap="round" />
                <rect x="85" y={pressY - 4} width="20" height="8" rx="2" fill="#f59e0b" filter="url(#glow)" />
              </g>
            );
          })()}

          {/* 11. LUNGES */}
          {activeType === 'lunges' && (() => {
            const lungeDrop = depthFactor * 20;
            return (
              <g>
                <circle cx="100" cy={68 + lungeDrop} r="9" fill="#f8fafc" stroke="#10b981" strokeWidth="2" />
                <line x1="100" y1={77 + lungeDrop} x2="100" y2={125 + lungeDrop} stroke="#10b981" strokeWidth="8" strokeLinecap="round" />
                
                {/* Front Leg (Left) */}
                <line x1="100" y1={125 + lungeDrop} x2="125" y2={148 + lungeDrop} stroke="#10b981" strokeWidth="8" strokeLinecap="round" />
                <line x1="125" y1={148 + lungeDrop} x2="125" y2="182" stroke="#047857" strokeWidth="7" strokeLinecap="round" />
                <ellipse cx="125" cy="184" rx="8" ry="3" fill="#f59e0b" />

                {/* Back Leg (Right) Knee drops near floor */}
                <line x1="100" y1={125 + lungeDrop} x2="80" y2={155 + lungeDrop} stroke="#10b981" strokeWidth="8" strokeLinecap="round" />
                <line x1="80" y1={155 + lungeDrop} x2="72" y2="180" stroke="#047857" strokeWidth="7" strokeLinecap="round" />
                <ellipse cx="72" cy="182" rx="4" ry="3" fill="#f59e0b" />
              </g>
            );
          })()}

          {/* 12. BAND PULL-APART */}
          {activeType === 'band_pullapart' && (() => {
            const pullSpread = (1 - depthFactor) * 24;
            const leftHandX = 86 - pullSpread;
            const rightHandX = 114 + pullSpread;
            return (
              <g>
                <circle cx="100" cy="62" r="9" fill="#f8fafc" stroke="#10b981" strokeWidth="2" />
                <line x1="100" y1="71" x2="100" y2="128" stroke="#10b981" strokeWidth="8" strokeLinecap="round" />
                <line x1="96" y1="128" x2="90" y2="182" stroke="#047857" strokeWidth="7" strokeLinecap="round" />
                <line x1="104" y1="128" x2="110" y2="182" stroke="#047857" strokeWidth="7" strokeLinecap="round" />

                {/* Arms spreading out horizontally */}
                <line x1="96" y1="84" x2={leftHandX} y2="86" stroke="#34d399" strokeWidth="6" strokeLinecap="round" />
                <line x1="104" y1="84" x2={rightHandX} y2="86" stroke="#34d399" strokeWidth="6" strokeLinecap="round" />

                {/* Elastic Resistance Band */}
                <line x1={leftHandX} y1="86" x2={rightHandX} y2="86" stroke="#fbbf24" strokeWidth="3" strokeDasharray="2,2" filter="url(#glow)" />

                {/* Upper Back Retraction Glow */}
                <circle cx="100" cy="84" r="5" fill="#f59e0b" opacity={0.4 + (1 - depthFactor) * 0.6} filter="url(#glow)" />
              </g>
            );
          })()}
        </svg>

        {/* Phase Badge overlay in top-right of canvas */}
        <div className="absolute top-2.5 right-2.5 bg-slate-900/90 border border-emerald-500/30 rounded-lg px-2 py-1 text-[10px] font-bold text-emerald-300 backdrop-blur-xs flex items-center space-x-1.5 shadow-md">
          <Activity className="w-3 h-3 text-emerald-400" />
          <span>{phaseLabel}</span>
        </div>

        {/* Muscle Targets overlay bottom-left */}
        <div className="absolute bottom-2.5 left-2.5 bg-slate-900/90 border border-white/10 rounded-lg px-2.5 py-1 text-[10px] text-slate-300 backdrop-blur-xs flex items-center space-x-1.5">
          <ShieldCheck className="w-3 h-3 text-amber-400" />
          <span className="font-semibold">{focusMuscles}</span>
        </div>
      </div>

      {/* Cycle Progress Tracker */}
      <div className="mt-3">
        <div className="flex items-center justify-between text-[10px] font-bold text-slate-400 mb-1">
          <span>Repetition Cadence</span>
          <span className="text-emerald-400 font-mono">{Math.round(cycleProgress)}% Complete</span>
        </div>
        <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-emerald-500 to-amber-400 rounded-full transition-all duration-75"
            style={{ width: `${cycleProgress}%` }}
          />
        </div>
      </div>
    </div>
  );
}
