import { useState, useEffect, useRef, useMemo } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  Volume2,
  VolumeX,
  Video,
  Film,
  Sparkles,
  CheckCircle2,
  Gauge
} from 'lucide-react';
import { speakWithNigerianVoice, stopNigerianSpeech } from '../utils/nigerianVoiceCoach';
import {
  getUniqueExerciseVideoConfig,
  ExerciseVideoConfig,
  COACH_SIMEON_PORTRAIT
} from '../data/exerciseVideoCatalog';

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
  exerciseId?: string;
  exerciseType?: ExerciseAnimationType | string;
  exerciseName?: string;
  focusMuscles?: string;
  instructions?: string;
  tip?: string;
  compact?: boolean;
  autoPlay?: boolean;
}

// Keep exported helper for backward compatibility with EquipmentGuideView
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

// In-memory Blob URL cache so each unique exercise video is rendered once and replayed instantaneously
const synthesizedVideoCache = new Map<string, string>();

function loadImageElement(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = (err) => reject(err);
    img.src = src;
  });
}

function drawCoverImage(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  width: number,
  height: number,
  scale: number,
  offsetX: number,
  offsetY: number,
  alpha = 1
) {
  ctx.save();
  ctx.globalAlpha = alpha;
  const imgRatio = img.width / img.height;
  const targetRatio = width / height;
  let drawW = width;
  let drawH = height;

  if (imgRatio > targetRatio) {
    drawH = height;
    drawW = height * imgRatio;
  } else {
    drawW = width;
    drawH = width / imgRatio;
  }

  drawW *= scale;
  drawH *= scale;

  const dx = (width - drawW) / 2 + offsetX;
  const dy = (height - drawH) * 0.28 + offsetY;
  ctx.drawImage(img, dx, dy, drawW, drawH);
  ctx.restore();
}

