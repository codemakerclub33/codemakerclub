import { SCRATCH_M1_MODUL_ID } from '@/lib/scratchM1'
import { SCRATCH_M2_MODUL_ID } from '@/lib/scratchM2'
import { SCRATCH_M3_MODUL_ID } from '@/lib/scratchM3'
import { SCRATCH_M4_MODUL_ID } from '@/lib/scratchM4'
import { SCRATCH_M5_MODUL_ID } from '@/lib/scratchM5'
import { SCRATCH_M6_MODUL_ID } from '@/lib/scratchM6'
import { arduinoModulNumar, arduinoTtsApiUrl, isArduinoLesson } from '@/lib/arduino'
import { isPythonLesson, pythonModulNumar, pythonTtsApiUrl } from '@/lib/python'
import { isRobloxLesson, robloxModulNumar, robloxTtsApiUrl } from '@/lib/roblox'
import { areNaratieRobotica, roboticaModulNumar, roboticaTtsApiUrl } from '@/lib/robotica'
import { cppModulNumar, cppTtsApiUrl, isCppLesson } from '@/lib/cpp'
import { aiModulNumar, aiTtsApiUrl, isAiLesson } from '@/lib/ai'
import { webModulNumar, webTtsApiUrl, isWebLesson } from '@/lib/web'
import { isBlenderLesson, blenderModulNumar, blenderTtsApiUrl } from '@/lib/blender'
import { isMicrobitLesson, microbitModulNumar, microbitTtsApiUrl } from '@/lib/microbit'
import { isTinkercadLesson, tinkercadModulNumar, tinkercadTtsApiUrl } from '@/lib/tinkercad'
import { unityModulNumar, unityTtsApiUrl, isUnityLesson } from '@/lib/unity'
import { module as moduleCurriculum } from '@/lib/mockData'

/**
 * Registru unic pentru butonul „Ascultă”.
 * Un curs nou cu narație se adaugă AICI (și în ruta /api/tts/...), fără a atinge paginile de lecție.
 */
export type AscultaConfig = {
  /** URL-ul JSON care întoarce audio pentru o lecție. */
  apiUrl: (ordine: number) => string
  /** Etichetă pentru loguri. */
  logLabel: string
}

const SCRATCH_MODULE_IDS: Record<string, number> = {
  [SCRATCH_M1_MODUL_ID]: 1,
  [SCRATCH_M2_MODUL_ID]: 2,
  [SCRATCH_M3_MODUL_ID]: 3,
  [SCRATCH_M4_MODUL_ID]: 4,
  [SCRATCH_M5_MODUL_ID]: 5,
  [SCRATCH_M6_MODUL_ID]: 6,
}

function isLessonInRange(ordine: number): boolean {
  return Number.isInteger(ordine) && ordine >= 1 && ordine <= 10
}

/** Returnează configurația audio pentru (modul, lecție) sau null dacă nu există narație. */
export function getAscultaConfig(modulId: string, ordine: number): AscultaConfig | null {
  const scratch = SCRATCH_MODULE_IDS[modulId]
  if (scratch !== undefined && isLessonInRange(ordine)) {
    return {
      apiUrl: o => `/api/tts/scratch-m${scratch}?l=${o}`,
      logLabel: `AscultaScratchM${scratch}`,
    }
  }

  const tk = tinkercadModulNumar(modulId)
  if (tk !== null && isTinkercadLesson(ordine)) {
    return { apiUrl: o => tinkercadTtsApiUrl(tk, o), logLabel: `AscultaTinkercadM${tk}` }
  }

  const mb = microbitModulNumar(modulId)
  if (mb !== null && isMicrobitLesson(ordine)) {
    return { apiUrl: o => microbitTtsApiUrl(mb, o), logLabel: `AscultaMicrobitM${mb}` }
  }

  const ar = arduinoModulNumar(modulId)
  if (ar !== null && isArduinoLesson(ordine)) {
    return { apiUrl: o => arduinoTtsApiUrl(ar, o), logLabel: `AscultaArduinoM${ar}` }
  }

  const py = pythonModulNumar(modulId)
  if (py !== null && isPythonLesson(ordine)) {
    return { apiUrl: o => pythonTtsApiUrl(py, o), logLabel: `AscultaPythonM${py}` }
  }

  const bl = blenderModulNumar(modulId)
  if (bl !== null && isBlenderLesson(ordine)) {
    return { apiUrl: o => blenderTtsApiUrl(bl, o), logLabel: `AscultaBlenderM${bl}` }
  }

  const rb = robloxModulNumar(modulId)
  if (rb !== null && isRobloxLesson(ordine)) {
    return { apiUrl: o => robloxTtsApiUrl(rb, o), logLabel: `AscultaRobloxM${rb}` }
  }

  const rob = roboticaModulNumar(modulId)
  if (rob !== null && areNaratieRobotica(rob, ordine)) {
    return { apiUrl: o => roboticaTtsApiUrl(rob, o), logLabel: `AscultaRoboticaM${rob}` }
  }

  const cp = cppModulNumar(modulId)
  if (cp !== null && isCppLesson(ordine)) {
    return { apiUrl: o => cppTtsApiUrl(cp, o), logLabel: `AscultaCppM${cp}` }
  }

  const wb = webModulNumar(modulId)
  if (wb !== null && isWebLesson(ordine)) {
    return { apiUrl: o => webTtsApiUrl(wb, o), logLabel: `AscultaWebM${wb}` }
  }
  const ai = aiModulNumar(modulId)
  if (ai !== null && isAiLesson(ordine)) {
    return { apiUrl: o => aiTtsApiUrl(ai, o), logLabel: `AscultaAiM${ai}` }
  }
  const un = unityModulNumar(modulId)
  if (un !== null && isUnityLesson(ordine)) {
    return { apiUrl: o => unityTtsApiUrl(un, o), logLabel: `AscultaUnityM${un}` }
  }
  return null
}

/** Inversul lui `getAscultaConfig`: lecția căreia îi aparține o cerere către /api/tts/... */
export function lectiePentruTts(url: URL): { modulId: string; ordine: number } | null {
  if (url.pathname === '/api/tts/scratch-l1') return { modulId: SCRATCH_M1_MODUL_ID, ordine: 1 }

  const ordine = Number.parseInt(url.searchParams.get('l') ?? url.searchParams.get('ordine') ?? '', 10)
  if (!Number.isInteger(ordine)) return null
  const modulCerut = url.searchParams.get('m') ?? url.searchParams.get('modul')

  for (const m of moduleCurriculum) {
    const cfg = getAscultaConfig(m.id, ordine)
    if (!cfg) continue
    const asteptat = new URL(cfg.apiUrl(ordine), url.origin)
    if (asteptat.pathname === url.pathname && asteptat.searchParams.get('m') === modulCerut) {
      return { modulId: m.id, ordine }
    }
  }
  return null
}
