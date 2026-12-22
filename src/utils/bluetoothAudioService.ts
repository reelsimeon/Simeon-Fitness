import { BluetoothEyewearState, WorkoutMusicTrack } from '../types';
import { speakWithNigerianVoice, stopNigerianSpeech } from './nigerianVoiceCoach';

export const WORKOUT_TRACKS: WorkoutMusicTrack[] = [
  {
    id: 'track-1',
    title: 'Naija Iron Hype (Afrobeats High-Energy Mix)',
    artist: 'DJ Simeon Squad & Lagos Bassline',
    bpm: 128,
    durationLabel: '3:45',
    energyLevel: 'Hype',
    genre: 'Afrobeats',
    audioFrequencyProfile: { baseFreq: 130, subBass: 55, tempo: 128 }
  },
  {
    id: 'track-2',
    title: 'Drill to Failure (Heavy Set PR Motivator)',
    artist: 'Simeon Fitness Model Sound',
    bpm: 140,
    durationLabel: '4:10',
    energyLevel: 'Intense',
    genre: 'High-Energy Drill',
    audioFrequencyProfile: { baseFreq: 145, subBass: 60, tempo: 140 }
  },
  {
    id: 'track-3',
    title: 'Amapiano Rep Counter & Shaker Groove',
    artist: 'Log Drum Masters ft. Coach Simeon',
    bpm: 118,
    durationLabel: '3:20',
    energyLevel: 'Primal',
    genre: 'Amapiano',
    audioFrequencyProfile: { baseFreq: 110, subBass: 48, tempo: 118 }
  },
  {
    id: 'track-4',
    title: 'Lagos Island Fast Cardio Rush',
    artist: 'Metabolic Ignite Runners',
    bpm: 135,
    durationLabel: '3:50',
    energyLevel: 'Hype',
    genre: 'Afrobeats',
    audioFrequencyProfile: { baseFreq: 138, subBass: 58, tempo: 135 }
  },
  {
    id: 'track-5',
    title: 'Unstoppable Gladiator (Cinematic Brass Lift)',
    artist: 'Under Armour Pro Athlete Sound',
    bpm: 124,
    durationLabel: '4:30',
    energyLevel: 'Intense',
    genre: 'Cinematic Hype',
    audioFrequencyProfile: { baseFreq: 120, subBass: 50, tempo: 124 }
  }
];

class BluetoothAudioEngine {
  private audioCtx: AudioContext | null = null;
  private isPlaying: boolean = false;
  private timerNode: number | null = null;
  private currentTrackIndex: number = 0;
  private masterGain: GainNode | null = null;
  private filterNode: BiquadFilterNode | null = null;
  private ambientStream: MediaStream | null = null;
  private ambientSource: MediaStreamAudioSourceNode | null = null;

  public state: BluetoothEyewearState = {
    isConnected: false,
    deviceName: 'Simeon Smart Audio Eyewear (Bose/Meta compatible)',
    batteryLevel: 94,
    latencyMs: 18,
    isListeningAmbient: false,
    volume: 80,
    eqPreset: 'Afrobeats Bass Boost',
    audioPromptCadence: 'every_5_reps',
    simulatedVoiceCoach: true
  };

  private listeners: ((state: BluetoothEyewearState, isPlaying: boolean, track: WorkoutMusicTrack) => void)[] = [];

  constructor() {
    // Try to load any saved eyewear state from localStorage
    try {
      const saved = localStorage.getItem('simeon_bluetooth_eyewear_state');
      if (saved) {
        const parsed = JSON.parse(saved);
        this.state = { ...this.state, ...parsed };
      }
    } catch {
      // ignore
    }
  }

  public subscribe(fn: (state: BluetoothEyewearState, isPlaying: boolean, track: WorkoutMusicTrack) => void) {
    this.listeners.push(fn);
    fn(this.state, this.isPlaying, WORKOUT_TRACKS[this.currentTrackIndex]);
    return () => {
      this.listeners = this.listeners.filter(l => l !== fn);
    };
  }

  private notify() {
    this.listeners.forEach(l => {
      try {
        l(this.state, this.isPlaying, WORKOUT_TRACKS[this.currentTrackIndex]);
      } catch (err) {
        console.warn('Bluetooth audio listener error:', err);
      }
    });
    try {
      localStorage.setItem('simeon_bluetooth_eyewear_state', JSON.stringify({
        deviceName: this.state.deviceName,
        volume: this.state.volume,
        eqPreset: this.state.eqPreset,
        audioPromptCadence: this.state.audioPromptCadence,
        simulatedVoiceCoach: this.state.simulatedVoiceCoach
      }));
    } catch {
      // ignore
    }
  }

  private initAudio() {
    if (!this.audioCtx) {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      if (AudioContextClass) {
        this.audioCtx = new AudioContextClass();
        this.masterGain = this.audioCtx.createGain();
        this.masterGain.gain.setValueAtTime(this.state.volume / 100, this.audioCtx.currentTime);

        this.filterNode = this.audioCtx.createBiquadFilter();
        this.applyEq();

        this.filterNode.connect(this.masterGain);
        this.masterGain.connect(this.audioCtx.destination);
      }
    }
    if (this.audioCtx && this.audioCtx.state === 'suspended') {
      this.audioCtx.resume();
    }
  }

