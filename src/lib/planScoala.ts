/** Planul de școală: tarif, îngheț lunar, plată unică și pauză manuală. */

export const MOD_ATELIER = 'atelier' as const
export const MOD_PLAN = 'plan' as const
export type ModFacturare = typeof MOD_ATELIER | typeof MOD_PLAN

export const TARIF_COPIL_LEI = 10
export const MINIM_NET_LEI = 300
export const TVA_PROCENT = 21

export type SumaPlan = {
  copii: number
  net: number
  tva: number
  total: number
}

export type LunaPlan = {
  an: number
  luna: number
  data_inghet: string
  copii: number
  net: number
  tva: number
  total: number
  stare: 'scadenta' | 'platita'
  plata_data: string | null
  plata_suma: number | null
  plata_metoda: 'cash' | 'transfer' | 'card' | null
}

export type ScoalaPlanStare = {
  id: string
  nume?: string
  mod_facturare: ModFacturare
  plan_din: string | null
  inghet_manual_luna: string | null
  pauza_cursuri: boolean
}

function bani(lei: number): number {
  return Math.round(lei * 100)
}

function leiDinBani(valoare: number): number {
  return valoare / 100
}

/** Net, TVA 21% și total, cu minim 300 lei + TVA. 0 copii tot plătesc minimul. */
export function calculeazaPlanScoala(copii: number): SumaPlan {
  const n = Number.isFinite(copii) ? Math.max(0, Math.floor(copii)) : 0
  const netDinCopii = n * TARIF_COPIL_LEI
  const net = Math.max(netDinCopii, MINIM_NET_LEI)
  const tva = leiDinBani(Math.round((bani(net) * TVA_PROCENT) / 100))
  const total = leiDinBani(bani(net) + bani(tva))
  return { copii: n, net, tva, total }
}

export function lunaDinZi(ziISO: string): { an: number; luna: number; zi: number } {
  const [an, luna, zi] = ziISO.split('-').map(Number)
  return { an, luna, zi }
}

export function primaZiLuna(an: number, luna: number): string {
  return `${an}-${String(luna).padStart(2, '0')}-01`
}

export function estePrimaZiLuna(ziISO: string): boolean {
  return lunaDinZi(ziISO).zi === 1
}

/** Copiii școlii: toți cei cu școala setată, activi și inactivi. */
export function numaraCopiiScolii(
  copii: Array<{ scoala_id?: string | null; activ?: boolean }>,
  scoalaId: string,
): number {
  return copii.filter(c => c.scoala_id === scoalaId).length
}

export function scoalaEstePePlan(scoala: { mod_facturare?: string | null }): boolean {
  return scoala.mod_facturare === MOD_PLAN
}

/**
 * Îngheț automat: școala e pe plan, luna curentă nu e înghețată,
 * și școala era deja pe plan pe 1 ale lunii (ora României).
 * Dacă înghețul de pe 1 a fost ratat, se face o singură dată mai târziu în lună.
 */
export function trebuieInghetAutomat(opts: {
  scoala: ScoalaPlanStare
  azi: string
  lunaDejaInghetata: boolean
}): boolean {
  if (!scoalaEstePePlan(opts.scoala)) return false
  if (opts.lunaDejaInghetata) return false
  const { an, luna } = lunaDinZi(opts.azi)
  const prima = primaZiLuna(an, luna)
  if (!opts.scoala.plan_din || opts.scoala.plan_din > prima) return false
  return opts.azi >= prima
}

export function sumaPlataValida(suma: number, totalInghetat: number): boolean {
  return bani(suma) === bani(totalInghetat)
}

export function lunaArePlataRestanta(luni: Array<{ stare: string }>): boolean {
  return luni.some(l => l.stare === 'scadenta')
}

/** Pauza nu pornește singură la scadență. */
export function pauzaPornesteLaScadenta(): boolean {
  return false
}

export function poatePunePauzaCursuri(opts: {
  scoala: ScoalaPlanStare
  luni: Array<{ stare: string }>
}): { ok: true } | { ok: false; error: string } {
  if (!scoalaEstePePlan(opts.scoala)) {
    return { ok: false, error: 'Pauza de plan se aplică doar școlilor pe planul de școală.' }
  }
  if (!lunaArePlataRestanta(opts.luni)) {
    return { ok: false, error: 'Școala nu are o lună neplătită.' }
  }
  return { ok: true }
}

export function scoalaInPauzaCursuri(scoala: ScoalaPlanStare | null | undefined): boolean {
  if (!scoala) return false
  return scoalaEstePePlan(scoala) && scoala.pauza_cursuri === true
}

export function profesorPoateDeschideLectii(opts: {
  rol: string
  scoala: ScoalaPlanStare | null
}): boolean {
  if (opts.rol === 'admin') return true
  if (opts.rol !== 'profesor') return false
  return !scoalaInPauzaCursuri(opts.scoala)
}

export function profesorPoateBifaProgres(opts: {
  rol: string
  scoala: ScoalaPlanStare | null
}): boolean {
  if (opts.rol === 'admin') return true
  if (opts.rol !== 'profesor') return false
  return !scoalaInPauzaCursuri(opts.scoala)
}

export function copilPoateDeschideLectii(scoala: ScoalaPlanStare | null): boolean {
  return !scoalaInPauzaCursuri(scoala)
}

/** Părintele vede progresul deja făcut și în pauză. */
export function parintePoateVedeaProgres(): boolean {
  return true
}

export function scoalaPoateInregistraPlataPlan(): boolean {
  return false
}

export function aziRomania(moment: Date = new Date()): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Europe/Bucharest',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(moment)
}

export function etichetaMod(mod: ModFacturare): string {
  return mod === MOD_PLAN ? 'Plan de școală' : 'Atelier'
}

export function leiPlan(suma: number): string {
  const rotunjit = Math.round(suma * 100) / 100
  const text = Number.isInteger(rotunjit)
    ? String(rotunjit)
    : rotunjit.toLocaleString('ro-RO', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
  return `${text} lei`
}

export type CardDatoriePlanDashboard =
  | { fel: 'ascuns' }
  | { fel: 'asteapta' }
  | { fel: 'scadenta'; total: number }
  | { fel: 'platita'; total: number }

/** Cardul de pe Dashboard-ul școlii: cât datorează către Code Maker Club. */
export function cardDatoriePlanDashboard(
  plan: {
    mod_facturare?: string | null
    prima_luna_asteapta_inghet?: boolean
    luna_curenta?: { stare: string; total: number } | null
    luni: Array<{ stare: string; total: number }>
  } | null,
): CardDatoriePlanDashboard {
  if (!plan || plan.mod_facturare !== MOD_PLAN) return { fel: 'ascuns' }
  if (plan.prima_luna_asteapta_inghet || plan.luni.length === 0) return { fel: 'asteapta' }
  const restante = plan.luni.filter(l => l.stare === 'scadenta')
  if (restante.length > 0) {
    return { fel: 'scadenta', total: restante.reduce((s, l) => s + l.total, 0) }
  }
  const totalPlatit = plan.luna_curenta?.total ?? plan.luni[0]?.total ?? 0
  return { fel: 'platita', total: totalPlatit }
}
