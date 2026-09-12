import { useState, useEffect } from 'react';
import { 
  Play, 
  Pause, 
  RotateCcw, 
  Sparkles, 
  FastForward, 
  Flame, 
  Volume2, 
  Layers,
  Shirt,
  Zap,
  Activity
} from 'lucide-react';
import { speakWithNigerianVoice } from '../utils/nigerianVoiceCoach';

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

export type UnderArmourOutfitStyle = 'heatgear_orange' | 'project_rock_iron' | 'coldgear_stealth';
export type FitnessViewModel = 'realistic_ua' | 'muscle_activation' | 'biomechanic_angles';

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
  if (lower.includes('squat') || lower.includes('goblet') || lower.includes('leg press')) return 'squat';
  if (lower.includes('bench') || lower.includes('chest press') || lower.includes('incline')) return 'bench_press';
  if (lower.includes('push-up') || lower.includes('push up') || lower.includes('floor press')) return 'pushup';
  if (lower.includes('row') || lower.includes('pull-up') || lower.includes('lat') || lower.includes('pulldown')) return 'row';
  if (lower.includes('shoulder') || lower.includes('overhead press') || lower.includes('military')) return 'shoulder_press';
  if (lower.includes('deadlift') || lower.includes('rdl') || lower.includes('good morning')) return 'rdl';
  if (lower.includes('curl') || lower.includes('bicep') || lower.includes('hammer')) return 'bicep_curl';
  if (lower.includes('plank') || lower.includes('core') || lower.includes('hold')) return 'plank';
  if (lower.includes('swing') || lower.includes('kettlebell')) return 'kettlebell_swing';
  if (lower.includes('skip') || lower.includes('rope') || lower.includes('jump') || lower.includes('cardio')) return 'skipping';
  if (lower.includes('lunge') || lower.includes('step') || lower.includes('split squat')) return 'lunges';
  if (lower.includes('band') || lower.includes('pull-apart') || lower.includes('rear delt') || lower.includes('fly')) return 'band_pullapart';
  return 'squat';
}