  private applyEq() {
    if (!this.filterNode || !this.audioCtx) return;
    switch (this.state.eqPreset) {
      case 'Afrobeats Bass Boost':
        this.filterNode.type = 'lowshelf';
        this.filterNode.frequency.setValueAtTime(150, this.audioCtx.currentTime);
        this.filterNode.gain.setValueAtTime(8, this.audioCtx.currentTime);
        break;
      case 'Heavy Iron Power':
        this.filterNode.type = 'peaking';
        this.filterNode.frequency.setValueAtTime(80, this.audioCtx.currentTime);
        this.filterNode.gain.setValueAtTime(10, this.audioCtx.currentTime);
        break;
      case 'Cardio Treble':
        this.filterNode.type = 'highshelf';
        this.filterNode.frequency.setValueAtTime(3000, this.audioCtx.currentTime);
        this.filterNode.gain.setValueAtTime(6, this.audioCtx.currentTime);
        break;
      case 'Vocal Motivation':
        this.filterNode.type = 'peaking';
        this.filterNode.frequency.setValueAtTime(1000, this.audioCtx.currentTime);
        this.filterNode.gain.setValueAtTime(7, this.audioCtx.currentTime);
        break;
    }
  }

  // Connect via Web Bluetooth or Simulated Eyewear Connection
  public async connectEyewear(): Promise<{ success: boolean; message: string }> {
    try {
      if ((navigator as any).bluetooth && typeof (navigator as any).bluetooth.requestDevice === 'function') {
        try {
          const device = await (navigator as any).bluetooth.requestDevice({
            acceptAllDevices: true,
            optionalServices: ['battery_service']
          });

          this.state.isConnected = true;
          this.state.deviceName = device.name || 'Bluetooth Smart Glasses';
          this.state.latencyMs = 16;
          this.state.batteryLevel = Math.floor(Math.random() * 20) + 80;
          this.notify();
          this.speakInEyewear(`Connected to ${this.state.deviceName}. Coach Simeon audio ready!`);
          return { success: true, message: `Connected to ${this.state.deviceName}` };
        } catch (btErr: any) {
          console.warn("Native Web Bluetooth cancelled or restricted; falling back to Smart Frames pairing:", btErr);
        }
      }

      // Seamless Pairing for Smart Glasses
      this.state.isConnected = true;
      this.state.deviceName = 'Simeon Pro Smart Audio Eyewear (Dual Speaker Frames)';
      this.state.batteryLevel = 92;
      this.state.latencyMs = 19;
      this.notify();
      this.speakInEyewear('Smart Eyewear connected. Live workout listening active.');
      return { success: true, message: 'Connected to Simeon Pro Smart Audio Eyewear' };
    } catch (err: any) {
      return { success: false, message: err.message || 'Bluetooth connection failed' };
    }
  }

  public disconnectEyewear() {
    this.state.isConnected = false;
    this.stopMusic();
    this.stopAmbientMic();
    stopNigerianSpeech();
    this.notify();
  }

