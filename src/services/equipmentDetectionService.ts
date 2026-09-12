/**
 * Advanced Fitness Equipment Detection Service
 * Uses Gemini AI with multi-pass detection, fallback recognition, and equipment database
 */

import { FitnessMachine } from '../types';
import { GYM_MACHINES } from '../data/gymMachinesData';

export interface DetectionResult {
  success: boolean;
  machine?: FitnessMachine;
  confidence?: number;
  alternatives?: FitnessMachine[];
  rawDetection?: any;
  error?: string;
}

export interface EquipmentSession {
  id: string;
  machineId: string;
  machineName: string;
  startTime: number;
  lastDetectedTime: number;
  frameCount: number;
  avgConfidence: number;
  detectionHistory: DetectionFrame[];
}

export interface DetectionFrame {
  timestamp: number;
  machineId: string;
  machineName: string;
  confidence: number;
  speed?: number;
}

const detectionSessions = new Map<string, EquipmentSession>();

/**
 * Enhanced machine detection with AI + database matching + confidence scoring
 */
export async function detectEquipmentFromImage(
  base64Image: string,
  hint?: string
): Promise<DetectionResult> {
  try {
    // First attempt: Send to Gemini Vision
    const aiResult = await queryGeminiVision(base64Image, hint);

    if (!aiResult.success || !aiResult.machine) {
      // Fallback: Try pattern matching from hint
      if (hint) {
        const fallbackResult = matchEquipmentFromHint(hint);
        if (fallbackResult) {
          return {
            success: true,
            machine: fallbackResult,
            confidence: 0.6,
            error: 'Used fallback pattern matching (lower confidence)',
          };
        }
      }
      return { success: false, error: aiResult.error || 'Detection failed' };
    }

    // Find best match in our database
    const dbMatch = findBestDatabaseMatch(aiResult.machine);

    return {
      success: true,
      machine: dbMatch,
      confidence: aiResult.confidence || 0.85,
      alternatives: getAlternativeMachines(aiResult.machine.primaryMuscle, dbMatch.id),
      rawDetection: aiResult.machine,
    };
  } catch (err: any) {
    console.error('Equipment detection error:', err);
    return { success: false, error: err.message };
  }
}

/**
 * Query Gemini Vision API for equipment detection
 */
async function queryGeminiVision(
  base64Image: string,
  hint?: string
): Promise<{
  success: boolean;
  machine?: {
    name: string;
    primaryMuscle: string;
    category: string;
    confidence: number;
  };
  confidence?: number;
  error?: string;
}> {
  try {
    const response = await fetch('/api/ai/detect-machine', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        imageBase64: base64Image,
        machineHint: hint,
      }),
    });

    if (!response.ok) {
      return { success: false, error: `AI API returned ${response.status}` };
    }

    const data = await response.json();
    if (data.success && data.machine) {
      return {
        success: true,
        machine: {
          name: data.machine.name,
          primaryMuscle: data.machine.targetMuscles?.[0] || 'Multiple',
          category: data.machine.category,
          confidence: data.machine.confidence || 0.85,
        },
        confidence: data.machine.confidence || 0.85,
      };
    }

    return { success: false, error: 'Invalid AI response' };
  } catch (err: any) {
    return { success: false, error: err.message };
  }
}

/**
 * Find best match in equipment database
 */
function findBestDatabaseMatch(detectedMachine: any): FitnessMachine {
  const detectedName = detectedMachine.name.toLowerCase();
  const targetMuscle = detectedMachine.primaryMuscle?.toLowerCase() || '';

  // First pass: Exact name match
  let bestMatch = GYM_MACHINES.find((m) => m.name.toLowerCase() === detectedName);
  if (bestMatch) return bestMatch;

  // Second pass: Partial name match
  bestMatch = GYM_MACHINES.find((m) =>
    m.name.toLowerCase().includes(detectedName) || detectedName.includes(m.name.toLowerCase())
  );
  if (bestMatch) return bestMatch;

  // Third pass: Category + Muscle match
  bestMatch = GYM_MACHINES.find(
    (m) =>
      m.category.toLowerCase() === detectedMachine.category?.toLowerCase() &&
      m.primaryMuscle.toLowerCase() === targetMuscle
  );
  if (bestMatch) return bestMatch;

  // Fourth pass: Just muscle group match
  bestMatch = GYM_MACHINES.find((m) => m.primaryMuscle.toLowerCase() === targetMuscle);
  if (bestMatch) return bestMatch;

  // Fallback: Return first machine
  return GYM_MACHINES[0];
}

