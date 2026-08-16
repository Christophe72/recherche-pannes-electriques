import type { DiagnosticSession } from "@/types/diagnostic";

const STORAGE_KEY = "diagnostic-elec:session";

export function saveDiagnosticSession(session: DiagnosticSession): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
  } catch {
    // localStorage indisponible (navigation privée, quota dépassé...) : on ignore silencieusement
  }
}

export function loadDiagnosticSession(scenarioId: string): DiagnosticSession | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as DiagnosticSession;
    if (parsed.scenarioId !== scenarioId || !Array.isArray(parsed.steps)) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function clearDiagnosticSession(): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // ignore
  }
}
