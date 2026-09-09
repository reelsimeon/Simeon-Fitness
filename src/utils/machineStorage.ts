import { MachineWorkoutSession } from '../types';

const MACHINE_SESSIONS_STORAGE_KEY = 'simeon_machine_workout_sessions';

export function loadMachineWorkoutSessions(): MachineWorkoutSession[] {
  try {
    const raw = localStorage.getItem(MACHINE_SESSIONS_STORAGE_KEY);
    if (!raw) return [];
    return JSON.parse(raw);
  } catch (err) {
    console.error('Error loading machine workout sessions:', err);
    return [];
  }
}

export function saveMachineWorkoutSession(session: MachineWorkoutSession): MachineWorkoutSession[] {
  try {
    const current = loadMachineWorkoutSessions();
    const updated = [session, ...current.filter(s => s.id !== session.id)];
    localStorage.setItem(MACHINE_SESSIONS_STORAGE_KEY, JSON.stringify(updated));
    return updated;
  } catch (err) {
    console.error('Error saving machine workout session:', err);
    return [];
  }
}

export function deleteMachineWorkoutSession(id: string): MachineWorkoutSession[] {
  try {
    const current = loadMachineWorkoutSessions();
    const filtered = current.filter(s => s.id !== id);
    localStorage.setItem(MACHINE_SESSIONS_STORAGE_KEY, JSON.stringify(filtered));
    return filtered;
  } catch (err) {
    console.error('Error deleting machine session:', err);
    return [];
  }
}

export function getMachineStats() {
  const sessions = loadMachineWorkoutSessions();
  const distinctMachineNames = new Set(sessions.map(s => s.machineName));
  const totalVolumeKg = sessions.reduce((sum, s) => sum + (s.totalVolumeKg || 0), 0);
  const totalReps = sessions.reduce((sum, s) => sum + (s.totalReps || 0), 0);
  const totalCalories = sessions.reduce((sum, s) => sum + (s.estimatedCalories || 0), 0);
  const totalSets = sessions.reduce((sum, s) => sum + (s.sets?.length || 0), 0);

  return {
    totalSessions: sessions.length,
    distinctMachinesCount: distinctMachineNames.size,
    totalVolumeKg,
    totalReps,
    totalCalories,
    totalSets,
    machinesList: Array.from(distinctMachineNames)
  };
}
