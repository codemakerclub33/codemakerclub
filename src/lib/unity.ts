/** Identificatori pentru cursul Unity (Modulul 1 — Alergătorul; 10 lecții). */
export const UNITY_CURS_ID = 'c11'
export const UNITY_LESSON_COUNT = 10
export const UNITY_MODUL_COUNT = 1

/** Modul Unity (1) → id modul din mockData. */
export const UNITY_MODUL_IDS: Record<number, string> = {
  1: 'm47',
}

export function unityModulNumar(modulId: string): number | null {
  for (const [n, id] of Object.entries(UNITY_MODUL_IDS)) {
    if (id === modulId) return Number(n)
  }
  return null
}

export function isUnityLesson(ordine: number): boolean {
  return Number.isInteger(ordine) && ordine >= 1 && ordine <= UNITY_LESSON_COUNT
}

export function unityTtsApiUrl(modul: number, ordine: number): string {
  return `/api/tts/unity?m=${modul}&l=${ordine}`
}
