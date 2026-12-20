import { scoalaEstePePlan, type ScoalaPlanStare } from './planScoala'

/** Planul de școală: pachetul părintelui e opțional și nu blochează lecțiile. */
export function copilPePlanScoala(scoala: ScoalaPlanStare | null | undefined): boolean {
  return Boolean(scoala && scoalaEstePePlan(scoala))
}

export function soldBlocheazaLectiiCopil(opts: {
  sold: number | null | undefined
  scoala: ScoalaPlanStare | null | undefined
}): boolean {
  if (copilPePlanScoala(opts.scoala)) return false
  return typeof opts.sold === 'number' && opts.sold <= -1
}

export function trebuieConsumSedintaPlan(opts: {
  scoala: ScoalaPlanStare | null | undefined
  soldInainte: number | null
}): boolean {
  if (!copilPePlanScoala(opts.scoala)) return true
  return typeof opts.soldInainte === 'number' && opts.soldInainte > 0
}

export function alertaSedinteEpuizatePlan(opts: {
  scoala: ScoalaPlanStare | null | undefined
  sold: number | null
}): boolean {
  if (copilPePlanScoala(opts.scoala)) return false
  return opts.sold !== null && opts.sold <= 0
}

export function soldAfisatPlan(opts: {
  scoala: ScoalaPlanStare | null | undefined
  sold: number | null
}): number | null {
  if (opts.sold === null) return null
  if (copilPePlanScoala(opts.scoala) && opts.sold < 0) return 0
  return opts.sold
}
