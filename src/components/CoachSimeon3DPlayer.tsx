import { useState, useEffect, useRef, useMemo } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import {
  Play,
  Pause,
  RotateCcw,
  Maximize2,
  Minimize2,
  Volume2,
  VolumeX,
  CheckCircle2,
  Timer,
  ChevronDown,
  ChevronUp,
  AlertTriangle,
  ShieldCheck,
  Sparkles,
  Dumbbell
} from 'lucide-react';
import { createSimeonTextures } from '../three/simeonTextures';
import { createCoachSimeonRig, MuscleGroupKey, PropKey } from '../three/simeonRig';
import {
  applyExercisePose,
  ExerciseAnimKey,
  getPropsForAnimation
} from '../three/exerciseAnimations';
import {
  DifficultyPrescription,
  FitnessDifficulty,
  MUSCLE_DISPLAY_NAMES
} from '../data/dailyFitnessGuideData';
import { speakWithNigerianVoice, stopNigerianSpeech } from '../utils/nigerianVoiceCoach';
import { playCountdownBeep, playCelebrationChime } from '../utils/audioUtils';
import { COACH_SIMEON_PORTRAIT } from '../data/exerciseVideoCatalog';

export interface CoachSimeon3DPlayerProps {
  exerciseId: string;
  exerciseName: string;
  animKey: ExerciseAnimKey;
  props?: PropKey[];
  highlightedMuscles: MuscleGroupKey[];
  muscleLabels?: string[];
  summary?: string;
  startPosition?: string;
  finishPosition?: string;
  postureCues?: string;
  breathingCues?: string;
  controlledMovement?: string;
  commonMistakes?: string[];
  beginnerAlternative?: string;
  safetyPrecautions?: string;
  voiceScript?: string;
  subtitles?: [string, string, string, string];
  plans?: Record<FitnessDifficulty, DifficultyPrescription>;
  isCompleted?: boolean;
  onToggleComplete?: (exerciseId: string) => void;
  compact?: boolean;
  autoPlay?: boolean;
}

type CameraPreset = 'front' | 'three_quarter' | 'side' | 'closeup';

const DEFAULT_PLANS: Record<FitnessDifficulty, DifficultyPrescription> = {
  Beginner: { sets: '3 Sets', reps: '8–10 Reps', durationSec: 35, restSec: 45, tempoNote: 'Controlled form' },
  Intermediate: { sets: '4 Sets', reps: '12 Reps', durationSec: 45, restSec: 40, tempoNote: 'Steady 2-1-1' },
  Advanced: { sets: '4 Sets', reps: '15–18 Reps', durationSec: 60, restSec: 30, tempoNote: 'Slow eccentric' }
};

function detectSoftwareWebGL(gl: WebGLRenderingContext | WebGL2RenderingContext): boolean {
  try {
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    if (ext) {
      const renderer = String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) || '');
      if (/swiftshader|llvmpipe|software|microsoft basic render|mesa offscreen/i.test(renderer)) {
        return true;
      }
    }
    const base = String(gl.getParameter(gl.RENDERER) || '');
    return /swiftshader|llvmpipe|software/i.test(base);
  } catch {
    return false;
  }
}