function renderExerciseFrame(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  primaryImg: HTMLImageElement,
  secondaryImg: HTMLImageElement | null,
  config: ExerciseVideoConfig,
  progress01: number // 0..1 loop
) {
  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = '#09090b';
  ctx.fillRect(0, 0, width, height);

  const phaseIndex = Math.min(3, Math.floor(progress01 * 4));
  const phase = config.phases[phaseIndex];
  const wave = Math.sin(progress01 * Math.PI * 2);
  const pulse01 = (Math.sin(progress01 * Math.PI * 2 - Math.PI / 2) + 1) / 2;

  // Motion vectors tailored per biomechanical category so each video has unique realistic camera & kinetic energy
  let scale = 1.06;
  let offsetX = 0;
  let offsetY = 0;
  switch (config.motionStyle) {
    case 'squat_depth':
      scale = 1.05 + pulse01 * 0.08;
      offsetY = pulse01 * 18 - 6;
      break;
    case 'pushup_press':
    case 'bench_arch':
      scale = 1.06 + pulse01 * 0.07;
      offsetY = pulse01 * 14 - 4;
      break;
    case 'overhead_drive':
      scale = 1.08 + (1 - pulse01) * 0.06;
      offsetY = -pulse01 * 16 + 6;
      break;
    case 'hinge_pull':
    case 'kettlebell_snap':
      scale = 1.05 + pulse01 * 0.08;
      offsetX = wave * 12;
      offsetY = pulse01 * 10 - 5;
      break;
    case 'cardio_sprint':
      scale = 1.07 + Math.abs(wave) * 0.07;
      offsetX = Math.sin(progress01 * Math.PI * 4) * 9;
      offsetY = -Math.abs(Math.sin(progress01 * Math.PI * 6)) * 12;
      break;
    case 'core_rotation':
      scale = 1.06 + pulse01 * 0.07;
      offsetX = wave * 14;
      break;
    case 'band_tension':
      scale = 1.04 + pulse01 * 0.09;
      offsetX = wave * 10;
      break;
    case 'curl_peak':
      scale = 1.07 + pulse01 * 0.07;
      offsetY = -pulse01 * 10;
      break;
    default:
      scale = 1.04 + pulse01 * 0.06;
      offsetY = wave * 6;
  }

  // Smooth crossfade to secondary posture / equipment angle during middle contraction phase (0.48 - 0.80)
  const secondaryWeight =
    secondaryImg && progress01 > 0.45 && progress01 < 0.85
      ? Math.sin(((progress01 - 0.45) / 0.4) * Math.PI) * 0.88
      : 0;

  drawCoverImage(ctx, primaryImg, width, height, scale, offsetX, offsetY, 1);
  if (secondaryImg && secondaryWeight > 0.02) {
    drawCoverImage(
      ctx,
      secondaryImg,
      width,
      height,
      1.04 + (1 - pulse01) * 0.06,
      -offsetX * 0.6,
      offsetY * 0.5,
      secondaryWeight
    );
  }

  // Cinematic atmospheric gradient for crystal-clear caption readability
  const grad = ctx.createLinearGradient(0, 0, 0, height);
  grad.addColorStop(0, 'rgba(9, 9, 11, 0.52)');
  grad.addColorStop(0.28, 'rgba(9, 9, 11, 0.06)');
  grad.addColorStop(0.66, 'rgba(9, 9, 11, 0.14)');
  grad.addColorStop(1, 'rgba(9, 9, 11, 0.88)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, width, height);

  // Subtle top SF Brand pill inside video
  ctx.save();
  ctx.fillStyle = 'rgba(234, 88, 12, 0.92)';
  ctx.beginPath();
  if (typeof ctx.roundRect === 'function') {
    ctx.roundRect(18, 16, 178, 28, 14);
  } else {
    ctx.rect(18, 16, 178, 28);
  }
  ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.font = '800 11px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText('SF MODEL VIDEO GUIDE', 30, 34);

  // Top-right Phase Tension indicator
  ctx.fillStyle = 'rgba(15, 23, 42, 0.72)';
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.25)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  if (typeof ctx.roundRect === 'function') {
    ctx.roundRect(width - 154, 16, 136, 28, 14);
  } else {
    ctx.rect(width - 154, 16, 136, 28);
  }
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#fb923c';
  ctx.font = '800 11px ui-monospace, monospace';
  ctx.fillText(`${phase.angleDeg}° • ${phase.tensionPct}% LOAD`, width - 142, 34);

  // Bottom phase title & live form instruction caption
  ctx.fillStyle = '#fdba74';
  ctx.font = '800 12px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText(`${phase.label.toUpperCase()}  •  ${config.tempo.toUpperCase()}`, 20, height - 50);

  ctx.fillStyle = '#ffffff';
  ctx.font = '700 16px "Outfit", system-ui, sans-serif';
  ctx.fillText(phase.cue.slice(0, 56), 20, height - 26);

  // Clean progress bar at bottom edge
  ctx.fillStyle = 'rgba(255, 255, 255, 0.22)';
  ctx.fillRect(0, height - 5, width, 5);
  ctx.fillStyle = '#f97316';
  ctx.fillRect(0, height - 5, width * progress01, 5);
  ctx.restore();
}

