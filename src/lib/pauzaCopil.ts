import {
  copilPoateDeschideLectii,
  scoalaInPauzaCursuri,
  type ScoalaPlanStare,
} from './planScoala'

export function copilEsteInPauza(scoala: ScoalaPlanStare | null | undefined): boolean {
  return !copilPoateDeschideLectii(scoala ?? null)
}

/** Profesorul e oprit doar dacă toți copiii lui sunt în școli în pauză. Copiii de atelier rămân liberi. */
export function profesorBlocatDePauzaCopiilor(opts: {
  scoliCopii: Array<ScoalaPlanStare | null>
  scoalaProfesor: ScoalaPlanStare | null
}): boolean {
  if (opts.scoliCopii.length === 0) return scoalaInPauzaCursuri(opts.scoalaProfesor)
  return opts.scoliCopii.every(s => copilEsteInPauza(s))
}

export function pauzaSeRidicaDupaPlata(luni: Array<{ stare: string }>): boolean {
  return !luni.some(l => l.stare === 'scadenta')
}