export function CoachSimeon3DPlayer({
  exerciseId,
  exerciseName,
  animKey,
  props,
  highlightedMuscles,
  muscleLabels,
  summary,
  startPosition,
  finishPosition,
  postureCues,
  breathingCues,
  controlledMovement,
  commonMistakes,
  beginnerAlternative,
  safetyPrecautions,
  voiceScript,
  subtitles,
  plans,
  isCompleted = false,
  onToggleComplete,
  compact = false,
  autoPlay = true
}: CoachSimeon3DPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(autoPlay);
  const [speed, setSpeed] = useState<number>(1);
  const [difficulty, setDifficulty] = useState<FitnessDifficulty>('Intermediate');
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [cameraPreset, setCameraPreset] = useState<CameraPreset>('three_quarter');
  const [showCoachingDetails, setShowCoachingDetails] = useState(!compact);
  const [phaseIdx, setPhaseIdx] = useState<0 | 1 | 2 | 3>(0);
  const [breathCue, setBreathCue] = useState<string>('Steady Breath');
  const [jointAngle, setJointAngle] = useState<number>(175);
  const [tensionPct, setTensionPct] = useState<number>(60);
  const [webglError, setWebglError] = useState<string | null>(null);

  // Rest timer state
  const activePlans = plans || DEFAULT_PLANS;
  const plan = activePlans[difficulty];
  const [restSecondsLeft, setRestSecondsLeft] = useState<number>(0);
  const [isRestRunning, setIsRestRunning] = useState<boolean>(false);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const mountRef = useRef<HTMLDivElement | null>(null);
  const isPlayingRef = useRef(isPlaying);
  const speedRef = useRef(speed);
  const animKeyRef = useRef(animKey);
  const musclesRef = useRef(highlightedMuscles);
  const propsRef = useRef<PropKey[]>(getPropsForAnimation(animKey, props));
  const phaseRef = useRef(0);
  const difficultyRef = useRef<FitnessDifficulty>(difficulty);
  const cameraTargetPresetRef = useRef<CameraPreset>('three_quarter');
  const applyPresetFnRef = useRef<((preset: CameraPreset) => void) | null>(null);

  const resolvedMusclesLabel = useMemo(() => {
    if (muscleLabels && muscleLabels.length > 0) return muscleLabels;
    return highlightedMuscles.map((k) => MUSCLE_DISPLAY_NAMES[k] || k);
  }, [muscleLabels, highlightedMuscles]);

  const resolvedSubtitles: [string, string, string, string] = useMemo(
    () =>
      subtitles || [
        startPosition || 'Set your athletic starting posture with core braced.',
        postureCues || 'Initiate movement with smooth controlled joint alignment.',
        breathingCues || 'Hold peak contraction briefly while exhaling smoothly.',
        finishPosition || 'Return cleanly to starting stance ready for next rep.'
      ],
    [subtitles, startPosition, postureCues, breathingCues, finishPosition]
  );

  // Sync live refs without tearing down WebGL context
  useEffect(() => {
    isPlayingRef.current = isPlaying;
  }, [isPlaying]);
  useEffect(() => {
    speedRef.current = speed;
  }, [speed]);
  useEffect(() => {
    animKeyRef.current = animKey;
    musclesRef.current = highlightedMuscles;
    propsRef.current = getPropsForAnimation(animKey, props);
    phaseRef.current = 0;
    setPhaseIdx(0);
    setRestSecondsLeft(0);
    setIsRestRunning(false);
  }, [animKey, exerciseId, highlightedMuscles, props]);
  useEffect(() => {
    difficultyRef.current = difficulty;
  }, [difficulty]);

  // Listen to browser fullscreen exit
  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  // Rest timer countdown loop
  useEffect(() => {
    if (!isRestRunning || restSecondsLeft <= 0) return;
    const t = window.setInterval(() => {
      setRestSecondsLeft((prev) => {
        if (prev <= 4 && prev > 1) {
          try {
            playCountdownBeep(false);
          } catch {
            // ignore audio error
          }
        }
        if (prev <= 1) {
          setIsRestRunning(false);
          try {
            playCelebrationChime();
          } catch {
            // ignore audio error
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(t);
  }, [isRestRunning, restSecondsLeft]);

  // Stop speech when unmounting or switching exercise
  useEffect(() => {
    return () => {
      stopNigerianSpeech();
      setIsSpeaking(false);
    };
  }, [exerciseId]);

  // Three.js WebGL scene setup (mounted once per player instance!)
  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        powerPreference: 'high-performance',
        alpha: false
      });
    } catch {
      setWebglError('3D preview unavailable in this browser context.');
      return;
    }

    const gl = renderer.getContext();
    const isSoftwareGl = detectSoftwareWebGL(gl);
    if (isSoftwareGl) {
      renderer.dispose();
      renderer = new THREE.WebGLRenderer({
        antialias: false,
        powerPreference: 'low-power',
        alpha: false
      });
    }

    const width = Math.max(240, mount.clientWidth || 640);
    const height = Math.max(220, mount.clientHeight || 380);
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height, false);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    mount.innerHTML = '';
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x18191e);
    scene.fog = new THREE.Fog(0x18191e, 7.5, 16);

    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 40);
    camera.position.set(1.85, 1.55, 3.35);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.enablePan = false;
    controls.minDistance = 1.45;
    controls.maxDistance = 6.2;
    controls.maxPolarAngle = Math.PI * 0.495;
    controls.target.set(0, 0.92, 0);
    controls.update();

    const applyPreset = (preset: CameraPreset) => {
      cameraTargetPresetRef.current = preset;
      const isMatPose = [
        'pushup',
        'diamond_pushup',
        'plank',
        'side_plank',
        'mountain_climber',
        'crunch',
        'bicycle_crunch',
        'flutter_kick',
        'dead_bug',
        'bird_dog',
        'glute_bridge',
        'superman',
        'cat_cow',
        'cobra_child_pose',
        'bench_press',
        'chest_fly'
      ].includes(animKeyRef.current);
      const ty = isMatPose ? 0.38 : 0.92;
      controls.target.set(0, ty, 0);
      if (preset === 'front') {
        camera.position.set(0, ty + 0.42, isMatPose ? 2.95 : 3.25);
      } else if (preset === 'side') {
        camera.position.set(isMatPose ? 2.85 : 3.15, ty + 0.36, 0.25);
      } else if (preset === 'closeup') {
        camera.position.set(0.55, ty + 0.52, isMatPose ? 1.95 : 2.05);
      } else {
        camera.position.set(isMatPose ? 2.15 : 1.78, ty + 0.62, isMatPose ? 2.25 : 2.95);
      }
      controls.update();
    };
    applyPresetFnRef.current = applyPreset;

    // Studio IBL reflections via RoomEnvironment
    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmrem.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmrem.dispose();

    // 3-point gym lighting matching reference photo's warm ceiling strip glow
    const hemi = new THREE.HemisphereLight(0xfff5e6, 0x2b303a, 1.05);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xfff0d8, 2.4);
    keyLight.position.set(3.2, 5.2, 4.0);
    if (!isSoftwareGl) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.camera.near = 1;
      keyLight.shadow.camera.far = 14;
      keyLight.shadow.camera.left = -3.2;
      keyLight.shadow.camera.right = 3.2;
      keyLight.shadow.camera.top = 3.6;
      keyLight.shadow.camera.bottom = -1.2;
      keyLight.shadow.bias = -0.0005;
    }
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xff8c3b, 0.95);
    rimLight.position.set(-3.2, 2.8, -3.4);
    scene.add(rimLight);

    const fillLight = new THREE.DirectionalLight(0xc8dcf8, 0.6);
    fillLight.position.set(-2.5, 1.8, 2.6);
    scene.add(fillLight);

    // Build textures & articulated Coach Simeon rig
    const textures = createSimeonTextures(renderer.capabilities.getMaxAnisotropy());
    const rig = createCoachSimeonRig(textures);
    rig.setActiveProps(propsRef.current);
    scene.add(rig.root);

    // Modern Gym Floor (dark speckled rubber)
    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(16, 16),
      new THREE.MeshStandardMaterial({
        map: textures.gymFloorMap,
        roughnessMap: textures.gymFloorRoughnessMap,
        roughness: 0.85,
        metalness: 0.08
      })
    );
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    scene.add(floor);

    // Sleek dark back wall with warm recessed ceiling strip glow & framed quote (echoing photo!)
    const backWall = new THREE.Mesh(
      new THREE.PlaneGeometry(14, 5.5),
      new THREE.MeshStandardMaterial({ color: 0x202228, roughness: 0.88, metalness: 0.06 })
    );
    backWall.position.set(0, 2.75, -3.4);
    scene.add(backWall);

    const warmStripMat = new THREE.MeshBasicMaterial({ color: 0xffd28e });
    const ceilingStrip = new THREE.Mesh(new THREE.BoxGeometry(5.2, 0.06, 0.08), warmStripMat);
    ceilingStrip.position.set(0, 3.05, -3.32);
    scene.add(ceilingStrip);

    const sideStripL = new THREE.Mesh(new THREE.BoxGeometry(0.06, 2.6, 0.08), warmStripMat);
    sideStripL.position.set(-2.6, 1.75, -3.32);
    scene.add(sideStripL);

    const sideStripR = sideStripL.clone();
    sideStripR.position.x = 2.6;
    scene.add(sideStripR);

    const poster = new THREE.Mesh(
      new THREE.PlaneGeometry(0.95, 1.42),
      new THREE.MeshStandardMaterial({ map: textures.wallMirrorLogoMap, roughness: 0.45 })
    );
    poster.position.set(1.65, 1.75, -3.34);
    scene.add(poster);

    // Subtle mirror reflection frame behind Coach Simeon
    const mirrorGlass = new THREE.Mesh(
      new THREE.PlaneGeometry(2.6, 2.3),
      new THREE.MeshStandardMaterial({ color: 0x2a2e38, roughness: 0.2, metalness: 0.65 })
    );
    mirrorGlass.position.set(-0.6, 1.45, -3.36);
    scene.add(mirrorGlass);

    applyPreset('three_quarter');

    // Context loss safety
    const onContextLost = (e: Event) => {
      e.preventDefault();
      setWebglError('Graphics context paused. Restoring Coach Simeon…');
    };
    const onContextRestored = () => {
      setWebglError(null);
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', onContextRestored);

    // ResizeObserver for responsive mobile & fullscreen resizing
    const ro = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const w = Math.max(240, Math.round(entry.contentRect.width));
      const h = Math.max(220, Math.round(entry.contentRect.height));
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    });
    ro.observe(mount);

    // Animation loop paced properly for both GPU and software WebGL
    let disposed = false;
    let rafId = 0;
    let softTimer: number | null = null;
    let lastTime = performance.now();
    let elapsed = 0;
    let lastHudUpdate = 0;
    let activePropsSignature = propsRef.current.join(',');

    const renderTick = (now: number) => {
      if (disposed) return;
      const dt = Math.min(0.08, (now - lastTime) / 1000);
      lastTime = now;
      elapsed += dt;

      const nextSig = propsRef.current.join(',');
      if (nextSig !== activePropsSignature) {
        activePropsSignature = nextSig;
        rig.setActiveProps(propsRef.current);
      }

      if (isPlayingRef.current) {
        const diffSpeedMult =
          difficultyRef.current === 'Beginner' ? 0.85 : difficultyRef.current === 'Advanced' ? 1.12 : 1.0;
        const cycleDuration = 2.6;
        phaseRef.current = (phaseRef.current + (dt * speedRef.current * diffSpeedMult) / cycleDuration) % 1;
      }

      const telemetry = applyExercisePose(
        rig,
        animKeyRef.current,
        phaseRef.current,
        elapsed,
        musclesRef.current,
        difficultyRef.current === 'Beginner' ? 0.88 : difficultyRef.current === 'Advanced' ? 1.08 : 1.0
      );

      controls.update();
      renderer.render(scene, camera);

      // Throttle React HUD state updates so 3D loop stays silky smooth
      if (now - lastHudUpdate > 140) {
        lastHudUpdate = now;
        setPhaseIdx((p) => (p === telemetry.phaseIndex ? p : telemetry.phaseIndex));
        setBreathCue((b) => (b === telemetry.breathCue ? b : telemetry.breathCue));
        setJointAngle((a) => (a === telemetry.jointAngleDeg ? a : telemetry.jointAngleDeg));
        setTensionPct((t) => (t === telemetry.tensionPct ? t : telemetry.tensionPct));
      }

      if (isSoftwareGl) {
        const gl2 = renderer.getContext() as WebGL2RenderingContext;
        if (gl2 && typeof gl2.fenceSync === 'function') {
          const sync = gl2.fenceSync(gl2.SYNC_GPU_COMMANDS_COMPLETE, 0);
          gl2.flush();
          const poll = () => {
            if (disposed) {
              if (sync) gl2.deleteSync(sync);
              return;
            }
            const status = sync ? gl2.getSyncParameter(sync, gl2.SYNC_STATUS) : gl2.SIGNALED;
            if (status === gl2.SIGNALED) {
              if (sync) gl2.deleteSync(sync);
              softTimer = window.setTimeout(() => renderTick(performance.now()), 80);
            } else {
              softTimer = window.setTimeout(poll, 16);
            }
          };
          softTimer = window.setTimeout(poll, 16);
        } else {
          softTimer = window.setTimeout(() => renderTick(performance.now()), 90);
        }
      } else {
        rafId = requestAnimationFrame(renderTick);
      }
    };

    if (isSoftwareGl) {
      softTimer = window.setTimeout(() => renderTick(performance.now()), 16);
    } else {
      rafId = requestAnimationFrame(renderTick);
    }

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      if (softTimer !== null) clearTimeout(softTimer);
      ro.disconnect();
      controls.dispose();
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', onContextRestored);
      envTarget.dispose();
      textures.dispose();
      scene.traverse((obj) => {
        if ((obj as THREE.Mesh).isMesh) {
          const mesh = obj as THREE.Mesh;
          mesh.geometry?.dispose();
          if (Array.isArray(mesh.material)) {
            mesh.material.forEach((m) => m.dispose());
          } else {
            mesh.material?.dispose();
          }
        }
      });
      renderer.dispose();
    };
  }, []);

  // Re-frame camera cleanly when switching exercises
  useEffect(() => {
    applyPresetFnRef.current?.(cameraTargetPresetRef.current);
  }, [animKey, exerciseId]);

  const handlePresetClick = (preset: CameraPreset) => {
    setCameraPreset(preset);
    applyPresetFnRef.current?.(preset);
  };

  const handleReplay = () => {
    phaseRef.current = 0;
    setPhaseIdx(0);
    setIsPlaying(true);
  };

  const handleToggleVoice = () => {
    if (isSpeaking) {
      stopNigerianSpeech();
      setIsSpeaking(false);
      return;
    }
    const script =
      voiceScript ||
      `${exerciseName}. ${resolvedSubtitles.join(' ')} ${postureCues || ''}`.trim();
    const ok = speakWithNigerianVoice(script, {
      addNaijaInflection: true,
      onEnd: () => setIsSpeaking(false)
    });
    if (ok) setIsSpeaking(true);
  };

  const handleToggleFullscreen = () => {
    const el = stageRef.current;
    if (!el) return;
    if (!document.fullscreenElement) {
      el.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  };

  const handleStartRestTimer = () => {
    const secs = plan.restSec > 0 ? plan.restSec : 45;
    setRestSecondsLeft(secs);
    setIsRestRunning(true);
  };

  return (
    <div
      ref={stageRef}
      className={`space-y-3 ${isFullscreen ? 'bg-slate-950 p-4 overflow-y-auto h-full w-full' : ''}`}
    >
      {/* Top Character Identity & Difficulty Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2.5 min-w-0">
          <img
            src={COACH_SIMEON_PORTRAIT}
            alt="Coach Simeon"
            referrerPolicy="no-referrer"
            className="w-9 h-9 rounded-full object-cover object-top border border-orange-500/70 shrink-0"
          />
          <div className="min-w-0">
            <h3 className={`text-sm sm:text-base font-black leading-tight truncate ${isFullscreen ? 'text-white' : 'text-slate-900'}`}>
              {exerciseName}
            </h3>
            <p className={`text-[11px] font-semibold truncate ${isFullscreen ? 'text-slate-300' : 'text-slate-600'}`}>
              3D Coach Simeon · {plan.sets} · {plan.reps} · {plan.durationSec >= 60 ? `${Math.round(plan.durationSec / 60)}m` : `${plan.durationSec}s`}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1 rounded-xl bg-slate-900/90 p-1">
          {(['Beginner', 'Intermediate', 'Advanced'] as FitnessDifficulty[]).map((lvl) => (
            <button
              key={lvl}
              type="button"
              onClick={() => setDifficulty(lvl)}
              className={`px-2.5 py-1.5 min-h-[34px] rounded-lg text-[10px] font-black uppercase tracking-wider transition-colors cursor-pointer whitespace-nowrap ${
                difficulty === lvl
                  ? 'bg-orange-500 text-white'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              {lvl.slice(0, 3) === 'Beg' ? 'Beginner' : lvl.slice(0, 3) === 'Int' ? 'Intermediate' : 'Advanced'}
            </button>
          ))}
        </div>
      </div>

      {/* 3D WebGL Canvas Stage (Zero backdrop-blur overlaid over WebGL canvas) */}
      <div
        className={`relative rounded-[24px] overflow-hidden bg-[#18191e] border border-white/15 shadow-[0_18px_40px_rgba(9,9,11,0.34)] ${
          isFullscreen
            ? 'h-[58vh] min-h-[320px]'
            : compact
            ? 'h-72 sm:h-80 w-full'
            : 'h-[340px] sm:h-[400px] w-full'
        }`}
      >
        <div ref={mountRef} className="w-full h-full touch-none" />

        {webglError && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-950/95 text-center p-6 text-white">
            <Dumbbell className="w-8 h-8 text-orange-400 mb-2" />
            <p className="text-sm font-bold">{webglError}</p>
            <p className="text-xs text-slate-400 mt-1">Use a WebGL-capable browser to view the 3D animated Coach Simeon.</p>
          </div>
        )}

        {/* Lightweight top-edge readout (opaque/semi-solid, no blur over WebGL) */}
        <div className="pointer-events-none absolute top-2.5 left-3 right-3 flex items-center justify-between gap-2 text-[10px] font-bold">
          <span className="px-2.5 py-1 rounded-md bg-slate-950/80 text-orange-300 uppercase tracking-wider">
            {breathCue}
          </span>
          <span className="px-2.5 py-1 rounded-md bg-slate-950/80 text-slate-100 font-mono tabular-nums">
            {jointAngle}° · {tensionPct}% Load
          </span>
        </div>

        {/* Bottom On-Screen Live Subtitle Bar (solid translucent gradient, zero blur) */}
        <div className="pointer-events-none absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/90 via-black/65 to-transparent px-4 pt-6 pb-3">
          <p className="text-[10px] font-black uppercase tracking-widest text-orange-400">
            Phase {phaseIdx + 1} / 4 · Drag to Rotate 360°
          </p>
          <p className="text-xs sm:text-sm font-bold text-white leading-snug mt-0.5">
            {resolvedSubtitles[phaseIdx]}
          </p>
        </div>
      </div>

      {/* Compact Control Dock */}
      <div className="rounded-2xl bg-white border border-slate-200/80 p-3 shadow-xs space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          {/* Play/Pause, Replay, Fullscreen */}
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setIsPlaying((v) => !v)}
              className="inline-flex items-center gap-1.5 px-3.5 min-h-[44px] rounded-xl bg-slate-900 hover:bg-black text-white text-xs font-black cursor-pointer whitespace-nowrap"
            >
              {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-current" />}
              <span>{isPlaying ? 'Pause' : 'Play'}</span>
            </button>

            <button
              type="button"
              onClick={handleReplay}
              className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 cursor-pointer"
              title="Replay demonstration"
            >
              <RotateCcw className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={handleToggleVoice}
              className={`inline-flex items-center gap-1.5 px-3 min-h-[44px] rounded-xl text-xs font-black cursor-pointer whitespace-nowrap ${
                isSpeaking
                  ? 'bg-orange-600 text-white'
                  : 'bg-orange-100 hover:bg-orange-200 text-orange-950'
              }`}
              title="Voice instructions"
            >
              {isSpeaking ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              <span className="hidden sm:inline">{isSpeaking ? 'Mute' : 'Voice'}</span>
            </button>

            <button
              type="button"
              onClick={handleToggleFullscreen}
              className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 cursor-pointer"
              title={isFullscreen ? 'Exit fullscreen' : 'Fullscreen mode'}
            >
              {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>
          </div>

          {/* Slow-Motion Speed Selector */}
          <div className="flex items-center gap-1 bg-slate-100 rounded-xl p-1">
            {[
              { label: '0.4× Slow', value: 0.4 },
              { label: '0.7×', value: 0.7 },
              { label: '1×', value: 1 }
            ].map((s) => (
              <button
                key={s.value}
                type="button"
                onClick={() => setSpeed(s.value)}
                className={`px-2.5 min-h-[34px] rounded-lg text-[10px] font-black tabular-nums cursor-pointer whitespace-nowrap ${
                  speed === s.value ? 'bg-orange-600 text-white' : 'text-slate-700 hover:text-slate-900'
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>

        {/* Camera Angle Presets + Rest Timer + Complete Toggle */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-slate-100">
          <div className="flex items-center gap-1">
            {(
              [
                ['three_quarter', '3/4'],
                ['front', 'Front'],
                ['side', 'Side'],
                ['closeup', 'Close']
              ] as [CameraPreset, string][]
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => handlePresetClick(key)}
                className={`px-2.5 py-1.5 min-h-[34px] rounded-lg text-[10px] font-bold uppercase tracking-wider cursor-pointer ${
                  cameraPreset === key
                    ? 'bg-slate-900 text-orange-300'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-600'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            {/* Rest Timer */}
            <button
              type="button"
              onClick={handleStartRestTimer}
              className={`inline-flex items-center gap-1.5 px-3 min-h-[38px] rounded-xl text-[11px] font-black tabular-nums cursor-pointer whitespace-nowrap ${
                isRestRunning
                  ? 'bg-amber-500 text-slate-950'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-800'
              }`}
            >
              <Timer className="w-3.5 h-3.5" />
              <span>{isRestRunning ? `Rest: ${restSecondsLeft}s` : `Rest Timer (${plan.restSec || 45}s)`}</span>
            </button>

            {/* Mark Exercise Completed */}
            {onToggleComplete && (
              <button
                type="button"
                onClick={() => onToggleComplete(exerciseId)}
                className={`inline-flex items-center gap-1.5 px-3 min-h-[38px] rounded-xl text-[11px] font-black cursor-pointer whitespace-nowrap ${
                  isCompleted
                    ? 'bg-emerald-600 text-white'
                    : 'bg-emerald-50 hover:bg-emerald-100 text-emerald-900 border border-emerald-200'
                }`}
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>{isCompleted ? 'Completed' : 'Mark Done'}</span>
              </button>
            )}
          </div>
        </div>

        {/* Highlighted Active Muscles Row (clean unboxed text with dot separators) */}
        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-700 pt-0.5">
          <span className="inline-flex items-center gap-1.5 font-bold text-slate-900">
            <Sparkles className="w-3.5 h-3.5 text-orange-600 shrink-0" />
            <span>Muscles: {resolvedMusclesLabel.join(' · ')}</span>
          </span>
          <span className="text-[10px] font-bold uppercase tracking-wider text-orange-700">
            {plan.tempoNote}
          </span>
        </div>
      </div>

      {/* Expandable Form & Safety Coaching Sheet */}
      {(startPosition || postureCues || commonMistakes || beginnerAlternative || safetyPrecautions) && (
        <div className="rounded-2xl bg-white border border-slate-200/80 overflow-hidden shadow-xs">
          <button
            type="button"
            onClick={() => setShowCoachingDetails((v) => !v)}
            className="w-full px-4 py-3 flex items-center justify-between text-left cursor-pointer hover:bg-slate-50 transition-colors"
          >
            <span className="text-xs font-black uppercase tracking-wider text-slate-900">
              Technique, Breathing, Mistakes & Safety Guide
            </span>
            {showCoachingDetails ? (
              <ChevronUp className="w-4 h-4 text-slate-500" />
            ) : (
              <ChevronDown className="w-4 h-4 text-slate-500" />
            )}
          </button>

          {showCoachingDetails && (
            <div className="px-4 pb-4 space-y-3 text-xs text-slate-700 border-t border-slate-100 pt-3">
              {summary && <p className="text-slate-600 leading-relaxed">{summary}</p>}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {startPosition && (
                  <div className="p-3 rounded-xl bg-slate-50">
                    <span className="text-[10px] font-black uppercase tracking-wider text-slate-500 block mb-0.5">
                      Starting Position
                    </span>
                    <p className="font-medium text-slate-800">{startPosition}</p>
                  </div>
                )}
                {finishPosition && (
                  <div className="p-3 rounded-xl bg-slate-50">
                    <span className="text-[10px] font-black uppercase tracking-wider text-slate-500 block mb-0.5">
                      Finishing Position
                    </span>
                    <p className="font-medium text-slate-800">{finishPosition}</p>
                  </div>
                )}
                {postureCues && (
                  <div className="p-3 rounded-xl bg-orange-50/70">
                    <span className="text-[10px] font-black uppercase tracking-wider text-orange-800 block mb-0.5">
                      Proper Posture
                    </span>
                    <p className="font-medium text-slate-800">{postureCues}</p>
                  </div>
                )}
                {breathingCues && (
                  <div className="p-3 rounded-xl bg-sky-50/70">
                    <span className="text-[10px] font-black uppercase tracking-wider text-sky-800 block mb-0.5">
                      Breathing Technique
                    </span>
                    <p className="font-medium text-slate-800">{breathingCues}</p>
                  </div>
                )}
              </div>

              {controlledMovement && (
                <p className="text-slate-700">
                  <strong className="text-slate-900">Controlled Tempo:</strong> {controlledMovement}
                </p>
              )}

              {commonMistakes && commonMistakes.length > 0 && (
                <div className="p-3 rounded-xl bg-rose-50/70 space-y-1">
                  <span className="inline-flex items-center gap-1 text-[10px] font-black uppercase tracking-wider text-rose-800">
                    <AlertTriangle className="w-3.5 h-3.5" />
                    Common Mistakes to Avoid
                  </span>
                  <ul className="list-disc list-inside space-y-0.5 text-slate-800">
                    {commonMistakes.map((m) => (
                      <li key={m}>{m}</li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {beginnerAlternative && (
                  <div className="p-3 rounded-xl bg-emerald-50/70">
                    <span className="text-[10px] font-black uppercase tracking-wider text-emerald-800 block mb-0.5">
                      Beginner-Friendly Alternative
                    </span>
                    <p className="font-medium text-slate-800">{beginnerAlternative}</p>
                  </div>
                )}
                {safetyPrecautions && (
                  <div className="p-3 rounded-xl bg-amber-50/80">
                    <span className="inline-flex items-center gap-1 text-[10px] font-black uppercase tracking-wider text-amber-900 mb-0.5">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      Safety Precautions
                    </span>
                    <p className="font-medium text-slate-800">{safetyPrecautions}</p>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