export function AnimatedFitnessModel({
  exerciseType,
  exerciseName = 'Barbell Deep Squat',
  focusMuscles = 'Quadriceps, Glutes & Core',
  compact = false,
  autoPlay = true
}: AnimatedFitnessModelProps) {
  const [isPlaying, setIsPlaying] = useState(autoPlay);
  const [speed, setSpeed] = useState<number>(1);
  const [cycleProgress, setCycleProgress] = useState(0); // 0 to 100
  const [outfitStyle, setOutfitStyle] = useState<UnderArmourOutfitStyle>('heatgear_orange');
  const [viewModel, setViewModel] = useState<FitnessViewModel>('realistic_ua');

  // Resolve type
  const activeType: ExerciseAnimationType = exerciseType 
    ? (exerciseType as ExerciseAnimationType) 
    : detectAnimationType(exerciseName);

  // Animation cycle timer
  useEffect(() => {
    if (!isPlaying) return;
    const intervalTime = 24 / speed;
    const timer = setInterval(() => {
      setCycleProgress((prev) => (prev >= 100 ? 0 : prev + 1.25));
    }, intervalTime);
    return () => clearInterval(timer);
  }, [isPlaying, speed]);

  // Smooth sinusoidal phase: 0 -> 45 eccentric lowering, 45-60 isometric squeeze, 60-100 concentric power drive
  const progressRatio = cycleProgress / 100;
  const sinFactor = (Math.sin(progressRatio * Math.PI * 2 - Math.PI / 2) + 1) / 2; // 0.0 (top) to 1.0 (bottom/peak)
  
  // Real-time biomechanics phase telemetry & Coach Simeon cues
  let phaseTitle = "Eccentric (3s Controlled Lowering)";
  let currentCue = "3s TEMPO";
  let jointAngleDeg = 90;
  let muscleActivationPercent = 75;

  if (cycleProgress < 45) {
    phaseTitle = "Eccentric (3s Controlled Lowering)";
    currentCue = "3s TEMPO CONTROL";
    jointAngleDeg = Math.round(180 - sinFactor * 90);
    muscleActivationPercent = Math.round(55 + sinFactor * 32);
  } else if (cycleProgress < 60) {
    phaseTitle = "Peak Contraction (1s Isometric Hold)";
    currentCue = "ISOMETRIC LOCK";
    jointAngleDeg = 90;
    muscleActivationPercent = 98;
  } else {
    phaseTitle = "Concentric (Explosive Drive)";
    currentCue = "EXPLODE UP";
    jointAngleDeg = Math.round(90 + (1 - sinFactor) * 90);
    muscleActivationPercent = Math.round(85 + (1 - sinFactor) * 14);
  }

  // Outfit color palettes for Under Armour
  const outfitPalette = {
    heatgear_orange: {
      name: 'UA HeatGear Flame',
      tag: 'Coach Simeon Signature',
      topFill: 'url(#uaOrangeGrad)',
      shortsFill: 'url(#uaBlackGrad)',
      logoFill: '#ffffff',
      accentColor: '#f97316',
      shoesFill: '#ea580c',
      shoesSole: '#ffffff',
      wristband: '#f97316'
    },
    project_rock_iron: {
      name: 'UA Project Rock',
      tag: 'Iron & Gold',
      topFill: 'url(#uaIronGrad)',
      shortsFill: 'url(#uaCharcoalGrad)',
      logoFill: '#fbbf24',
      accentColor: '#f59e0b',
      shoesFill: '#27272a',
      shoesSole: '#f8fafc',
      wristband: '#fbbf24'
    },
    coldgear_stealth: {
      name: 'UA Iso-Chill Stealth Navy',
      tag: 'Tactical Edition',
      topFill: 'url(#uaNavyGrad)',
      shortsFill: 'url(#uaDarkNavyGrad)',
      logoFill: '#38bdf8',
      accentColor: '#0284c7',
      shoesFill: '#0ea5e9',
      shoesSole: '#ffffff',
      wristband: '#0284c7'
    }
  }[outfitStyle];

  // Nigerian voice coach cues for each exercise
  const playNigerianVoiceCue = () => {
    const exerciseCues: Record<string, string> = {
      squat: "Oya, drive through your heels! Squeeze those quads well well, no shaking!",
      bench_press: "No dulling! Lower to your chest with control, then explode up with Naija power!",
      row: "Pull that bar straight to your navel! Flare those lats like a true gladiator!",
      shoulder_press: "Push that bar straight to the sky! Lock in your core, full shoulder power!",
      rdl: "Hips back, feel the hamstring stretch! Then snap your glutes forward and lock out!",
      bicep_curl: "Keep that elbow pinned! Squeeze the bicep at the top, make the muscle pop!",
      plank: "Body straight like a plank of wood! Breathe steady, don't drop your hips!",
      skipping: "Light on your toes! Fast rhythm, fast cardio, Simeon Squad speed!",
      kettlebell_swing: "It is in the hips! Snap through, don't lift with your arms, explode!",
      pushup: "Chest to the ground, elbows at forty-five degrees! Push the floor away!",
      lunges: "Step bold, drop that back knee low! Feel the burn and stay balanced!",
      band_pullapart: "Pinch your shoulder blades together! Squeeze your upper back, sharp sharp!"
    };

    const cue = exerciseCues[activeType] || "Simeon Squad, keep your form clean and finish strong!";
    speakWithNigerianVoice(cue, { addNaijaInflection: true });
  };

  return (
    <div className="space-y-3.5 select-none animate-fade-in">
      
      {/* Realistic Biomechanics Header Bar with Telemetry & Nigerian Coach Audio */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 px-1">
        <div className="flex items-center space-x-2 flex-wrap">
          <span className="px-2.5 py-1 rounded-lg bg-slate-900 text-white font-black text-[10px] uppercase tracking-wider flex items-center shadow-xs border border-orange-500/40">
            <Zap className="w-3 h-3 mr-1 fill-amber-300 text-amber-300" />
            UA Realistic Biomechanics
          </span>
          <span className="px-2 py-0.5 rounded-md bg-orange-100 text-orange-950 font-extrabold text-[10px] uppercase">
            🇳🇬 Coach Simeon Athletic Model
          </span>
          <span className="text-xs font-black text-orange-600">
            {phaseTitle}
          </span>
        </div>

        {/* Speak Voice Cue Button */}
        <button
          onClick={playNigerianVoiceCue}
          className="self-start sm:self-auto flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-black text-[11px] uppercase tracking-wider shadow-sm transition-all active:scale-95 cursor-pointer"
          title="Hear Coach Simeon's Nigerian voice cue"
        >
          <Volume2 className="w-3.5 h-3.5" />
          <span>Hear Coach Simeon Cue</span>
        </button>
      </div>

      {/* Main Realistic High-Definition Biomechanics Stage */}
      <div className={`relative flex items-center justify-center overflow-hidden rounded-3xl bg-gradient-to-b from-slate-950 via-zinc-900 to-black border border-slate-800 shadow-[0_12px_40px_rgba(0,0,0,0.5)] ${compact ? 'h-72' : 'h-88 sm:h-96'}`}>
        
        {/* Modern Studio Architectural Grid Backdrop */}
        <div 
          className="absolute inset-0 opacity-10 pointer-events-none"
          style={{
            backgroundImage: 'linear-gradient(to right, #ea580c 1px, transparent 1px), linear-gradient(to bottom, #ea580c 1px, transparent 1px)',
            backgroundSize: '24px 24px'
          }}
        />

        {/* Realistic Overhead Gym Spotlight & Floor Glow */}
        <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-[480px] h-48 bg-gradient-to-b from-orange-500/25 via-amber-500/10 to-transparent blur-3xl pointer-events-none" />
        <div className="absolute inset-0 bg-radial from-transparent via-black/20 to-black/85 pointer-events-none" />

        {/* TOP LEFT: REALISTIC PERFORMANCE HUD */}
        <div className="absolute top-3 left-3 z-10 flex items-center space-x-2 px-3 py-1.5 rounded-xl bg-slate-900/90 backdrop-blur-md text-white border border-white/10 shadow-lg">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-[10px] font-black uppercase tracking-wider text-orange-400">UA PRO ATHLETE</span>
          <span className="text-slate-500 text-[10px]">|</span>
          <span className="text-slate-200 text-[10px] font-mono font-bold">{Math.round(cycleProgress)}% CYCLE</span>
        </div>

        {/* TOP RIGHT: REAL-TIME BIOMECHANICS & TENSION TELEMETRY */}
        <div className="absolute top-3 right-3 z-10">
          <div className="px-3.5 py-2 rounded-xl bg-slate-950/90 backdrop-blur-md border border-orange-500/30 text-white shadow-xl flex items-center space-x-3">
            <div className="text-right">
              <div className="text-[9px] font-black uppercase tracking-wider text-orange-400">
                {currentCue}
              </div>
              <div className="text-[11px] font-mono font-bold text-slate-300">
                Joint: <span className="text-white">{jointAngleDeg}°</span>
              </div>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-9 h-9 rounded-lg bg-orange-500/20 border border-orange-500/50 flex items-center justify-center text-orange-400 font-mono font-black text-xs">
                {muscleActivationPercent}%
              </div>
              <span className="text-[8px] font-bold text-slate-400 uppercase mt-0.5">Tension</span>
            </div>
          </div>
        </div>

        {/* Realistic Textured Gym Floor & Platform with Floor Reflection */}
        <div className="absolute bottom-3 inset-x-6 h-5 bg-gradient-to-r from-slate-900 via-zinc-800 to-slate-900 rounded-full border-t border-slate-700/80 shadow-[0_4px_30px_rgba(0,0,0,0.8)] flex items-center justify-center">
          <div className="w-3/4 h-[1px] bg-gradient-to-r from-transparent via-orange-500/40 to-transparent" />
        </div>

        {/* ================================================================
            REALISTIC NIGERIAN ATHLETE SVG (UNDER ARMOUR HIGH PERFORMANCE)
            ================================================================ */}
        <svg
          viewBox="0 0 340 380"
          className="w-full h-full max-h-[96%] select-none drop-shadow-2xl transition-all"
        >
          <defs>
            {/* Rich Realistic Nigerian Athletic Skin Tones */}
            <linearGradient id="realisticSkinGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#874e36" />
              <stop offset="35%" stopColor="#633522" />
              <stop offset="80%" stopColor="#482315" />
              <stop offset="100%" stopColor="#2c140a" />
            </linearGradient>

            {/* Anatomical Muscle Highlight (Smooth Light Reflection on Muscle Bellies) */}
            <linearGradient id="realisticSkinHighlight" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#ad694c" />
              <stop offset="40%" stopColor="#874e36" />
              <stop offset="100%" stopColor="#4e2617" />
            </linearGradient>

            {/* Glowing Neon Muscle Activation for telemetry view */}
            <linearGradient id="muscleGlowGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#f97316" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#ef4444" stopOpacity="0.85" />
            </linearGradient>

            {/* UNDER ARMOUR COMPRESSION OUTFIT GRADIENTS */}
            {/* UA HeatGear Flame Orange */}
            <linearGradient id="uaOrangeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ea580c" />
              <stop offset="50%" stopColor="#c2410c" />
              <stop offset="100%" stopColor="#1c1917" />
            </linearGradient>
            <linearGradient id="uaBlackGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#27272a" />
              <stop offset="60%" stopColor="#18181b" />
              <stop offset="100%" stopColor="#09090b" />
            </linearGradient>

            {/* Project Rock Iron & Gold */}
            <linearGradient id="uaIronGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#52525b" />
              <stop offset="60%" stopColor="#27272a" />
              <stop offset="100%" stopColor="#18181b" />
            </linearGradient>
            <linearGradient id="uaCharcoalGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#27272a" />
              <stop offset="100%" stopColor="#09090b" />
            </linearGradient>

            {/* Iso-Chill Stealth Navy */}
            <linearGradient id="uaNavyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0284c7" />
              <stop offset="60%" stopColor="#0369a1" />
              <stop offset="100%" stopColor="#082f49" />
            </linearGradient>
            <linearGradient id="uaDarkNavyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0c1e40" />
              <stop offset="100%" stopColor="#020617" />
            </linearGradient>

            {/* Cast Iron Olympic Plates with Metallic Lustre */}
            <linearGradient id="ironPlate" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#52525b" />
              <stop offset="50%" stopColor="#27272a" />
              <stop offset="100%" stopColor="#09090b" />
            </linearGradient>

            {/* Barbell Chrome Knurling */}
            <linearGradient id="chromeBar" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="35%" stopColor="#e4e4e7" />
              <stop offset="70%" stopColor="#71717a" />
              <stop offset="100%" stopColor="#a1a1aa" />
            </linearGradient>

            {/* Under Armour Interlocking "UA" Logo */}
            <g id="underArmourLogo">
              <path
                d="M -8 -6 C -5 -11 5 -11 8 -6 C 8 -3 5 -1 0 -1 C -5 -1 -8 -3 -8 -6 Z"
                fill={outfitPalette.logoFill}
                stroke="#18181b"
                strokeWidth="0.8"
              />
              <path
                d="M -8 6 C -5 11 5 11 8 6 C 8 3 5 1 0 1 C -5 1 -8 3 -8 6 Z"
                fill={outfitPalette.logoFill}
                stroke="#18181b"
                strokeWidth="0.8"
              />
              <rect x="-1.5" y="-4" width="3" height="8" rx="1.5" fill={outfitPalette.logoFill} />
            </g>

            {/* Realistic Athletic Nigerian Athlete Head (Taper Fade Haircut, Sharp Lineup, Focused Expression) */}
            <g id="nigerianAthleteHead">
              {/* Ears */}
              <ellipse cx="-16" cy="1" rx="4" ry="6" fill="#633522" stroke="#2c140a" strokeWidth="1.2" />
              <ellipse cx="16" cy="1" rx="4" ry="6" fill="#633522" stroke="#2c140a" strokeWidth="1.2" />

              {/* Head / Face Oval with Chiseled Athletic Jawline */}
              <path
                d="M -15 -14 C -17 2 -12 18 0 21 C 12 18 17 2 15 -14 C 14 -24 -14 -24 -15 -14 Z"
                fill="url(#realisticSkinGrad)"
                stroke="#2c140a"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />

              {/* Crisp Taper Fade Haircut with Subtle Gradient */}
              <path
                d="M -15 -10 C -15 -25 15 -25 15 -10 L 14 -12 C 11 -18 -11 -18 -14 -12 Z"
                fill="#18181b"
              />
              {/* Sharp Front Hairline Box */}
              <path
                d="M -13 -13 L -13 -7 L 13 -7 L 13 -13 C 10 -18 -10 -18 -13 -13 Z"
                fill="#18181b"
              />

              {/* Under Armour Athletic Performance Headband */}
              <rect x="-15" y="-10" width="30" height="5" rx="1.5" fill={outfitPalette.wristband} stroke="#18181b" strokeWidth="1" />
              {/* Under Armour logo on headband */}
              <use href="#underArmourLogo" transform="translate(0, -7.5) scale(0.35)" />

              {/* Realistic Focused Eyes & Athletic Brow */}
              <path d="M -10 -1 L -3 -3" stroke="#18181b" strokeWidth="1.5" strokeLinecap="round" />
              <path d="M 3 -3 L 10 -1" stroke="#18181b" strokeWidth="1.5" strokeLinecap="round" />
              <circle cx="-6" cy="1" r="1.5" fill="#18181b" />
              <circle cx="6" cy="1" r="1.5" fill="#18181b" />

              {/* Defined Nose Bridge */}
              <path d="M 0 -2 L 1 6 L -3 8 L 3 8" stroke="#482315" strokeWidth="1.2" fill="none" strokeLinecap="round" />

              {/* Determined Athletic Mouth & Groomed Beard */}
              <line x1="-5" y1="13" x2="5" y2="13" stroke="#18181b" strokeWidth="1.5" strokeLinecap="round" />
              <path d="M -4 16 C 0 19 0 19 4 16 Z" fill="#18181b" />
            </g>
          </defs>

          {/* ==============================================================
              EXERCISE 1: SQUAT / GOBLET SQUAT (Barbell on Traps)
              ============================================================== */}
          {(activeType === 'squat' || activeType === 'lunges') && (() => {
            const hipY = 175 + sinFactor * 52;
            const kneeY = 245 + sinFactor * 24;
            const barY = 98 + sinFactor * 52;

            return (
              <g id="comicSquatScene">
                {/* Comic Olympic Rack Stands */}
                <rect x="42" y="60" width="8" height="275" rx="2" fill="#27272a" stroke="#09090b" strokeWidth="2" />
                <rect x="290" y="60" width="8" height="275" rx="2" fill="#27272a" stroke="#09090b" strokeWidth="2" />
                <rect x="36" y="125" width="20" height="8" rx="2" fill="#ea580c" stroke="#09090b" strokeWidth="1.5" />
                <rect x="284" y="125" width="20" height="8" rx="2" fill="#ea580c" stroke="#09090b" strokeWidth="1.5" />

                {/* Under Armour Training Shoes with Thick Rubber Speed Soles */}
                <g id="uaShoes">
                  <ellipse cx="118" cy="330" rx="17" ry="8" fill={outfitPalette.shoesFill} stroke="#09090b" strokeWidth="2" />
                  <rect x="105" y="326" width="26" height="6" rx="2" fill={outfitPalette.shoesSole} stroke="#09090b" strokeWidth="1.5" />
                  <use href="#underArmourLogo" transform="translate(118, 328) scale(0.35)" />

                  <ellipse cx="222" cy="330" rx="17" ry="8" fill={outfitPalette.shoesFill} stroke="#18181b" strokeWidth="1.2" />
                  <rect x="209" y="326" width="26" height="6" rx="2" fill={outfitPalette.shoesSole} stroke="#18181b" strokeWidth="1" />
                  <use href="#underArmourLogo" transform="translate(222, 328) scale(0.35)" />
                </g>

                {/* Calves & Shins with Realistic Contour Shading */}
                <path d={`M 109 326 L 127 326 L 134 ${kneeY} L 116 ${kneeY} Z`} fill="url(#realisticSkinGrad)" stroke="#2c140a" strokeWidth="1.2" />
                <path d={`M 213 326 L 231 326 L 224 ${kneeY} L 206 ${kneeY} Z`} fill="url(#realisticSkinGrad)" stroke="#2c140a" strokeWidth="1.2" />

                {/* Muscular Thighs / Quadriceps & Glutes with Natural Specular Highlights */}
                <path
                  d={`M 116 ${kneeY} C 90 ${kneeY - 20} 120 ${hipY + 15} 144 ${hipY} L 164 ${hipY + 12} L 134 ${kneeY} Z`}
                  fill={viewModel === 'muscle_activation' ? 'url(#muscleGlowGrad)' : 'url(#realisticSkinHighlight)'}
                  stroke="#2c140a"
                  strokeWidth="1.2"
                />
                <path
                  d={`M 224 ${kneeY} C 250 ${kneeY - 20} 220 ${hipY + 15} 196 ${hipY} L 176 ${hipY + 12} L 206 ${kneeY} Z`}
                  fill={viewModel === 'muscle_activation' ? 'url(#muscleGlowGrad)' : 'url(#realisticSkinHighlight)'}
                  stroke="#2c140a"
                  strokeWidth="1.2"
                />

                {/* Under Armour Compression Shorts */}
                <path
                  d={`M 132 ${hipY - 18} L 208 ${hipY - 18} L 214 ${hipY + 14} L 180 ${hipY + 18} L 170 ${hipY + 8} L 160 ${hipY + 18} L 126 ${hipY + 14} Z`}
                  fill={outfitPalette.shortsFill}
                  stroke="#18181b"
                  strokeWidth="1.5"
                />
                {/* UA Compression Ergonomic Seam Details */}
                <path d={`M 148 ${hipY - 16} L 152 ${hipY + 12}`} stroke="rgba(255,255,255,0.25)" strokeWidth="0.8" />
                <path d={`M 192 ${hipY - 16} L 188 ${hipY + 12}`} stroke="rgba(255,255,255,0.25)" strokeWidth="0.8" />

                {/* UA Branded Elastic Waistband */}
                <rect x="132" y={hipY - 22} width="76" height="8" rx="2" fill="#09090b" stroke="#ea580c" strokeWidth="1" />
                <text x="170" y={hipY - 16} textAnchor="middle" fill="#ffffff" fontSize="5" fontWeight="900" letterSpacing="1">
                  UNDER ARMOUR
                </text>

                {/* Muscular Torso / Under Armour Compression Tank */}
                <path
                  d={`M 130 ${hipY - 20} L 122 ${barY + 16} L 218 ${barY + 16} L 210 ${hipY - 20} Z`}
                  fill={outfitPalette.topFill}
                  stroke="#18181b"
                  strokeWidth="1.5"
                />

                {/* Athletic Muscle Contours & Breathable Compression Weave */}
                <g stroke="#09090b" strokeWidth="1" fill="none" opacity="0.45">
                  <line x1="170" y1={barY + 28} x2="170" y2={hipY - 20} />
                  <ellipse cx="162" cy={barY + 38} rx="6" ry="4" />
                  <ellipse cx="178" cy={barY + 38} rx="6" ry="4" />
                  <ellipse cx="162" cy={barY + 48} rx="6" ry="4" />
                  <ellipse cx="178" cy={barY + 48} rx="6" ry="4" />
                </g>

                {/* Prominent Under Armour Chest Logo */}
                <use href="#underArmourLogo" transform={`translate(170, ${barY + 24}) scale(0.9)`} />

                {/* Muscular Arms Gripping the Barbell */}
                {/* Left Bicep & Forearm */}
                <path d={`M 122 ${barY + 16} L 98 ${barY + 24} L 110 ${barY + 4} Z`} fill="url(#realisticSkinGrad)" stroke="#2c140a" strokeWidth="1.2" />
                <rect x="105" y={barY - 2} width="12" height="6" rx="2" fill={outfitPalette.wristband} stroke="#18181b" strokeWidth="1" />
                {/* Right Bicep & Forearm */}
                <path d={`M 218 ${barY + 16} L 242 ${barY + 24} L 230 ${barY + 4} Z`} fill="url(#realisticSkinGrad)" stroke="#2c140a" strokeWidth="1.2" />
                <rect x="223" y={barY - 2} width="12" height="6" rx="2" fill={outfitPalette.wristband} stroke="#18181b" strokeWidth="1" />

                {/* Heavy Chrome Olympic Barbell & 45lb Cast Iron Bumper Plates */}
                <rect x="18" y={barY} width="304" height="7" rx="3" fill="url(#chromeBar)" stroke="#18181b" strokeWidth="1.2" />
                {/* Left Iron Plates */}
                <rect x="44" y={barY - 32} width="10" height="72" rx="4" fill="url(#ironPlate)" stroke="#18181b" strokeWidth="1.2" />
                <rect x="56" y={barY - 26} width="8" height="60" rx="3" fill="url(#ironPlate)" stroke="#18181b" strokeWidth="1.2" />
                {/* Right Iron Plates */}
                <rect x="286" y={barY - 32} width="10" height="72" rx="4" fill="url(#ironPlate)" stroke="#18181b" strokeWidth="1.2" />
                <rect x="276" y={barY - 26} width="8" height="60" rx="3" fill="url(#ironPlate)" stroke="#18181b" strokeWidth="1.2" />

                {/* Head (Nigerian Guy with Taper Fade & UA Headband) */}
                <use href="#nigerianAthleteHead" transform={`translate(170, ${barY - 2})`} />
              </g>
            );
          })()}

          {/* ==============================================================
              EXERCISE 2: BENCH PRESS
              ============================================================== */}
          {activeType === 'bench_press' && (() => {
            const barY = 120 + sinFactor * 50; // Bar lowers to chest
            return (
              <g id="realisticBenchScene">
                {/* Sturdy Olympic Flat Bench */}
                <rect x="60" y="240" width="220" height="24" rx="4" fill="#18181b" stroke="#09090b" strokeWidth="1.5" />
                <rect x="100" y="264" width="12" height="65" fill="#27272a" stroke="#09090b" strokeWidth="1.5" />
                <rect x="228" y="264" width="12" height="65" fill="#27272a" stroke="#09090b" strokeWidth="1.5" />

                {/* Bench Upright Hooks */}
                <rect x="52" y="90" width="8" height="150" fill="#3f3f46" stroke="#09090b" strokeWidth="1.5" />
                <rect x="280" y="90" width="8" height="150" fill="#3f3f46" stroke="#09090b" strokeWidth="1.5" />

                {/* Athlete Torso Lying on Bench */}
                <path d="M 80 238 L 260 238 L 255 215 L 85 215 Z" fill={outfitPalette.topFill} stroke="#18181b" strokeWidth="1.5" />
                
                {/* Pectoral Chest Squeeze Highlight */}
                <ellipse
                  cx="170"
                  cy="216"
                  rx="32"
                  ry="12"
                  fill={viewModel === 'muscle_activation' ? 'url(#muscleGlowGrad)' : outfitPalette.topFill}
                  stroke="#18181b"
                  strokeWidth="1.2"
                />
                <use href="#underArmourLogo" transform="translate(170, 216) scale(0.8)" />

                {/* Feet Planted on Floor */}
                <ellipse cx="275" cy="330" rx="14" ry="7" fill={outfitPalette.shoesFill} stroke="#18181b" strokeWidth="1.2" />
                <path d="M 255 238 L 275 328 L 262 328 L 245 238 Z" fill="url(#realisticSkinGrad)" stroke="#2c140a" strokeWidth="1.2" />

                {/* Muscular Arms Pressing Bar */}
                {/* Left Arm */}
                <path d={`M 115 215 L 105 ${barY + 15} L 125 ${barY} Z`} fill="url(#realisticSkinGrad)" stroke="#2c140a" strokeWidth="1.2" />
                <rect x="120" y={barY - 3} width="10" height="6" rx="2" fill={outfitPalette.wristband} stroke="#18181b" strokeWidth="1" />
                {/* Right Arm */}
                <path d={`M 225 215 L 235 ${barY + 15} L 215 ${barY} Z`} fill="url(#realisticSkinGrad)" stroke="#2c140a" strokeWidth="1.2" />
                <rect x="210" y={barY - 3} width="10" height="6" rx="2" fill={outfitPalette.wristband} stroke="#18181b" strokeWidth="1" />

                {/* Olympic Barbell */}
                <rect x="25" y={barY - 4} width="290" height="7" rx="3" fill="url(#chromeBar)" stroke="#18181b" strokeWidth="1.2" />
                <rect x="45" y={barY - 34} width="12" height="68" rx="4" fill="url(#ironPlate)" stroke="#18181b" strokeWidth="1.2" />
                <rect x="283" y={barY - 34} width="12" height="68" rx="4" fill="url(#ironPlate)" stroke="#18181b" strokeWidth="1.2" />

                {/* Athlete Head on Bench */}
                <use href="#nigerianAthleteHead" transform="translate(90, 218) rotate(-8)" />
              </g>
            );
          })()}

          {/* ==============================================================
              EXERCISE 3: BARBELL / CABLE ROW
              ============================================================== */}
          {activeType === 'row' && (() => {
            const pullY = 220 - sinFactor * 45; // Row into abdomen
            return (
              <g id="realisticRowScene">
                {/* Feet in athletic hinge stance */}
                <ellipse cx="130" cy="330" rx="16" ry="8" fill={outfitPalette.shoesFill} stroke="#18181b" strokeWidth="1.2" />
                <ellipse cx="210" cy="330" rx="16" ry="8" fill={outfitPalette.shoesFill} stroke="#18181b" strokeWidth="1.2" />

                {/* Shins & Calves */}
                <path d="M 122 328 L 138 328 L 144 265 L 128 265 Z" fill="url(#realisticSkinGrad)" stroke="#2c140a" strokeWidth="1.2" />
                <path d="M 202 328 L 218 328 L 212 265 L 196 265 Z" fill="url(#realisticSkinGrad)" stroke="#2c140a" strokeWidth="1.2" />

                {/* Thighs & Glutes */}
                <path d="M 128 265 L 144 265 L 158 190 L 140 190 Z" fill="url(#realisticSkinGrad)" stroke="#2c140a" strokeWidth="1.2" />
                <path d="M 196 265 L 212 265 L 200 190 L 182 190 Z" fill="url(#realisticSkinGrad)" stroke="#2c140a" strokeWidth="1.2" />

                {/* Under Armour Shorts */}
                <path d="M 135 185 L 205 185 L 208 220 L 170 226 L 132 220 Z" fill={outfitPalette.shortsFill} stroke="#18181b" strokeWidth="1.5" />
                <path d="M 152 188 L 150 220" stroke="rgba(255,255,255,0.2)" strokeWidth="0.8" />
                <path d="M 188 188 L 190 220" stroke="rgba(255,255,255,0.2)" strokeWidth="0.8" />

                {/* Hinged Torso (45-degree spine angle) */}
                <path
                  d="M 135 185 L 120 120 L 220 120 L 205 185 Z"
                  fill={viewModel === 'muscle_activation' ? 'url(#muscleGlowGrad)' : outfitPalette.topFill}
                  stroke="#18181b"
                  strokeWidth="1.5"
                />

                {/* Flaring Latissimus Dorsi (Lats) with Realistic Muscular Shading */}
                <path d="M 120 120 C 105 145 115 170 135 185 Z" fill="#18181b" opacity="0.2" />
                <path d="M 220 120 C 235 145 225 170 205 185 Z" fill="#18181b" opacity="0.2" />
                <use href="#underArmourLogo" transform="translate(170, 140) scale(0.85)" />

                {/* Arms Rowing Bar into Abdomen */}
                <path d={`M 125 125 L 110 ${pullY - 10} L 135 ${pullY} Z`} fill="url(#realisticSkinGrad)" stroke="#2c140a" strokeWidth="1.2" />
                <path d={`M 215 125 L 230 ${pullY - 10} L 205 ${pullY} Z`} fill="url(#realisticSkinGrad)" stroke="#2c140a" strokeWidth="1.2" />

                {/* Barbell / Cable Handle */}
                <rect x="50" y={pullY - 3} width="240" height="7" rx="3" fill="url(#chromeBar)" stroke="#18181b" strokeWidth="1.2" />
                <rect x="65" y={pullY - 30} width="10" height="60" rx="3" fill="url(#ironPlate)" stroke="#18181b" strokeWidth="1.2" />
                <rect x="265" y={pullY - 30} width="10" height="60" rx="3" fill="url(#ironPlate)" stroke="#18181b" strokeWidth="1.2" />

                {/* Head Looking Forward at 45 degrees */}
                <use href="#nigerianAthleteHead" transform="translate(170, 100)" />
              </g>
            );
          })()}

          {/* ==============================================================
              EXERCISE 4: SHOULDER / OVERHEAD PRESS
              ============================================================== */}
          {activeType === 'shoulder_press' && (() => {
            const barY = 120 - sinFactor * 65; // Bar presses from collarbone to overhead lockout
            return (
              <g id="realisticShoulderPressScene">
                {/* Athletic Standing Stance */}
                <ellipse cx="120" cy="330" rx="16" ry="8" fill={outfitPalette.shoesFill} stroke="#18181b" strokeWidth="1.2" />
                <ellipse cx="220" cy="330" rx="16" ry="8" fill={outfitPalette.shoesFill} stroke="#18181b" strokeWidth="1.2" />

                {/* Legs & Shorts */}
                <path d="M 112 328 L 128 328 L 138 230 L 122 230 Z" fill="url(#realisticSkinGrad)" stroke="#2c140a" strokeWidth="1.2" />
                <path d="M 212 328 L 228 328 L 218 230 L 202 230 Z" fill="url(#realisticSkinGrad)" stroke="#2c140a" strokeWidth="1.2" />
                <rect x="122" y="210" width="96" height="35" rx="4" fill={outfitPalette.shortsFill} stroke="#18181b" strokeWidth="1.5" />
                <use href="#underArmourLogo" transform="translate(140, 235) scale(0.4)" />

                {/* Muscular Torso */}
                <path d="M 124 212 L 120 120 L 220 120 L 216 212 Z" fill={outfitPalette.topFill} stroke="#18181b" strokeWidth="1.5" />
                <use href="#underArmourLogo" transform="translate(170, 145) scale(0.85)" />

                {/* Sculpted Deltoid Shoulders (Realistic Highlights) */}
                <ellipse
                  cx="116"
                  cy="126"
                  rx="16"
                  ry="12"
                  fill={viewModel === 'muscle_activation' ? 'url(#muscleGlowGrad)' : 'url(#realisticSkinHighlight)'}
                  stroke="#2c140a"
                  strokeWidth="1.2"
                />
                <ellipse
                  cx="224"
                  cy="126"
                  rx="16"
                  ry="12"
                  fill={viewModel === 'muscle_activation' ? 'url(#muscleGlowGrad)' : 'url(#realisticSkinHighlight)'}
                  stroke="#2c140a"
                  strokeWidth="1.2"
                />

                {/* Arms Driving Overhead */}
                <path d={`M 116 126 L 105 ${barY + 25} L 128 ${barY} Z`} fill="url(#realisticSkinGrad)" stroke="#2c140a" strokeWidth="1.2" />
                <rect x="123" y={barY - 2} width="10" height="6" rx="2" fill={outfitPalette.wristband} stroke="#18181b" strokeWidth="1" />
                <path d={`M 224 126 L 235 ${barY + 25} L 212 ${barY} Z`} fill="url(#realisticSkinGrad)" stroke="#2c140a" strokeWidth="1.2" />
                <rect x="207" y={barY - 2} width="10" height="6" rx="2" fill={outfitPalette.wristband} stroke="#18181b" strokeWidth="1" />

                {/* Barbell Overhead */}
                <rect x="30" y={barY - 4} width="280" height="7" rx="3" fill="url(#chromeBar)" stroke="#18181b" strokeWidth="1.2" />
                <rect x="48" y={barY - 30} width="12" height="60" rx="3" fill="url(#ironPlate)" stroke="#18181b" strokeWidth="1.2" />
                <rect x="280" y={barY - 30} width="12" height="60" rx="3" fill="url(#ironPlate)" stroke="#18181b" strokeWidth="1.2" />

                {/* Head Standing Proud */}
                <use href="#nigerianAthleteHead" transform="translate(170, 98)" />
              </g>
            );
          })()}

          {/* ==============================================================
              EXERCISE 5: ROMANIAN DEADLIFT (RDL)
              ============================================================== */}
          {activeType === 'rdl' && (() => {
            const barY = 160 + sinFactor * 75; // Bar lowers down shins
            const hipY = 180 - sinFactor * 10;
            return (
              <g id="realisticRdlScene">
                {/* Feet */}
                <ellipse cx="130" cy="330" rx="16" ry="8" fill={outfitPalette.shoesFill} stroke="#18181b" strokeWidth="1.2" />
                <ellipse cx="210" cy="330" rx="16" ry="8" fill={outfitPalette.shoesFill} stroke="#18181b" strokeWidth="1.2" />

                {/* Shins */}
                <path d="M 122 328 L 138 328 L 140 260 L 124 260 Z" fill="url(#realisticSkinGrad)" stroke="#2c140a" strokeWidth="1.2" />
                <path d="M 202 328 L 218 328 L 216 260 L 200 260 Z" fill="url(#realisticSkinGrad)" stroke="#2c140a" strokeWidth="1.2" />

                {/* Hamstrings Stretching (Highlighted) */}
                <path
                  d="M 124 260 L 140 260 L 152 195 L 134 195 Z"
                  fill={viewModel === 'muscle_activation' ? 'url(#muscleGlowGrad)' : 'url(#realisticSkinHighlight)'}
                  stroke="#2c140a"
                  strokeWidth="1.2"
                />
                <path
                  d="M 200 260 L 216 260 L 206 195 L 188 195 Z"
                  fill={viewModel === 'muscle_activation' ? 'url(#muscleGlowGrad)' : 'url(#realisticSkinHighlight)'}
                  stroke="#2c140a"
                  strokeWidth="1.2"
                />

                {/* Under Armour Shorts & Hinged Torso */}
                <rect x="130" y={hipY} width="80" height="30" rx="4" fill={outfitPalette.shortsFill} stroke="#18181b" strokeWidth="1.5" />
                <path d={`M 130 ${hipY} L 120 ${hipY - 70} L 220 ${hipY - 70} L 210 ${hipY} Z`} fill={outfitPalette.topFill} stroke="#18181b" strokeWidth="1.5" />
                <use href="#underArmourLogo" transform={`translate(170, ${hipY - 45}) scale(0.85)`} />

                {/* Long Straight Arms Holding Barbell */}
                <line x1="126" y1={hipY - 65} x2="135" y2={barY} stroke="#2c140a" strokeWidth="6" strokeLinecap="round" />
                <line x1="126" y1={hipY - 65} x2="135" y2={barY} stroke="url(#realisticSkinGrad)" strokeWidth="4.5" strokeLinecap="round" />
                <line x1="214" y1={hipY - 65} x2="205" y2={barY} stroke="#2c140a" strokeWidth="6" strokeLinecap="round" />
                <line x1="214" y1={hipY - 65} x2="205" y2={barY} stroke="url(#realisticSkinGrad)" strokeWidth="4.5" strokeLinecap="round" />

                {/* Heavy Loaded Barbell */}
                <rect x="40" y={barY - 3} width="260" height="7" rx="3" fill="url(#chromeBar)" stroke="#18181b" strokeWidth="1.2" />
                <rect x="55" y={barY - 32} width="12" height="64" rx="4" fill="url(#ironPlate)" stroke="#18181b" strokeWidth="1.2" />
                <rect x="273" y={barY - 32} width="12" height="64" rx="4" fill="url(#ironPlate)" stroke="#18181b" strokeWidth="1.2" />

                <use href="#nigerianAthleteHead" transform={`translate(170, ${hipY - 85})`} />
              </g>
            );
          })()}

          {/* ==============================================================
              EXERCISE 6: BICEP CURL
              ============================================================== */}
          {activeType === 'bicep_curl' && (() => {
            const dumbbellY = 240 - sinFactor * 80;
            return (
              <g id="realisticCurlScene">
                {/* Standing Athletic Base */}
                <ellipse cx="125" cy="330" rx="16" ry="8" fill={outfitPalette.shoesFill} stroke="#18181b" strokeWidth="1.2" />
                <ellipse cx="215" cy="330" rx="16" ry="8" fill={outfitPalette.shoesFill} stroke="#18181b" strokeWidth="1.2" />

                {/* Legs & Compression Shorts */}
                <path d="M 118 328 L 132 328 L 140 215 L 126 215 Z" fill="url(#realisticSkinGrad)" stroke="#2c140a" strokeWidth="1.2" />
                <path d="M 208 328 L 222 328 L 214 215 L 200 215 Z" fill="url(#realisticSkinGrad)" stroke="#2c140a" strokeWidth="1.2" />
                <rect x="122" y="195" width="96" height="38" rx="4" fill={outfitPalette.shortsFill} stroke="#18181b" strokeWidth="1.5" />

                {/* Chiseled Torso */}
                <path d="M 124 195 L 120 115 L 220 115 L 216 195 Z" fill={outfitPalette.topFill} stroke="#18181b" strokeWidth="1.5" />
                <use href="#underArmourLogo" transform="translate(170, 135) scale(0.85)" />

                {/* Bicep Muscles Swelling and Curled Dumbbells */}
                {/* Left Arm (Curling) */}
                <ellipse
                  cx="108"
                  cy="155"
                  rx={8 + sinFactor * 4}
                  ry={12 + sinFactor * 3}
                  fill={viewModel === 'muscle_activation' ? 'url(#muscleGlowGrad)' : 'url(#realisticSkinHighlight)'}
                  stroke="#2c140a"
                  strokeWidth="1.2"
                />
                <path d={`M 112 165 L 105 ${dumbbellY} L 120 ${dumbbellY} Z`} fill="url(#realisticSkinGrad)" stroke="#2c140a" strokeWidth="1.2" />
                {/* Left Dumbbell */}
                <rect x="90" y={dumbbellY - 6} width="35" height="12" rx="2" fill="url(#chromeBar)" stroke="#18181b" strokeWidth="1" />
                <rect x="85" y={dumbbellY - 14} width="8" height="28" rx="2" fill="url(#ironPlate)" stroke="#18181b" strokeWidth="1.2" />
                <rect x="122" y={dumbbellY - 14} width="8" height="28" rx="2" fill="url(#ironPlate)" stroke="#18181b" strokeWidth="1.2" />

                {/* Right Arm (Curling) */}
                <ellipse
                  cx="232"
                  cy="155"
                  rx={8 + sinFactor * 4}
                  ry={12 + sinFactor * 3}
                  fill={viewModel === 'muscle_activation' ? 'url(#muscleGlowGrad)' : 'url(#realisticSkinHighlight)'}
                  stroke="#2c140a"
                  strokeWidth="1.2"
                />
                <path d={`M 228 165 L 235 ${dumbbellY} L 220 ${dumbbellY} Z`} fill="url(#realisticSkinGrad)" stroke="#2c140a" strokeWidth="1.2" />
                {/* Right Dumbbell */}
                <rect x="215" y={dumbbellY - 6} width="35" height="12" rx="2" fill="url(#chromeBar)" stroke="#18181b" strokeWidth="1" />
                <rect x="210" y={dumbbellY - 14} width="8" height="28" rx="2" fill="url(#ironPlate)" stroke="#18181b" strokeWidth="1.2" />
                <rect x="247" y={dumbbellY - 14} width="8" height="28" rx="2" fill="url(#ironPlate)" stroke="#18181b" strokeWidth="1.2" />

                {/* Head */}
                <use href="#nigerianAthleteHead" transform="translate(170, 95)" />
              </g>
            );
          })()}

          {/* ==============================================================
              DEFAULT / GENERIC / PLANK / SKIPPING FALLBACK
              ============================================================== */}
          {activeType !== 'squat' &&
            activeType !== 'bench_press' &&
            activeType !== 'row' &&
            activeType !== 'shoulder_press' &&
            activeType !== 'rdl' &&
            activeType !== 'bicep_curl' &&
            activeType !== 'lunges' && (
              <g id="realisticGenericScene">
                {/* Dynamic Athlete in Power Stance */}
                <ellipse cx="120" cy="330" rx="16" ry="8" fill={outfitPalette.shoesFill} stroke="#18181b" strokeWidth="1.2" />
                <ellipse cx="220" cy="330" rx="16" ry="8" fill={outfitPalette.shoesFill} stroke="#18181b" strokeWidth="1.2" />

                <path d="M 112 328 L 128 328 L 138 230 L 122 230 Z" fill="url(#realisticSkinGrad)" stroke="#2c140a" strokeWidth="1.2" />
                <path d="M 212 328 L 228 328 L 218 230 L 202 230 Z" fill="url(#realisticSkinGrad)" stroke="#2c140a" strokeWidth="1.2" />
                
                <rect x="122" y="210" width="96" height="35" rx="4" fill={outfitPalette.shortsFill} stroke="#18181b" strokeWidth="1.5" />
                <path d="M 124 212 L 120 120 L 220 120 L 216 212 Z" fill={outfitPalette.topFill} stroke="#18181b" strokeWidth="1.5" />
                
                <use href="#underArmourLogo" transform="translate(170, 145) scale(0.9)" />

                {/* Dynamic Muscle Highlight */}
                <ellipse
                  cx="170"
                  cy="165"
                  rx="30"
                  ry="25"
                  fill={viewModel === 'muscle_activation' ? 'url(#muscleGlowGrad)' : 'none'}
                  stroke={viewModel === 'muscle_activation' ? '#ea580c' : 'none'}
                  strokeWidth="1.5"
                />

                {/* Arms */}
                <path d="M 120 125 L 90 200 L 105 205 Z" fill="url(#realisticSkinGrad)" stroke="#2c140a" strokeWidth="1.2" />
                <path d="M 220 125 L 250 200 L 235 205 Z" fill="url(#realisticSkinGrad)" stroke="#2c140a" strokeWidth="1.2" />

                <use href="#nigerianAthleteHead" transform="translate(170, 98)" />
              </g>
            )}
        </svg>

        {/* Live Tempo Progress Bar at Bottom of Stage */}
        <div className="absolute bottom-0 inset-x-0 h-1.5 bg-slate-900 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-orange-500 via-amber-400 to-orange-600 transition-all duration-75"
            style={{ width: `${cycleProgress}%` }}
          />
        </div>
      </div>

      {/* Interactive Controls Bar: Play/Pause, Outfits & View Mode */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 p-3 rounded-2xl bg-white border border-orange-200 shadow-xs">
        
        {/* Playback Controls */}
        <div className="flex items-center space-x-1.5">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className={`p-2 rounded-xl font-bold text-xs flex items-center space-x-1.5 transition-all cursor-pointer ${
              isPlaying
                ? 'bg-orange-500 hover:bg-orange-600 text-white shadow-xs'
                : 'bg-slate-900 hover:bg-slate-800 text-amber-300'
            }`}
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-current" />}
            <span className="hidden sm:inline">{isPlaying ? 'Pause' : 'Play'}</span>
          </button>

          <button
            onClick={() => setCycleProgress(0)}
            className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors cursor-pointer"
            title="Restart cycle"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>

          <button
            onClick={() => setSpeed(speed === 1 ? 1.5 : speed === 1.5 ? 0.6 : 1)}
            className="px-2.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-extrabold text-[11px] transition-colors cursor-pointer"
            title="Cycle Speed"
          >
            {speed}x
          </button>
        </div>

        {/* View Mode Toggle: Realistic UA / Muscle Activation */}
        <div className="flex items-center space-x-1">
          <button
            onClick={() => setViewModel('realistic_ua')}
            className={`px-2.5 py-1.5 rounded-xl text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${
              viewModel === 'realistic_ua'
                ? 'bg-orange-500 text-white shadow-xs'
                : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
            }`}
          >
            Realistic UA Pro
          </button>

          <button
            onClick={() => setViewModel('muscle_activation')}
            className={`px-2.5 py-1.5 rounded-xl text-xs font-black uppercase tracking-wider transition-all cursor-pointer flex items-center space-x-1 ${
              viewModel === 'muscle_activation'
                ? 'bg-orange-500 text-white shadow-xs'
                : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
            }`}
          >
            <Activity className="w-3 h-3" />
            <span>Muscle Activation</span>
          </button>
        </div>

        {/* Under Armour Outfit Swatch Picker */}
        <div className="flex items-center space-x-1.5">
          <span className="text-[10px] font-black uppercase text-slate-400 hidden md:inline">
            UA Gear:
          </span>
          <button
            onClick={() => setOutfitStyle('heatgear_orange')}
            className={`w-6 h-6 rounded-full border-2 transition-all cursor-pointer ${
              outfitStyle === 'heatgear_orange' ? 'border-orange-500 scale-110 shadow-xs' : 'border-slate-300 opacity-60'
            }`}
            style={{ background: 'linear-gradient(135deg, #ea580c 50%, #09090b 50%)' }}
            title="UA HeatGear Flame Orange (Signature)"
          />
          <button
            onClick={() => setOutfitStyle('project_rock_iron')}
            className={`w-6 h-6 rounded-full border-2 transition-all cursor-pointer ${
              outfitStyle === 'project_rock_iron' ? 'border-amber-400 scale-110 shadow-xs' : 'border-slate-300 opacity-60'
            }`}
            style={{ background: 'linear-gradient(135deg, #3f3f46 50%, #fbbf24 50%)' }}
            title="UA Project Rock Iron & Gold"
          />
          <button
            onClick={() => setOutfitStyle('coldgear_stealth')}
            className={`w-6 h-6 rounded-full border-2 transition-all cursor-pointer ${
              outfitStyle === 'coldgear_stealth' ? 'border-sky-400 scale-110 shadow-xs' : 'border-slate-300 opacity-60'
            }`}
            style={{ background: 'linear-gradient(135deg, #0369a1 50%, #09090b 50%)' }}
            title="UA Iso-Chill Stealth Navy"
          />
        </div>

      </div>
    </div>
  );
}
