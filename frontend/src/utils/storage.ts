import type { AppPersistedState } from "../types";

export const STORAGE_KEY = "meridian.network.state.v1";
export const STORAGE_VERSION = 1;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isValidState(value: unknown): value is AppPersistedState {
  if (!isRecord(value)) return false;
  if (value.version !== STORAGE_VERSION) return false;
  if (!Array.isArray(value.members) || value.members.length === 0) return false;
  if (!Array.isArray(value.posts)) return false;
  if (!isRecord(value.connections)) return false;
  if (!Array.isArray(value.notifications)) return false;
  if (!Array.isArray(value.savedJobIds)) return false;
  if (!Array.isArray(value.appliedJobIds)) return false;
  return true;
}

export function loadPersistedState(): AppPersistedState | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    if (!isValidState(parsed)) {
      window.localStorage.removeItem(STORAGE_KEY);
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export function savePersistedState(state: AppPersistedState): boolean {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}

export function clearPersistedState(): void {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage errors (e.g. restricted browsing mode)
  }
}