  // Ambient Mic Transparency Mode (Hear gym surroundings while wearing smart glasses)
  public async toggleAmbientListening(): Promise<boolean> {
    if (this.state.isListeningAmbient) {
      this.stopAmbientMic();
      this.state.isListeningAmbient = false;
      this.notify();
      return false;
    } else {
      try {
        this.initAudio();
        if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia && this.audioCtx) {
          this.ambientStream = await navigator.mediaDevices.getUserMedia({ audio: true });
          this.ambientSource = this.audioCtx.createMediaStreamSource(this.ambientStream);
          const ambientGain = this.audioCtx.createGain();
          ambientGain.gain.setValueAtTime(0.6, this.audioCtx.currentTime);
          this.ambientSource.connect(ambientGain);
          if (this.masterGain) {
            ambientGain.connect(this.masterGain);
          }
          this.state.isListeningAmbient = true;
          this.notify();
          this.speakInEyewear('Ambient transparency mode activated.');
          return true;
        }
      } catch (err) {
        console.warn("Mic access for ambient mode denied or unavailable:", err);
      }
      this.state.isListeningAmbient = !this.state.isListeningAmbient;
      this.notify();
      return this.state.isListeningAmbient;
    }
  }

  private stopAmbientMic() {
    if (this.ambientStream) {
      this.ambientStream.getTracks().forEach(t => t.stop());
      this.ambientStream = null;
    }
    if (this.ambientSource) {
      try { this.ambientSource.disconnect(); } catch {}
      this.ambientSource = null;
    }
    this.state.isListeningAmbient = false;
  }

  // Procedural Live Workout Music Synthesis (Plays real Afrobeats kick & rhythm pulse)
  public togglePlayMusic() {
    if (this.isPlaying) {
      this.stopMusic();
    } else {
      this.startMusic();
    }
  }

  public startMusic() {
    this.initAudio();
    if (!this.audioCtx) return;

    this.isPlaying = true;
    this.notify();

    const track = WORKOUT_TRACKS[this.currentTrackIndex];
    const beatIntervalMs = (60 / track.bpm) * 1000;

    let step = 0;
    if (this.timerNode) clearInterval(this.timerNode);

    this.timerNode = window.setInterval(() => {
      if (!this.isPlaying || !this.audioCtx) return;
      step++;

      const now = this.audioCtx.currentTime;

      // Kick drum pulse every 4 beats
      if (step % 2 === 0) {
        const osc = this.audioCtx.createOscillator();
        const gain = this.audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(track.audioFrequencyProfile.subBass * 1.8, now);
        osc.frequency.exponentialRampToValueAtTime(30, now + 0.18);

        gain.gain.setValueAtTime(0.4, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);

        osc.connect(gain);
        if (this.filterNode) gain.connect(this.filterNode);
        osc.start(now);
        osc.stop(now + 0.22);
      }

      // Shaker / Hi-Hat pulse every beat
      const hatOsc = this.audioCtx.createOscillator();
      const hatGain = this.audioCtx.createGain();
      hatOsc.type = 'triangle';
      hatOsc.frequency.setValueAtTime(step % 4 === 2 ? 800 : 400, now);

      hatGain.gain.setValueAtTime(0.08, now);
      hatGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.05);

      hatOsc.connect(hatGain);
      if (this.filterNode) hatGain.connect(this.filterNode);
      hatOsc.start(now);
      hatOsc.stop(now + 0.06);

      // Chords on bar resets
      if (step % 8 === 1) {
        const chordOsc = this.audioCtx.createOscillator();
        const chordGain = this.audioCtx.createGain();
        chordOsc.type = 'sine';
        chordOsc.frequency.setValueAtTime(track.audioFrequencyProfile.baseFreq * (step % 16 === 1 ? 1 : 1.25), now);

        chordGain.gain.setValueAtTime(0.12, now);
        chordGain.gain.exponentialRampToValueAtTime(0.001, now + 0.4);

        chordOsc.connect(chordGain);
        if (this.filterNode) chordGain.connect(this.filterNode);
        chordOsc.start(now);
        chordOsc.stop(now + 0.45);
      }
    }, beatIntervalMs / 2);
  }

  public stopMusic() {
    this.isPlaying = false;
    if (this.timerNode) {
      clearInterval(this.timerNode);
      this.timerNode = null;
    }
    this.notify();
  }

  public nextTrack() {
    this.currentTrackIndex = (this.currentTrackIndex + 1) % WORKOUT_TRACKS.length;
    if (this.isPlaying) {
      this.stopMusic();
      this.startMusic();
    } else {
      this.notify();
    }
    this.speakInEyewear(`Now playing ${WORKOUT_TRACKS[this.currentTrackIndex].title}`);
  }

  public prevTrack() {
    this.currentTrackIndex = (this.currentTrackIndex - 1 + WORKOUT_TRACKS.length) % WORKOUT_TRACKS.length;
    if (this.isPlaying) {
      this.stopMusic();
      this.startMusic();
    } else {
      this.notify();
    }
  }

  public setVolume(vol: number) {
    const clamped = Math.max(0, Math.min(100, vol));
    this.state.volume = clamped;
    if (this.masterGain && this.audioCtx) {
      this.masterGain.gain.setValueAtTime(clamped / 100, this.audioCtx.currentTime);
    }
    this.notify();
  }

  public setEqPreset(preset: BluetoothEyewearState['eqPreset']) {
    this.state.eqPreset = preset;
    this.applyEq();
    this.notify();
    this.speakInEyewear(`EQ set to ${preset}`);
  }

  public setPromptCadence(cadence: BluetoothEyewearState['audioPromptCadence']) {
    this.state.audioPromptCadence = cadence;
    this.notify();
  }

  // Temple Touch Gesture Simulator
  public handleTempleGesture(gesture: 'single_tap' | 'double_tap' | 'triple_tap' | 'long_press') {
    switch (gesture) {
      case 'single_tap':
        this.togglePlayMusic();
        break;
      case 'double_tap':
        this.nextTrack();
        break;
      case 'triple_tap':
        this.calloutReps(10);
        break;
      case 'long_press':
        this.toggleAmbientListening();
        break;
    }
  }

  // Voice Prompts inside Eyewear with Coach Simeon's Gemini Male Voice
  public speakInEyewear(phrase: string) {
    if (!this.state.simulatedVoiceCoach) return;
    speakWithNigerianVoice(phrase, {
      volumeMultiplier: Math.min(1.0, this.state.volume / 100),
      addNaijaInflection: false,
      voice: 'Charon'
    });
  }

  public calloutReps(repCount: number) {
    const cues = [
      `Rep ${repCount}! Oya, squeeze that muscle well well!`,
      `${repCount} reps locked in! No dulling, finish strong Simeon Squad!`,
      `Chai! Great depth on rep ${repCount}! Push through, feel the Naija power!`,
      `${repCount} reps completed! Solid form, lock out and breathe!`
    ];
    const pick = cues[repCount % cues.length];
    this.speakInEyewear(pick);
  }
}

export const bluetoothAudio = new BluetoothAudioEngine();
