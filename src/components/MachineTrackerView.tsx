import React, { useState, useRef, useEffect } from 'react';
import { 
  Camera, 
  Upload, 
  Sparkles, 
  Dumbbell, 
  Flame, 
  CheckCircle2, 
  RotateCcw, 
  Play, 
  Pause, 
  Plus, 
  Minus, 
  Save, 
  Trash2, 
  Share2, 
  History, 
  AlertTriangle, 
  Layers, 
  ChevronRight, 
  Search, 
  Zap, 
  Timer, 
  Award,
  Maximize2
} from 'lucide-react';
import { GYM_MACHINES } from '../data/gymMachinesData';
import { FitnessMachine, MachineSetLog, MachineWorkoutSession } from '../types';
import { saveMachineWorkoutSession, loadMachineWorkoutSessions, deleteMachineWorkoutSession, getMachineStats } from '../utils/machineStorage';
import { bluetoothAudio } from '../utils/bluetoothAudioService';
import { playCountdownBeep, playCelebrationChime } from '../utils/audioUtils';

interface MachineTrackerViewProps {
  onToast: (msg: string) => void;
  onWorkoutLogged?: (name: string, durationMinutes: number) => void;
}

export function MachineTrackerView({ onToast, onWorkoutLogged }: MachineTrackerViewProps) {
  // Machine Selection & Detection
  const [selectedMachine, setSelectedMachine] = useState<FitnessMachine>(GYM_MACHINES[0]);
  const [isScanning, setIsScanning] = useState<boolean>(false);
  const [isAiDetecting, setIsAiDetecting] = useState<boolean>(false);
  const [searchFilter, setSearchFilter] = useState<string>('');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [activeTab, setActiveTab] = useState<'tracker' | 'scan' | 'history'>('tracker');

  // Camera stream refs
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  // Live Workout Session State
  const [isLiveWorkoutActive, setIsLiveWorkoutActive] = useState<boolean>(false);
  const [workoutDurationSeconds, setWorkoutDurationSeconds] = useState<number>(0);
  const [currentWeightKg, setCurrentWeightKg] = useState<number>(25);
  const [liveRepCount, setLiveRepCount] = useState<number>(0);
  const [completedSets, setCompletedSets] = useState<MachineSetLog[]>([]);
  const [isRestTimerActive, setIsRestTimerActive] = useState<boolean>(false);
  const [restSecondsLeft, setRestSecondsLeft] = useState<number>(60);
  const [autoCadenceActive, setAutoCadenceActive] = useState<boolean>(false);

  // Saved Physical Machine Sessions History
  const [savedSessions, setSavedSessions] = useState<MachineWorkoutSession[]>([]);
  const [stats, setStats] = useState(getMachineStats());

  const workoutTimerRef = useRef<NodeJS.Timeout | null>(null);
  const restTimerRef = useRef<NodeJS.Timeout | null>(null);
  const cadenceTimerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    setSavedSessions(loadMachineWorkoutSessions());
    setStats(getMachineStats());
  }, []);

  // Live Workout Duration Timer
  useEffect(() => {
    if (isLiveWorkoutActive) {
      workoutTimerRef.current = setInterval(() => {
        setWorkoutDurationSeconds(prev => prev + 1);
      }, 1000);
    } else {
      if (workoutTimerRef.current) clearInterval(workoutTimerRef.current);
    }
    return () => {
      if (workoutTimerRef.current) clearInterval(workoutTimerRef.current);
    };
  }, [isLiveWorkoutActive]);

  // Rest Timer Countdown
  useEffect(() => {
    if (isRestTimerActive && restSecondsLeft > 0) {
      restTimerRef.current = setInterval(() => {
        setRestSecondsLeft(prev => {
          if (prev <= 1) {
            playCelebrationChime();
            bluetoothAudio.speakInEyewear('Rest complete! Step up for the next set!');
            setIsRestTimerActive(false);
            return 0;
          }
          if (prev <= 4) {
            playCountdownBeep();
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (restTimerRef.current) clearInterval(restTimerRef.current);
    }
    return () => {
      if (restTimerRef.current) clearInterval(restTimerRef.current);
    };
  }, [isRestTimerActive, restSecondsLeft]);

  // Auto-Cadence Metronome (Ticks every 3 seconds for concentric/eccentric count)
  useEffect(() => {
    if (autoCadenceActive) {
      cadenceTimerRef.current = setInterval(() => {
        setLiveRepCount(prev => {
          const next = prev + 1;
          playCountdownBeep();
          if (next % 5 === 0) {
            bluetoothAudio.calloutReps(next);
          }
          return next;
        });
      }, 3000);
    } else {
      if (cadenceTimerRef.current) clearInterval(cadenceTimerRef.current);
    }
    return () => {
      if (cadenceTimerRef.current) clearInterval(cadenceTimerRef.current);
    };
  }, [autoCadenceActive]);

  // Start / Stop Camera for Machine Detection
  const startCamera = async () => {
    try {
      setIsScanning(true);
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment' }
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.play();
      }
    } catch (err) {
      console.warn('Camera access denied or unavailable:', err);
      onToast('Camera access unavailable. You can use photo upload or quick preset selector!');
      setIsScanning(false);
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(t => t.stop());
      streamRef.current = null;
    }
    setIsScanning(false);
  };

  // Capture Frame & Send to Gemini Machine Vision AI
  const captureAndDetect = async () => {
    if (!videoRef.current || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const video = videoRef.current;
    canvas.width = video.videoWidth || 640;
    canvas.height = video.videoHeight || 480;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    const base64Data = canvas.toDataURL('image/jpeg', 0.85);

    stopCamera();
    await sendImageToAiDetection(base64Data);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async (event) => {
      const base64 = event.target?.result as string;
      if (base64) {
        await sendImageToAiDetection(base64);
      }
    };
    reader.readAsDataURL(file);
  };

  const sendImageToAiDetection = async (base64: string) => {
    setIsAiDetecting(true);
    onToast('Coach Simeon AI analyzing gym machine photo...');

    try {
      const response = await fetch('/api/ai/detect-machine', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ imageBase64: base64 })
      });
      const data = await response.json();

      if (data.success && data.machine) {
        const detected = data.machine;
        // Check if matches one of our predefined machines
        const match = GYM_MACHINES.find(m => 
          m.name.toLowerCase().includes(detected.name.toLowerCase()) || 
          detected.name.toLowerCase().includes(m.name.toLowerCase())
        );

        if (match) {
          setSelectedMachine(match);
          onToast(`Detected: ${match.name}! Auto-loaded for live workout.`);
        } else {
          // Construct custom detected machine
          const customMachine: FitnessMachine = {
            id: `custom_${Date.now()}`,
            name: detected.name,
            category: (detected.category as any) || 'Pin-Selectorized',
            primaryMuscle: detected.targetMuscles?.[0] || 'Target Muscle Group',
            secondaryMuscles: detected.targetMuscles?.slice(1) || [],
            description: detected.setupGuide || 'Machine detected via Coach Simeon Vision AI.',
            setupInstructions: [detected.setupGuide || 'Adjust seat and handles to shoulder alignment.'],
            proTips: detected.safetyCheckpoints || ['Keep core engaged', 'Controlled negative'],
            safetyWarnings: ['Maintain controlled eccentric movement'],
            calorieBurnPerMin: detected.calorieBurnRatePerMin || 8.0,
            iconName: 'dumbbell',
            sampleWeightOptionsKg: [20, 30, 40, 50, 60]
          };
          setSelectedMachine(customMachine);
          onToast(`Machine Identified: ${customMachine.name}!`);
        }
        setActiveTab('tracker');
      } else {
        onToast('Could not automatically identify machine. Selected default preset.');
      }
    } catch (err) {
      console.error('AI detection failed:', err);
      onToast('Detection service timed out. Please choose from the machine list below.');
    } finally {
      setIsAiDetecting(false);
    }
  };

  // Workout Controls
  const startLiveWorkout = () => {
    setIsLiveWorkoutActive(true);
    setWorkoutDurationSeconds(0);
    setCompletedSets([]);
    setLiveRepCount(0);
    playCelebrationChime();
    bluetoothAudio.speakInEyewear(`Live tracking started for ${selectedMachine.name}. Simeon Squad, let's work!`);
    onToast(`Live Workout Active on ${selectedMachine.name}!`);
  };

  const incrementRep = () => {
    const next = liveRepCount + 1;
    setLiveRepCount(next);
    if (next % 5 === 0) {
      bluetoothAudio.calloutReps(next);
    }
  };

  const decrementRep = () => {
    if (liveRepCount > 0) setLiveRepCount(liveRepCount - 1);
  };

  const logCurrentSet = () => {
    if (liveRepCount === 0) {
      onToast('Please count at least 1 repetition before logging set.');
      return;
    }
    const newSet: MachineSetLog = {
      setNumber: completedSets.length + 1,
      weightKg: currentWeightKg,
      reps: liveRepCount,
      completed: true,
      restSeconds: 60
    };
    const updated = [...completedSets, newSet];
    setCompletedSets(updated);
    setLiveRepCount(0);
    playCountdownBeep();

    // Start rest timer
    setRestSecondsLeft(60);
    setIsRestTimerActive(true);
    bluetoothAudio.speakInEyewear(`Set ${newSet.setNumber} logged! ${newSet.reps} reps at ${newSet.weightKg} kg. Take 60 seconds rest.`);
    onToast(`Set ${newSet.setNumber} logged: ${newSet.reps} reps @ ${newSet.weightKg}kg`);
  };

  const finishAndSavePhysicalSession = () => {
    if (completedSets.length === 0 && liveRepCount === 0) {
      onToast('No sets recorded yet! Log at least 1 set.');
      return;
    }

    // Auto log any pending reps
    let finalSets = [...completedSets];
    if (liveRepCount > 0) {
      finalSets.push({
        setNumber: finalSets.length + 1,
        weightKg: currentWeightKg,
        reps: liveRepCount,
        completed: true
      });
    }

    const durationMin = Math.max(1, Math.round(workoutDurationSeconds / 60));
    const totalVolume = finalSets.reduce((sum, s) => sum + (s.weightKg * s.reps), 0);
    const totalReps = finalSets.reduce((sum, s) => sum + s.reps, 0);
    const burned = Math.round(durationMin * (selectedMachine.calorieBurnPerMin || 8));

    const newSession: MachineWorkoutSession = {
      id: `session_${Date.now()}`,
      machineId: selectedMachine.id,
      machineName: selectedMachine.name,
      category: selectedMachine.category,
      primaryMuscle: selectedMachine.primaryMuscle,
      date: new Date().toISOString(),
      durationMinutes: durationMin,
      sets: finalSets,
      totalVolumeKg: totalVolume,
      totalReps: totalReps,
      estimatedCalories: burned,
      perceivedEffort: 'Heavy'
    };

    saveMachineWorkoutSession(newSession);
    setSavedSessions(loadMachineWorkoutSessions());
    setStats(getMachineStats());

    // Reset Live Workout
    setIsLiveWorkoutActive(false);
    setAutoCadenceActive(false);
    setIsRestTimerActive(false);
    setCompletedSets([]);
    setLiveRepCount(0);
    setWorkoutDurationSeconds(0);

    playCelebrationChime();
    bluetoothAudio.speakInEyewear(`Machine workout saved! ${totalVolume} kilograms moved on the ${selectedMachine.name}. Outstanding discipline!`);
    onWorkoutLogged?.(selectedMachine.name, durationMin);
    onToast(`Physical machine workout saved to your history! (${totalVolume}kg volume)`);
    setActiveTab('history');
  };

  const handleDeleteSession = (id: string) => {
    if (window.confirm('Delete this saved machine session from history?')) {
      const updated = deleteMachineWorkoutSession(id);
      setSavedSessions(updated);
      setStats(getMachineStats());
      onToast('Session removed from machine log.');
    }
  };

  // Filtered Machines
  const filteredMachines = GYM_MACHINES.filter(m => {
    const matchesSearch = m.name.toLowerCase().includes(searchFilter.toLowerCase()) || 
                          m.primaryMuscle.toLowerCase().includes(searchFilter.toLowerCase());
    const matchesCat = categoryFilter === 'all' || m.category === categoryFilter;
    return matchesSearch && matchesCat;
  });

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="space-y-6">
      
      {/* Top Banner: Fitness Model Brand & Machine Tracker */}
      <div className="bg-gradient-to-r from-orange-600 via-amber-600 to-orange-500 rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden">
        <div className="absolute -right-10 -bottom-10 w-64 h-64 bg-white/10 rounded-full blur-2xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="text-[11px] font-black uppercase tracking-widest text-amber-200 bg-black/20 px-3 py-1 rounded-full border border-white/10 inline-flex items-center">
              <Zap className="w-3 h-3 mr-1.5 fill-amber-300" />
              Coach Simeon AI Gym Scanner
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight">
              Live Machine Detection & Workout Tracking
            </h2>
            <p className="text-orange-100 text-xs sm:text-sm max-w-2xl leading-relaxed font-medium">
              Point your camera at any gym machine to instantly detect biomechanics, count live reps with cadence audio, whisper prompts to your Bluetooth glasses, and save your physical machine fleet history!
            </p>
          </div>

          {/* Machine Fleet Quick Counter */}
          <div className="bg-black/30 backdrop-blur-xs border border-white/20 p-4 rounded-2xl flex items-center space-x-4 shrink-0">
            <div className="text-center">
              <span className="text-2xl font-black text-amber-300 block">{stats.distinctMachinesCount}</span>
              <span className="text-[10px] uppercase font-bold text-orange-200">Machines Logged</span>
            </div>
            <div className="w-px h-8 bg-white/20" />
            <div className="text-center">
              <span className="text-2xl font-black text-white block">{(stats.totalVolumeKg / 1000).toFixed(1)}k</span>
              <span className="text-[10px] uppercase font-bold text-orange-200">Total Tonnes</span>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Sub-Tabs */}
      <div className="flex items-center space-x-2 border-b border-orange-200/80 pb-3 overflow-x-auto">
        <button
          onClick={() => setActiveTab('tracker')}
          className={`px-4 py-2 rounded-2xl text-xs font-black uppercase tracking-wider transition-all flex items-center space-x-2 cursor-pointer ${
            activeTab === 'tracker'
              ? 'bg-orange-500 text-white shadow-md shadow-orange-500/30'
              : 'bg-white hover:bg-orange-50 text-slate-700 border border-orange-200'
          }`}
        >
          <Dumbbell className="w-4 h-4" />
          <span>Live Machine Tracker</span>
        </button>

        <button
          onClick={() => setActiveTab('scan')}
          className={`px-4 py-2 rounded-2xl text-xs font-black uppercase tracking-wider transition-all flex items-center space-x-2 cursor-pointer ${
            activeTab === 'scan'
              ? 'bg-orange-500 text-white shadow-md shadow-orange-500/30'
              : 'bg-white hover:bg-orange-50 text-slate-700 border border-orange-200'
          }`}
        >
          <Camera className="w-4 h-4" />
          <span>AI Camera Machine Scanner</span>
        </button>

        <button
          onClick={() => setActiveTab('history')}
          className={`px-4 py-2 rounded-2xl text-xs font-black uppercase tracking-wider transition-all flex items-center space-x-2 cursor-pointer ${
            activeTab === 'history'
              ? 'bg-orange-500 text-white shadow-md shadow-orange-500/30'
              : 'bg-white hover:bg-orange-50 text-slate-700 border border-orange-200'
          }`}
        >
          <History className="w-4 h-4" />
          <span>Saved Machine Fleet ({savedSessions.length})</span>
        </button>
      </div>

      {/* TAB 1: LIVE MACHINE TRACKER */}
      {activeTab === 'tracker' && (
        <div className="space-y-6">
          
          {/* Active Machine Spotlight Card */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-orange-200/90 shadow-xl relative overflow-hidden">
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-5">
              
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <span className="px-3 py-1 rounded-full bg-orange-100 text-orange-800 font-extrabold text-[11px] uppercase tracking-wider">
                    {selectedMachine.category}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 font-extrabold text-[11px] uppercase tracking-wider">
                    Target: {selectedMachine.primaryMuscle}
                  </span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-black text-slate-900">
                  {selectedMachine.name}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 max-w-2xl leading-relaxed">
                  {selectedMachine.description}
                </p>
              </div>

              {/* Machine Switcher & Live Start Button */}
              <div className="flex items-center space-x-3 shrink-0">
                {!isLiveWorkoutActive ? (
                  <button
                    onClick={startLiveWorkout}
                    className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-black text-xs uppercase tracking-wider shadow-lg shadow-orange-500/30 transition-all active:scale-95 flex items-center space-x-2 cursor-pointer"
                  >
                    <Play className="w-4 h-4 fill-current" />
                    <span>Start Live Tracking</span>
                  </button>
                ) : (
                  <button
                    onClick={finishAndSavePhysicalSession}
                    className="px-6 py-3.5 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white font-black text-xs uppercase tracking-wider shadow-lg shadow-emerald-500/30 transition-all active:scale-95 flex items-center space-x-2 cursor-pointer"
                  >
                    <Save className="w-4 h-4" />
                    <span>Save & Log Machine</span>
                  </button>
                )}
              </div>
            </div>

            {/* Quick Setup & Form Cue Bar */}
            <div className="mt-5 pt-4 border-t border-orange-100 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3.5 rounded-2xl bg-orange-50/70 border border-orange-200/80">
                <span className="font-extrabold text-orange-950 block mb-1">
                  🔧 Machine Seat & Pin Setup:
                </span>
                <p className="text-slate-700 leading-relaxed font-normal">
                  {selectedMachine.setupInstructions[0]}
                </p>
              </div>
              <div className="p-3.5 rounded-2xl bg-emerald-50/70 border border-emerald-200/80">
                <span className="font-extrabold text-emerald-950 block mb-1">
                  💡 Coach Simeon Model Form Tip:
                </span>
                <p className="text-slate-700 leading-relaxed font-normal">
                  {selectedMachine.proTips[0]}
                </p>
              </div>
            </div>
          </div>

          {/* ACTIVE LIVE WORKOUT COCKPIT */}
          {isLiveWorkoutActive ? (
            <div className="bg-gradient-to-br from-slate-950 via-slate-900 to-orange-950 text-white rounded-3xl p-6 sm:p-8 border border-orange-500/40 shadow-2xl space-y-6">
              
              {/* Cockpit Status Bar */}
              <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-white/10">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 rounded-full bg-emerald-500 animate-ping" />
                  <span className="text-xs font-black uppercase tracking-wider text-emerald-400">
                    Live Physical Tracking Active
                  </span>
                  <span className="text-slate-400 text-xs font-mono">
                    Time: {formatTime(workoutDurationSeconds)}
                  </span>
                </div>

                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => setAutoCadenceActive(!autoCadenceActive)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center space-x-1.5 cursor-pointer ${
                      autoCadenceActive 
                        ? 'bg-amber-400 text-slate-950 font-black' 
                        : 'bg-white/10 hover:bg-white/20 text-slate-200'
                    }`}
                    title="Auto-ticks every 3 seconds for cadence rep counting"
                  >
                    <Timer className="w-3.5 h-3.5" />
                    <span>Auto-Cadence {autoCadenceActive ? 'ON' : 'OFF'}</span>
                  </button>

                  <button
                    onClick={() => {
                      setIsRestTimerActive(true);
                      setRestSecondsLeft(60);
                    }}
                    className="px-3 py-1.5 rounded-xl bg-orange-500/30 hover:bg-orange-500/50 text-orange-200 border border-orange-500/40 text-xs font-bold transition-colors cursor-pointer"
                  >
                    60s Rest Timer
                  </button>
                </div>
              </div>

              {/* Rest Timer Banner */}
              {isRestTimerActive && (
                <div className="bg-amber-500/20 border border-amber-400/50 p-4 rounded-2xl flex items-center justify-between animate-pulse">
                  <div className="flex items-center space-x-3">
                    <Timer className="w-5 h-5 text-amber-400 animate-spin" />
                    <div>
                      <span className="text-xs font-black uppercase text-amber-300 block">Rest & Muscle Recovery</span>
                      <span className="text-lg font-black font-mono text-white">{restSecondsLeft}s remaining</span>
                    </div>
                  </div>
                  <button
                    onClick={() => setIsRestTimerActive(false)}
                    className="px-3 py-1 rounded-xl bg-white/20 hover:bg-white/30 text-white text-xs font-bold"
                  >
                    Skip Rest
                  </button>
                </div>
              )}

              {/* Main Live Counters Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Repetition Live Counter */}
                <div className="bg-slate-900/80 rounded-3xl p-6 border border-orange-500/30 flex flex-col items-center justify-between text-center space-y-4">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-orange-400">
                    Live Repetition Counter (Set #{completedSets.length + 1})
                  </span>

                  <div className="my-2">
                    <span className="text-6xl sm:text-7xl font-black font-mono tracking-tighter text-white">
                      {liveRepCount}
                    </span>
                    <span className="block text-xs uppercase font-bold text-slate-400 mt-1">Reps Counted</span>
                  </div>

                  {/* Big Touch Buttons */}
                  <div className="flex items-center justify-center space-x-3 w-full max-w-xs">
                    <button
                      onClick={decrementRep}
                      className="w-14 h-14 rounded-2xl bg-slate-800 hover:bg-slate-700 text-white flex items-center justify-center font-black text-xl transition-all active:scale-90 cursor-pointer"
                    >
                      <Minus className="w-6 h-6" />
                    </button>

                    <button
                      onClick={incrementRep}
                      className="flex-1 py-4 rounded-2xl bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-slate-950 font-black text-lg uppercase tracking-wider transition-all shadow-lg shadow-orange-500/40 active:scale-95 cursor-pointer flex items-center justify-center space-x-2"
                    >
                      <Plus className="w-6 h-6 stroke-[3]" />
                      <span>+1 Rep</span>
                    </button>
                  </div>
                </div>

                {/* Weight Load & Set Logging */}
                <div className="bg-slate-900/80 rounded-3xl p-6 border border-orange-500/30 flex flex-col justify-between space-y-4">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-extrabold uppercase tracking-wider text-orange-400">
                        Weight Stack / Plates (kg)
                      </span>
                      <span className="text-xs font-bold text-slate-400">
                        Total Volume: {completedSets.reduce((sum, s) => sum + (s.weightKg * s.reps), 0) + (currentWeightKg * liveRepCount)} kg
                      </span>
                    </div>

                    <div className="flex items-center space-x-3">
                      <input
                        type="number"
                        min="0"
                        max="500"
                        step="2.5"
                        value={currentWeightKg}
                        onChange={(e) => setCurrentWeightKg(Math.max(0, Number(e.target.value)))}
                        className="text-3xl font-black font-mono bg-slate-800 border border-slate-700 rounded-2xl px-4 py-2 text-white w-32 focus:outline-hidden focus:border-orange-500"
                      />
                      <div className="flex flex-wrap gap-1.5">
                        {[5, 10, 20].map(val => (
                          <button
                            key={val}
                            onClick={() => setCurrentWeightKg(prev => prev + val)}
                            className="px-2.5 py-1.5 rounded-xl bg-slate-800 hover:bg-orange-600 text-xs font-bold text-slate-200 transition-colors"
                          >
                            +{val}kg
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Completed Sets Summary in this session */}
                  <div className="space-y-1.5">
                    <span className="text-[11px] font-bold text-slate-400 uppercase">Logged Sets:</span>
                    {completedSets.length === 0 ? (
                      <p className="text-xs text-slate-500 italic">No completed sets yet. Tap "Log Set" when finished.</p>
                    ) : (
                      <div className="flex flex-wrap gap-2">
                        {completedSets.map((s) => (
                          <span key={s.setNumber} className="text-xs px-3 py-1 rounded-xl bg-orange-500/20 text-orange-200 border border-orange-500/40 font-mono">
                            Set #{s.setNumber}: {s.reps} reps @ {s.weightKg}kg
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <button
                    onClick={logCurrentSet}
                    className="w-full py-4 rounded-2xl bg-white hover:bg-slate-100 text-slate-950 font-black text-xs uppercase tracking-wider transition-all shadow-md active:scale-95 cursor-pointer flex items-center justify-center space-x-2"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span>Log Set #{completedSets.length + 1} & Start Rest</span>
                  </button>
                </div>

              </div>

              {/* End & Save Session Action */}
              <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
                <span className="text-xs text-slate-400 font-medium">
                  Done exercising on {selectedMachine.name}? Save to permanently log your physical machine fleet history.
                </span>

                <button
                  onClick={finishAndSavePhysicalSession}
                  className="w-full sm:w-auto px-6 py-3 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white font-black text-xs uppercase tracking-wider shadow-lg shadow-emerald-500/30 transition-all cursor-pointer"
                >
                  Complete & Save Machine Workout
                </button>
              </div>

            </div>
          ) : (
            /* Quick Preset Machine Selector */
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-orange-200/90 shadow-sm space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h4 className="text-lg font-black text-slate-900">
                    Select Fitness Machine from Gym Fleet
                  </h4>
                  <p className="text-xs text-slate-500 font-medium">
                    Or use the AI Camera Scanner above to scan any commercial machine automatically.
                  </p>
                </div>

                {/* Category Filter Pills */}
                <div className="flex flex-wrap gap-1.5">
                  {['all', 'Cable & Pulley', 'Plate Loaded', 'Pin-Selectorized', 'Cardio'].map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setCategoryFilter(cat)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                        categoryFilter === cat
                          ? 'bg-orange-500 text-white shadow-xs'
                          : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                      }`}
                    >
                      {cat === 'all' ? 'All Machines' : cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Machines Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredMachines.map((mach) => {
                  const isCurrent = selectedMachine.id === mach.id;
                  return (
                    <div
                      key={mach.id}
                      onClick={() => setSelectedMachine(mach)}
                      className={`p-5 rounded-2xl border transition-all cursor-pointer text-left space-y-2 ${
                        isCurrent
                          ? 'bg-orange-50/90 border-orange-400 shadow-md ring-2 ring-orange-400/40'
                          : 'bg-white hover:bg-slate-50 border-slate-200/80'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-md bg-orange-100 text-orange-800">
                          {mach.category}
                        </span>
                        <span className="text-[11px] font-bold text-slate-500">
                          ~{mach.calorieBurnPerMin} kcal/min
                        </span>
                      </div>

                      <h5 className="text-base font-black text-slate-900 leading-snug">
                        {mach.name}
                      </h5>

                      <p className="text-xs text-emerald-700 font-bold">
                        Primary: {mach.primaryMuscle}
                      </p>

                      <div className="pt-2 flex items-center justify-between text-xs font-bold text-orange-600">
                        <span>{isCurrent ? 'Selected Active' : 'Tap to Select'}</span>
                        <ChevronRight className="w-4 h-4" />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

        </div>
      )}

      {/* TAB 2: AI CAMERA MACHINE SCANNER */}
      {activeTab === 'scan' && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-orange-200/90 shadow-xl space-y-6">
          <div className="max-w-2xl">
            <span className="text-xs font-black uppercase tracking-wider text-orange-600 bg-orange-50 px-3 py-1 rounded-full border border-orange-200">
              Computer Vision & Gym Biomechanics
            </span>
            <h3 className="text-2xl font-black text-slate-900 mt-2">
              Instant Fitness Machine Detector
            </h3>
            <p className="text-slate-600 text-xs sm:text-sm mt-1 leading-relaxed font-normal">
              Point your smartphone or tablet camera at any workout machine, weight rack, or cable tower in your gym. Coach Simeon's AI Vision analyzes the frame, classifies the equipment, and immediately sets up your rep counter.
            </p>
          </div>

          {/* Camera Viewfinder Box */}
          <div className="relative rounded-3xl bg-slate-950 overflow-hidden min-h-[340px] flex flex-col items-center justify-center border border-slate-800 shadow-2xl">
            {isScanning ? (
              <div className="relative w-full h-full flex items-center justify-center">
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  muted
                  className="w-full h-auto max-h-[500px] object-cover"
                />

                {/* Futuristic Scanner Reticle Overlay */}
                <div className="absolute inset-0 pointer-events-none flex flex-col items-center justify-center p-6">
                  <div className="w-64 h-64 border-2 border-dashed border-orange-400 rounded-3xl animate-pulse relative">
                    <div className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-amber-300" />
                    <div className="absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-amber-300" />
                    <div className="absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 border-amber-300" />
                    <div className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-amber-300" />
                  </div>
                  <span className="mt-4 px-3 py-1 rounded-full bg-black/70 text-orange-300 text-xs font-mono font-bold tracking-widest uppercase">
                    Align Machine in Frame
                  </span>
                </div>

                {/* Capture Floating Action Button */}
                <div className="absolute bottom-6 flex items-center space-x-3">
                  <button
                    onClick={captureAndDetect}
                    disabled={isAiDetecting}
                    className="px-6 py-3.5 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-slate-950 font-black text-xs uppercase tracking-wider shadow-2xl shadow-orange-500/50 flex items-center space-x-2 transition-all active:scale-95 cursor-pointer"
                  >
                    <Camera className="w-4 h-4" />
                    <span>{isAiDetecting ? 'AI Scanning...' : 'Snap & Identify Machine'}</span>
                  </button>

                  <button
                    onClick={stopCamera}
                    className="px-4 py-3.5 rounded-full bg-white/20 hover:bg-white/30 text-white text-xs font-bold transition-colors cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <div className="p-8 text-center space-y-4 text-white">
                <div className="w-16 h-16 rounded-3xl bg-gradient-to-br from-orange-500 to-amber-500 text-slate-950 flex items-center justify-center mx-auto shadow-xl shadow-orange-500/30">
                  <Camera className="w-8 h-8" />
                </div>
                <div>
                  <h4 className="text-lg font-black">Camera Ready for Live Gym Detection</h4>
                  <p className="text-xs text-slate-400 max-w-md mx-auto mt-1">
                    Tap below to open your camera or upload a gym photo directly from your gallery.
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                  <button
                    onClick={startCamera}
                    className="px-6 py-3 rounded-2xl bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-slate-950 font-black text-xs uppercase tracking-wider shadow-lg shadow-orange-500/30 transition-all active:scale-95 cursor-pointer flex items-center space-x-2"
                  >
                    <Camera className="w-4 h-4" />
                    <span>Open Live Camera</span>
                  </button>

                  <label className="px-6 py-3 rounded-2xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs uppercase tracking-wider transition-all cursor-pointer flex items-center space-x-2 border border-slate-700">
                    <Upload className="w-4 h-4" />
                    <span>Upload Machine Photo</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileUpload}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>
            )}
            <canvas ref={canvasRef} className="hidden" />
          </div>

          {/* Machine Detection AI Highlights */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
            <div className="p-4 rounded-2xl bg-orange-50/80 border border-orange-200">
              <span className="text-xs font-black uppercase tracking-wider text-orange-900 block mb-1">
                ⚡ Pin & Cable Recognition
              </span>
              <p className="text-xs text-slate-600 leading-relaxed font-normal">
                Detects pulley adjustments, weight stack pin locations, and cable attachments (ropes, V-bars, straight bars).
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-orange-50/80 border border-orange-200">
              <span className="text-xs font-black uppercase tracking-wider text-orange-900 block mb-1">
                🛡️ Biomechanical Joint Safety
              </span>
              <p className="text-xs text-slate-600 leading-relaxed font-normal">
                Auto-recommends footplate height, backrest angle, and knee joint pivot lines to protect your spine.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-orange-50/80 border border-orange-200">
              <span className="text-xs font-black uppercase tracking-wider text-orange-900 block mb-1">
                🎧 Audio Glass Sync
              </span>
              <p className="text-xs text-slate-600 leading-relaxed font-normal">
                Transfers detected machine rep cadence and target muscles straight to your Bluetooth glasses.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: SAVED PHYSICAL MACHINE WORKOUT HISTORY */}
      {activeTab === 'history' && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-orange-200/90 shadow-xl space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <span className="text-xs font-black uppercase tracking-wider text-orange-600 bg-orange-50 px-3 py-1 rounded-full border border-orange-200">
                Physical Gym Log
              </span>
              <h3 className="text-2xl font-black text-slate-900 mt-2">
                Your Conquered Machine Fleet
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 font-medium">
                Every physical machine you have trained on is logged here with exact volume, sets, and date.
              </p>
            </div>

            {/* Summary metrics badge */}
            <div className="bg-orange-50 border border-orange-200 px-4 py-2.5 rounded-2xl text-xs font-bold text-orange-900">
              <span>{savedSessions.length} Total Physical Sessions Saved</span>
            </div>
          </div>

          {/* Machine History List */}
          {savedSessions.length === 0 ? (
            <div className="p-12 text-center rounded-3xl bg-slate-50 border border-dashed border-slate-300 space-y-3">
              <Dumbbell className="w-10 h-10 text-slate-400 mx-auto" />
              <h4 className="text-base font-black text-slate-800">No Physical Machines Logged Yet</h4>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                Step onto the gym floor, select any machine from the tracker tab, count your live sets, and tap "Save & Log Machine".
              </p>
              <button
                onClick={() => setActiveTab('tracker')}
                className="px-5 py-2.5 rounded-2xl bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer"
              >
                Go to Machine Tracker
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {savedSessions.map((session) => (
                <div
                  key={session.id}
                  className="p-5 sm:p-6 rounded-2xl bg-slate-50/70 hover:bg-white border border-slate-200/90 transition-all space-y-3"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-md bg-orange-100 text-orange-800">
                          {session.category}
                        </span>
                        <span className="text-xs font-bold text-emerald-700">
                          {session.primaryMuscle}
                        </span>
                      </div>
                      <h4 className="text-lg font-black text-slate-900 mt-1">
                        {session.machineName}
                      </h4>
                    </div>

                    <div className="flex items-center space-x-2 text-xs text-slate-500">
                      <span>{new Date(session.date).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })}</span>
                      <button
                        onClick={() => handleDeleteSession(session.id)}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                        title="Delete Session"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Sets Breakdown Grid */}
                  <div className="flex flex-wrap gap-2 pt-1">
                    {session.sets.map((st) => (
                      <span
                        key={st.setNumber}
                        className="px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-xs font-mono font-bold text-slate-800"
                      >
                        Set #{st.setNumber}: {st.reps} reps @ {st.weightKg}kg
                      </span>
                    ))}
                  </div>

                  {/* Bottom Stats Line */}
                  <div className="pt-2 flex flex-wrap items-center justify-between text-xs font-semibold text-slate-600 border-t border-slate-200/60 gap-2">
                    <div className="flex items-center space-x-4">
                      <span>Total Volume: <strong className="text-slate-900">{session.totalVolumeKg} kg</strong></span>
                      <span>Total Reps: <strong className="text-slate-900">{session.totalReps}</strong></span>
                      <span>Burned: <strong className="text-orange-600">~{session.estimatedCalories} kcal</strong></span>
                    </div>

                    <a
                      href={`https://wa.me/2349033333333?text=${encodeURIComponent(`Hey Coach Simeon! Here is my machine workout session: ${session.machineName}, ${session.sets.length} sets, ${session.totalReps} total reps with ${session.totalVolumeKg}kg total volume moved! #SimeonSquad`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center space-x-1 text-emerald-700 hover:text-emerald-800 font-bold"
                    >
                      <Share2 className="w-3.5 h-3.5" />
                      <span>Share to Coach WhatsApp</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

    </div>
  );
}