export function AnimatedFitnessModel({
  exerciseId,
  exerciseName = 'Bodyweight Prison Squats',
  focusMuscles,
  instructions,
  tip,
  compact = false,
  autoPlay = true
}: AnimatedFitnessModelProps) {
  const config = useMemo(
    () =>
      getUniqueExerciseVideoConfig({
        exerciseId,
        exerciseName,
        focusMuscles,
        instructions,
        tip
      }),
    [exerciseId, exerciseName, focusMuscles, instructions, tip]
  );

  const [isPlaying, setIsPlaying] = useState(autoPlay);
  const [speed, setSpeed] = useState<number>(1);
  const [phaseIdx, setPhaseIdx] = useState<number>(0);
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);
  const [videoUrl, setVideoUrl] = useState<string | null>(() => {
    return synthesizedVideoCache.get(config.guideId) || null;
  });
  const [isEncodingVideo, setIsEncodingVideo] = useState<boolean>(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const progressRef = useRef<number>(0);
  const imagesRef = useRef<{ primary: HTMLImageElement | null; secondary: HTMLImageElement | null }>({
    primary: null,
    secondary: null
  });

  // Load images cleanly whenever config changes
  useEffect(() => {
    let active = true;
    const cached = synthesizedVideoCache.get(config.guideId) || null;
    setVideoUrl(cached);
    progressRef.current = 0;
    setPhaseIdx(0);

    Promise.all([
      loadImageElement(config.primaryImage),
      loadImageElement(config.secondaryImage).catch(() => null)
    ])
      .then(([primary, secondary]) => {
        if (!active) return;
        imagesRef.current = { primary, secondary };
      })
      .catch(() => {
        // Ignore transient image decode error
      });

    return () => {
      active = false;
    };
  }, [config.guideId, config.primaryImage, config.secondaryImage]);

  // Synthesize an authentic playable HTML5 <video> Blob (WebM/MP4 via MediaRecorder) once per unique exercise guideId
  useEffect(() => {
    if (synthesizedVideoCache.has(config.guideId)) {
      setVideoUrl(synthesizedVideoCache.get(config.guideId)!);
      return;
    }

    if (typeof window === 'undefined' || typeof MediaRecorder === 'undefined') {
      return;
    }

    let cancelled = false;
    let recorder: MediaRecorder | null = null;
    let frameTimer: number | null = null;

    const synthesizeClip = async () => {
      try {
        setIsEncodingVideo(true);
        const [primaryImg, secondaryImg] = await Promise.all([
          loadImageElement(config.primaryImage),
          loadImageElement(config.secondaryImage).catch(() => null)
        ]);
        if (cancelled) return;

        const offscreen = document.createElement('canvas');
        offscreen.width = 720;
        offscreen.height = 480;
        const ctx = offscreen.getContext('2d');
        if (!ctx || typeof offscreen.captureStream !== 'function') {
          setIsEncodingVideo(false);
          return;
        }

        const mimeCandidates = [
          'video/webm;codecs=vp9',
          'video/webm;codecs=vp8',
          'video/webm',
          'video/mp4'
        ];
        const mimeType = mimeCandidates.find((m) => MediaRecorder.isTypeSupported(m));
        if (!mimeType) {
          setIsEncodingVideo(false);
          return;
        }

        const stream = offscreen.captureStream(24);
        const chunks: BlobPart[] = [];
        recorder = new MediaRecorder(stream, {
          mimeType,
          videoBitsPerSecond: 1_400_000
        });

        recorder.ondataavailable = (ev) => {
          if (ev.data && ev.data.size > 0) {
            chunks.push(ev.data);
          }
        };

        recorder.onstop = () => {
          if (cancelled || chunks.length === 0) {
            setIsEncodingVideo(false);
            return;
          }
          const blob = new Blob(chunks, { type: mimeType });
          const blobUrl = URL.createObjectURL(blob);
          synthesizedVideoCache.set(config.guideId, blobUrl);
          if (!cancelled) {
            setVideoUrl(blobUrl);
            setIsEncodingVideo(false);
          }
        };

        const totalFrames = 72; // 3.0 seconds @ 24fps seamless loop
        let currentFrame = 0;

        // Paint frame 0 before starting capture
        renderExerciseFrame(ctx, 720, 480, primaryImg, secondaryImg, config, 0);
        recorder.start(120);

        frameTimer = window.setInterval(() => {
          if (cancelled) {
            if (frameTimer) clearInterval(frameTimer);
            return;
          }
          currentFrame += 1;
          const progress = currentFrame / totalFrames;
          renderExerciseFrame(ctx, 720, 480, primaryImg, secondaryImg, config, Math.min(1, progress));

          if (currentFrame >= totalFrames) {
            if (frameTimer) clearInterval(frameTimer);
            if (recorder && recorder.state !== 'inactive') {
              recorder.stop();
            }
          }
        }, 41);
      } catch {
        if (!cancelled) setIsEncodingVideo(false);
      }
    };

    synthesizeClip();

    return () => {
      cancelled = true;
      if (frameTimer) clearInterval(frameTimer);
      try {
        if (recorder && recorder.state !== 'inactive') {
          recorder.stop();
        }
      } catch {
        // Ignore recorder cleanup errors
      }
    };
  }, [config]);

  // Live 0ms Canvas Fallback Loop when video clip is encoding or in environments without MediaRecorder
  useEffect(() => {
    if (videoUrl) return;
    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.1, (now - lastTime) / 1000);
      lastTime = now;

      if (isPlaying) {
        progressRef.current = (progressRef.current + (dt * speed) / 3.4) % 1;
        const nextPhase = Math.min(3, Math.floor(progressRef.current * 4));
        setPhaseIdx((prev) => (prev === nextPhase ? prev : nextPhase));
      }

      const canvas = canvasRef.current;
      const imgs = imagesRef.current;
      if (canvas && imgs.primary) {
        const ctx = canvas.getContext('2d');
        if (ctx) {
          renderExerciseFrame(
            ctx,
            canvas.width,
            canvas.height,
            imgs.primary,
            imgs.secondary,
            config,
            progressRef.current
          );
        }
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [videoUrl, isPlaying, speed, config]);

  // Sync HTML5 <video> element playback & speed
  useEffect(() => {
    const vid = videoRef.current;
    if (!vid || !videoUrl) return;
    vid.playbackRate = speed;
    if (isPlaying) {
      vid.play().catch(() => {});
    } else {
      vid.pause();
    }
  }, [isPlaying, speed, videoUrl]);

  const handleVideoTimeUpdate = () => {
    const vid = videoRef.current;
    if (!vid || !vid.duration) return;
    const p = vid.currentTime / vid.duration;
    progressRef.current = p;
    const nextPhase = Math.min(3, Math.floor(p * 4));
    setPhaseIdx((prev) => (prev === nextPhase ? prev : nextPhase));
  };

  const handleJumpPhase = (idx: number) => {
    setPhaseIdx(idx);
    const targetProgress = idx * 0.25 + 0.04;
    progressRef.current = targetProgress;
    if (videoRef.current && videoRef.current.duration) {
      videoRef.current.currentTime = targetProgress * videoRef.current.duration;
    }
  };

  const handleRestart = () => {
    setPhaseIdx(0);
    progressRef.current = 0;
    setIsPlaying(true);
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play().catch(() => {});
    }
  };

  const handleToggleVoice = () => {
    if (isSpeaking) {
      stopNigerianSpeech();
      setIsSpeaking(false);
      return;
    }
    const ok = speakWithNigerianVoice(
      `${config.title}. ${config.voiceScript}`,
      {
        addNaijaInflection: true,
        onEnd: () => setIsSpeaking(false)
      }
    );
    if (ok) {
      setIsSpeaking(true);
    }
  };

  const activePhase = config.phases[phaseIdx] || config.phases[0];

  return (
    <div className="space-y-3 select-none">
      {/* Top SF Model Video Strip */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-0.5">
        <div className="flex items-center gap-2 min-w-0">
          <img
            src={COACH_SIMEON_PORTRAIT}
            alt={config.instructorName}
            className="w-8 h-8 rounded-full object-cover object-top border border-orange-400/70 shrink-0 shadow-xs"
          />
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="inline-flex items-center px-2 py-0.5 rounded-lg bg-slate-900/90 text-white text-[10px] font-black uppercase tracking-wider whitespace-nowrap">
                <Film className="w-3 h-3 mr-1 text-orange-400" />
                {config.instructorName}
              </span>
              <span className="text-[10px] font-bold text-orange-700 bg-orange-100/90 px-2 py-0.5 rounded-lg whitespace-nowrap">
                {config.sfOutfitLabel}
              </span>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={handleToggleVoice}
          className={`inline-flex items-center space-x-1.5 px-3 py-2 min-h-[40px] rounded-2xl text-[11px] font-black uppercase tracking-wider transition-all active:scale-95 cursor-pointer whitespace-nowrap shrink-0 shadow-xs border ${
            isSpeaking
              ? 'bg-slate-900 text-orange-300 border-orange-500/60'
              : 'bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white border-orange-400/50'
          }`}
        >
          {isSpeaking ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
          <span>{isSpeaking ? 'Stop Audio Guide' : 'Hear Model Guide'}</span>
        </button>
      </div>

      {/* Main Photorealistic Humanlike SF Model Video Viewport */}
      <div
        className={`relative overflow-hidden rounded-[26px] bg-slate-950 border border-white/25 shadow-[0_16px_40px_rgba(15,23,42,0.28)] ${
          compact ? 'aspect-[4/3] max-h-72 w-full' : 'aspect-[16/11] max-h-96 w-full'
        }`}
      >
        {videoUrl ? (
          <video
            ref={videoRef}
            key={videoUrl}
            src={videoUrl}
            autoPlay={autoPlay}
            loop
            muted
            playsInline
            controls
            onTimeUpdate={handleVideoTimeUpdate}
            className="w-full h-full object-cover bg-slate-950"
          />
        ) : (
          <div className="relative w-full h-full">
            {/* Photorealistic Image Base visible instantly at 0ms */}
            <img
              src={config.primaryImage}
              alt={`${config.title} demonstrated by ${config.instructorName}`}
              className="absolute inset-0 w-full h-full object-cover object-top"
            />
            {/* Kinetic Real-time Canvas Render Layer */}
            <canvas
              ref={canvasRef}
              width={720}
              height={480}
              className="relative z-10 w-full h-full object-cover"
            />
          </div>
        )}

        {/* Top Specular Liquid Glass Metadata Badge when video native controls aren't covering top */}
        <div className="pointer-events-none absolute top-2.5 left-2.5 right-2.5 z-20 flex items-center justify-between gap-2">
          <div className="px-2.5 py-1 rounded-full bg-slate-950/60 backdrop-blur-xl border border-white/25 text-white text-[10px] font-bold flex items-center space-x-1.5 shadow-sm">
            <Video className="w-3 h-3 text-orange-400" />
            <span className="truncate max-w-[165px]">
              {videoUrl ? 'HD Model Video Ready' : isEncodingVideo ? 'Rendering Video Loop…' : 'Live Model Demo'}
            </span>
          </div>

          <div className="px-2.5 py-1 rounded-full bg-slate-950/60 backdrop-blur-xl border border-white/25 text-amber-200 text-[10px] font-mono font-bold tabular-nums shadow-sm">
            {config.durationLabel}
          </div>
        </div>
      </div>

      {/* Liquid Glass Playback & Phase Control Dock */}
      <div className="liquid-glass rounded-2xl p-3 space-y-2.5">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          {/* Play / Pause & Restart */}
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setIsPlaying((prev) => !prev)}
              className="inline-flex items-center justify-center space-x-1.5 px-3.5 min-h-[40px] rounded-xl bg-slate-900 hover:bg-black text-white text-xs font-black transition-all active:scale-95 cursor-pointer whitespace-nowrap"
            >
              {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-current" />}
              <span>{isPlaying ? 'Pause' : 'Play Video'}</span>
            </button>

            <button
              type="button"
              onClick={handleRestart}
              className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-white/80 hover:bg-white text-slate-800 border border-slate-200/80 transition-all active:scale-95 cursor-pointer"
              title="Restart exercise video"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>

          {/* Tempo / Angle Live Pill */}
          <div className="flex items-center gap-2 text-[11px] font-bold text-slate-700">
            <span className="inline-flex items-center px-2.5 py-1 rounded-xl bg-white/80 border border-orange-200/80 text-slate-900 tabular-nums whitespace-nowrap">
              <Gauge className="w-3.5 h-3.5 mr-1 text-orange-600" />
              {activePhase.angleDeg}° • {activePhase.tensionPct}% Load
            </span>

            {/* Speed Switcher */}
            <div className="flex items-center bg-white/80 rounded-xl border border-slate-200/80 p-0.5">
              {[0.75, 1, 1.25].map((sp) => (
                <button
                  key={sp}
                  type="button"
                  onClick={() => setSpeed(sp)}
                  className={`px-2 py-1 rounded-lg text-[10px] font-black tabular-nums cursor-pointer transition-colors ${
                    speed === sp
                      ? 'bg-orange-600 text-white'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {sp}x
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* 4-Step Interactive Exercise Phase Scrubber */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
          {config.phases.map((p, idx) => {
            const isActive = phaseIdx === idx;
            return (
              <button
                key={p.label}
                type="button"
                onClick={() => handleJumpPhase(idx)}
                className={`text-left p-2 rounded-xl border transition-all cursor-pointer ${
                  isActive
                    ? 'bg-orange-600 text-white border-orange-500 shadow-xs'
                    : 'bg-white/70 hover:bg-white text-slate-700 border-slate-200/70'
                }`}
              >
                <div className="flex items-center justify-between text-[10px] font-black uppercase tracking-tight">
                  <span className="truncate">{p.label}</span>
                  {isActive && <CheckCircle2 className="w-3 h-3 shrink-0 ml-1" />}
                </div>
                <p
                  className={`text-[10px] leading-snug mt-0.5 line-clamp-1 ${
                    isActive ? 'text-orange-100' : 'text-slate-500'
                  }`}
                >
                  {p.cue}
                </p>
              </button>
            );
          })}
        </div>

        {/* Target Muscle & Unique Guide Footer */}
        <div className="flex items-center justify-between gap-2 pt-0.5 text-[11px] text-slate-600">
          <span className="inline-flex items-center font-bold text-slate-800 truncate">
            <Sparkles className="w-3.5 h-3.5 mr-1 text-orange-600 shrink-0" />
            Targets: {focusMuscles || config.focusMuscles}
          </span>
          <span className="font-mono text-[10px] text-slate-500 whitespace-nowrap shrink-0">
            {config.tempo}
          </span>
        </div>
      </div>
    </div>
  );
}
