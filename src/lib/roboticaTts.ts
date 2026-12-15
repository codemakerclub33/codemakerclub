import { readFileSync, readdirSync, existsSync } from 'fs'
import path from 'path'
import { createHash } from 'crypto'
import { areNaratieRobotica, ROBOTICA_LESSON_COUNT, ROBOTICA_MODUL_IDS } from '@/lib/robotica'
import { speechJsonResponse, type ScratchM1SpeechResult } from '@/lib/scratchM1Tts'
import { getCachedUrl, saveAudio, synthesize } from '@/lib/tinkercadTts'

const PROFILE = 'robotica-naratie-v1'

function naratiePath(modul: number, lesson: number): string | null {
  const dir = path.join(process.cwd(), 'content', 'lectii', 'robotica-lego', `modul${modul}`)
  if (!existsSync(dir)) return null
  const prefix = `L${lesson}-`
  const file = readdirSync(dir).find(f => f.startsWith(prefix) && f.endsWith('.naratie.txt'))
  return file ? path.join(dir, file) : null
}

export type RoboticaSpeechResult = ScratchM1SpeechResult

/** Resolve or generate TTS for Robotică WeDo, doar lecțiile care au narație. */
export async function getRoboticaSpeech(modul: number, lesson: number): Promise<RoboticaSpeechResult> {
  if (!Number.isInteger(modul) || !(modul in ROBOTICA_MODUL_IDS)) {
    return { ok: false, status: 400, error: 'Parametru m invalid. Folosește ?m=1 sau ?m=2.' }
  }
  if (!Number.isInteger(lesson) || lesson < 1 || lesson > ROBOTICA_LESSON_COUNT) {
    return { ok: false, status: 400, error: `Parametru l invalid. Folosește ?l=1 … ?l=${ROBOTICA_LESSON_COUNT}.` }
  }
  if (!areNaratieRobotica(modul, lesson)) {
    return { ok: false, status: 404, error: `Narația M${modul} L${lesson} lipsește.` }
  }
  const file = naratiePath(modul, lesson)
  if (!file) return { ok: false, status: 404, error: `Narația M${modul} L${lesson} lipsește.` }

  const text = readFileSync(file, 'utf8').trim()
  const hash = createHash('sha256').update(`${PROFILE}\nm${modul}\nl${lesson}\n${text}`).digest('hex').slice(0, 16)
  const dir = `tts/robotica/m${modul}/l${lesson}`

  const cached = await getCachedUrl(dir, hash)
  if (cached) return { ok: true, url: cached, cached: true, lesson }
  try {
    const { bytes, mediaType } = await synthesize(text)
    const url = await saveAudio(dir, hash, bytes, mediaType)
    return { ok: true, url, cached: false, lesson }
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err)
    console.error(`[tts robotica M${modul} L${lesson}]`, message, err)
    return { ok: false, status: 502, error: 'Nu am putut genera vocea.', detail: message.slice(0, 300) }
  }
}

export { speechJsonResponse }