/**
 * Pattern matching fallback
 */
function matchEquipmentFromHint(hint: string): FitnessMachine | null {
  const hintLower = hint.toLowerCase();
  return GYM_MACHINES.find(
    (m) =>
      m.name.toLowerCase().includes(hintLower) ||
      m.primaryMuscle.toLowerCase().includes(hintLower) ||
      m.category.toLowerCase().includes(hintLower)
  ) || null;
}

/**
 * Get alternative machines for same muscle group
 */
function getAlternativeMachines(primaryMuscle: string, excludeId: string, limit: number = 3): FitnessMachine[] {
  return GYM_MACHINES.filter(
    (m) => m.primaryMuscle === primaryMuscle && m.id !== excludeId
  ).slice(0, limit);
}

/**
 * Start tracking equipment in a session
 */
export function startEquipmentSession(machineId: string, machineName: string): string {
  const sessionId = `sess_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
  detectionSessions.set(sessionId, {
    id: sessionId,
    machineId,
    machineName,
    startTime: Date.now(),
    lastDetectedTime: Date.now(),
    frameCount: 0,
    avgConfidence: 1,
    detectionHistory: [],
  });
  return sessionId;
}

/**
 * Update equipment session with detection frame
 */
export function updateEquipmentSession(
  sessionId: string,
  machineId: string,
  machineName: string,
  confidence: number,
  speed?: number
): boolean {
  const session = detectionSessions.get(sessionId);
  if (!session) return false;

  session.frameCount++;
  session.lastDetectedTime = Date.now();
  session.avgConfidence = (session.avgConfidence * (session.frameCount - 1) + confidence) / session.frameCount;

  session.detectionHistory.push({
    timestamp: Date.now(),
    machineId,
    machineName,
    confidence,
    speed,
  });

  // Keep only last 100 frames in memory
  if (session.detectionHistory.length > 100) {
    session.detectionHistory.shift();
  }

  return true;
}

/**
 * Get session summary
 */
export function getEquipmentSessionSummary(sessionId: string) {
  const session = detectionSessions.get(sessionId);
  if (!session) return null;

  const duration = Date.now() - session.startTime;
  const lastConfident = session.detectionHistory.filter((f) => f.confidence > 0.75).slice(-1)[0];
  const avgSpeed = session.detectionHistory.filter((f) => f.speed).reduce((sum, f) => sum + (f.speed || 0), 0) / (session.detectionHistory.filter((f) => f.speed).length || 1);

  return {
    sessionId,
    machineId: session.machineId,
    machineName: session.machineName,
    durationMs: duration,
    frameCount: session.frameCount,
    avgConfidence: Math.round(session.avgConfidence * 100),
    lastConfidentFrame: lastConfident,
    avgSpeed: avgSpeed || 0,
    history: session.detectionHistory,
  };
}

/**
 * End tracking session
 */
export function endEquipmentSession(sessionId: string) {
  const summary = getEquipmentSessionSummary(sessionId);
  detectionSessions.delete(sessionId);
  return summary;
}

/**
 * Get all active sessions
 */
export function getActiveSessions() {
  return Array.from(detectionSessions.values()).map((s) => ({
    id: s.id,
    machineName: s.machineName,
    durationMs: Date.now() - s.startTime,
    frameCount: s.frameCount,
    confidence: Math.round(s.avgConfidence * 100),
  }));
}
