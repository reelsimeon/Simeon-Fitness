/**
 * Real-time Speed & Velocity Tracking for Fitness Equipment
 * Analyzes video frames to calculate rep speed, cadence, and movement velocity
 */

export interface SpeedMetrics {
  instantSpeed: number; // reps per minute
  avgSpeed: number; // average rpm
  peakSpeed: number; // highest speed achieved
  minSpeed: number; // slowest speed
  cadence: number; // reps per second
  explosiveness: number; // 0-100 score for power
}

export interface RepData {
  repNumber: number;
  startTime: number;
  endTime: number;
  durationMs: number;
  speed: number; // reps/min
  depth?: number; // 0-100% for range of motion
  form?: 'good' | 'moderate' | 'poor';
}

class SpeedTracker {
  private isTracking = false;
  private reps: RepData[] = [];
  private currentRepStartTime = 0;
  private frameTimestamps: number[] = [];
  private readonly maxFrameHistory = 300; // 10 seconds at 30fps

  /**
   * Start tracking speed for a new set
   */
  startTracking() {
    this.isTracking = true;
    this.reps = [];
    this.currentRepStartTime = Date.now();
    this.frameTimestamps = [];
  }

  /**
   * Stop tracking and return final metrics
   */
  stopTracking(): SpeedMetrics {
    this.isTracking = false;
    return this.getMetrics();
  }

  /**
   * Record a frame (called continuously from video analysis)
   */
  recordFrame(timestamp: number = Date.now()) {
    if (!this.isTracking) return;

    this.frameTimestamps.push(timestamp);
    if (this.frameTimestamps.length > this.maxFrameHistory) {
      this.frameTimestamps.shift();
    }
  }

  /**
   * Detect and log a completed repetition
   */
  logRep() {
    if (!this.isTracking) return;

    const now = Date.now();
    const repDuration = now - this.currentRepStartTime;

    const rep: RepData = {
      repNumber: this.reps.length + 1,
      startTime: this.currentRepStartTime,
      endTime: now,
      durationMs: repDuration,
      speed: this.calculateSpeed(repDuration),
      depth: 85, // Would be detected from video analysis
      form: 'good',
    };

    this.reps.push(rep);
    this.currentRepStartTime = now; // Start timer for next rep
  }

  /**
   * Calculate speed in reps per minute
   */
  private calculateSpeed(repDurationMs: number): number {
    if (repDurationMs === 0) return 0;
    return (60000 / repDurationMs) * 60; // reps per minute
  }

  /**
   * Get current metrics
   */
  getMetrics(): SpeedMetrics {
    const speeds = this.reps.map((r) => r.speed);

    return {
      instantSpeed: speeds.length > 0 ? speeds[speeds.length - 1] : 0,
      avgSpeed: speeds.length > 0 ? speeds.reduce((a, b) => a + b) / speeds.length : 0,
      peakSpeed: speeds.length > 0 ? Math.max(...speeds) : 0,
      minSpeed: speeds.length > 0 ? Math.min(...speeds) : 0,
      cadence: speeds.length > 0 ? (speeds[speeds.length - 1] / 60) : 0,
      explosiveness: this.calculateExplosiveness(speeds),
    };
  }

  /**
   * Calculate explosiveness score (0-100)
   */
  private calculateExplosiveness(speeds: number[]): number {
    if (speeds.length < 2) return 0;

    // Compare fastest to slowest rep
    const max = Math.max(...speeds);
    const min = Math.min(...speeds);
    const range = max - min;

    // Explosive = high peak speed + consistent speed
    const avgSpeed = speeds.reduce((a, b) => a + b) / speeds.length;
    const consistency = 100 - Math.abs((max - avgSpeed) / avgSpeed) * 100;

    return Math.round((max / 30) * consistency); // Normalized score
  }

  /**
   * Get all rep data
   */
  getReps(): RepData[] {
    return [...this.reps];
  }

  /**
   * Get analytics for current set
   */
  getSetAnalytics() {
    const metrics = this.getMetrics();
    return {
      repCount: this.reps.length,
      totalDuration: this.reps.reduce((sum, r) => sum + r.durationMs, 0),
      metrics,
      reps: this.reps,
    };
  }
}

export const speedTracker = new SpeedTracker();

/**
 * Analyze video for movement detection
 * Uses canvas frame analysis to detect rep completion
 */
export function analyzeVideoFrame(
  canvas: HTMLCanvasElement,
  previousFrame?: ImageData
): {
  repDetected: boolean;
  movementIntensity: number; // 0-100
  estimatedSpeed: number; // reps/min
} {
  try {
    const ctx = canvas.getContext('2d');
    if (!ctx) return { repDetected: false, movementIntensity: 0, estimatedSpeed: 0 };

    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const data = imageData.data;

    // Calculate luminance and edge detection
    let edgeSum = 0;
    let pixelCount = 0;

    for (let i = 0; i < data.length; i += 4) {
      const r = data[i];
      const g = data[i + 1];
      const b = data[i + 2];
      const luminance = 0.299 * r + 0.587 * g + 0.114 * b;

      // Simple edge detection
      if (i + 4 < data.length) {
        const nextLuminance = 0.299 * data[i + 4] + 0.587 * data[i + 5] + 0.114 * data[i + 6];
        edgeSum += Math.abs(luminance - nextLuminance);
      }
      pixelCount++;
    }

    const movementIntensity = Math.min(100, (edgeSum / pixelCount) * 10);
    const repDetected = movementIntensity > 40; // Threshold for rep detection

    return {
      repDetected,
      movementIntensity: Math.round(movementIntensity),
      estimatedSpeed: repDetected ? speedTracker.getMetrics().avgSpeed : 0,
    };
  } catch (err) {
    console.error('Video frame analysis error:', err);
    return { repDetected: false, movementIntensity: 0, estimatedSpeed: 0 };
  }
}

/**
 * Smooth speed calculation using rolling average
 */
export function smoothSpeed(speeds: number[], windowSize: number = 5): number[] {
  const smoothed: number[] = [];
  for (let i = 0; i < speeds.length; i++) {
    const start = Math.max(0, i - Math.floor(windowSize / 2));
    const end = Math.min(speeds.length, i + Math.ceil(windowSize / 2));
    const avg = speeds.slice(start, end).reduce((a, b) => a + b) / (end - start);
    smoothed.push(avg);
  }
  return smoothed;
}
