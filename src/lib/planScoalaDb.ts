import { createAdminClient } from '@/lib/supabase/admin'
import {
  aziRomania,
  calculeazaPlanScoala,
  lunaDinZi,
  MOD_ATELIER,
  MOD_PLAN,
  scoalaEstePePlan,
  trebuieInghetAutomat,
  type LunaPlan,
  type ModFacturare,
  type ScoalaPlanStare,
} from '@/lib/planScoala'
import { profesorBlocatDePauzaCopiilor } from '@/lib/pauzaCopil'

type Admin = ReturnType<typeof createAdminClient>

const SCOALA_PLAN_COLS =
  'id, nume, mod_facturare, plan_din, inghet_manual_luna, pauza_cursuri, pauza_cursuri_la'

export function mesajPlanLipsa(message: string): string | null {
  if (/mod_facturare|scoli_luni_plan|pauza_cursuri|plan_din|inghet_manual_luna/i.test(message)) {
    return 'Planul de școală nu e încă în baza de date. Rulează migrarea SQL.'
  }
  return null
}

function caMod(valoare: unknown): ModFacturare {
  return valoare === MOD_PLAN ? MOD_PLAN : MOD_ATELIER
}

function caLuna(rand: Record<string, unknown>): LunaPlan {
  return {
    an: Number(rand.an),
    luna: Number(rand.luna),
    data_inghet: String(rand.data_inghet),
    copii: Number(rand.copii),
    net: Number(rand.net),
    tva: Number(rand.tva),
    total: Number(rand.total),
    stare: rand.stare === 'platita' ? 'platita' : 'scadenta',
    plata_data: (rand.plata_data as string | null) ?? null,
    plata_suma: rand.plata_suma == null ? null : Number(rand.plata_suma),
    plata_metoda:
      rand.plata_metoda === 'cash' || rand.plata_metoda === 'transfer' || rand.plata_metoda === 'card'
        ? rand.plata_metoda
        : null,
  }
}

export async function citesteScoalaPlan(
  admin: Admin,
  scoalaId: string,
): Promise<{ ok: true; scoala: ScoalaPlanStare & { pauza_cursuri_la: string | null } } | { ok: false; error: string }> {
  const { data, error } = await admin.from('scoli').select(SCOALA_PLAN_COLS).eq('id', scoalaId).maybeSingle()
  if (error) return { ok: false, error: mesajPlanLipsa(error.message) ?? error.message }
  if (!data) return { ok: false, error: 'Școala nu a fost găsită.' }
  return {
    ok: true,
    scoala: {
      id: data.id,
      nume: data.nume,
      mod_facturare: caMod(data.mod_facturare),
      plan_din: data.plan_din ?? null,
      inghet_manual_luna: data.inghet_manual_luna ?? null,
      pauza_cursuri: Boolean(data.pauza_cursuri),
      pauza_cursuri_la: data.pauza_cursuri_la ?? null,
    },
  }
}

export async function citesteLuniPlan(
  admin: Admin,
  scoalaId: string,
): Promise<{ ok: true; luni: LunaPlan[] } | { ok: false; error: string }> {
  const { data, error } = await admin
    .from('scoli_luni_plan')
    .select(
      'an, luna, data_inghet, copii, net, tva, total, stare, plata_data, plata_suma, plata_metoda',
    )
    .eq('scoala_id', scoalaId)
    .order('an', { ascending: false })
    .order('luna', { ascending: false })
  if (error) return { ok: false, error: mesajPlanLipsa(error.message) ?? error.message }
  return { ok: true, luni: (data ?? []).map(r => caLuna(r as Record<string, unknown>)) }
}

async function numaraCopii(admin: Admin, scoalaId: string): Promise<number> {
  const { count, error } = await admin
    .from('cursanti')
    .select('id', { count: 'exact', head: true })
    .eq('scoala_id', scoalaId)
  if (error) throw new Error(error.message)
  return count ?? 0
}

async function lunaInghetata(admin: Admin, scoalaId: string, an: number, luna: number): Promise<boolean> {
  const { data, error } = await admin
    .from('scoli_luni_plan')
    .select('id')
    .eq('scoala_id', scoalaId)
    .eq('an', an)
    .eq('luna', luna)
    .maybeSingle()
  if (error) throw new Error(mesajPlanLipsa(error.message) ?? error.message)
  return Boolean(data)
}

async function scrieInghet(
  admin: Admin,
  scoalaId: string,
  azi: string,
): Promise<{ ok: true } | { ok: false; error: string }> {
  const { an, luna } = lunaDinZi(azi)
  const copii = await numaraCopii(admin, scoalaId)
  const suma = calculeazaPlanScoala(copii)
  const { error } = await admin.from('scoli_luni_plan').insert({
    scoala_id: scoalaId,
    an,
    luna,
    data_inghet: azi,
    copii: suma.copii,
    net: suma.net,
    tva: suma.tva,
    total: suma.total,
    stare: 'scadenta',
  })
  if (error) {
    if (error.code === '23505') return { ok: true }
    return { ok: false, error: mesajPlanLipsa(error.message) ?? error.message }
  }
  return { ok: true }
}

/** Îngheață luna curentă dacă regulile o cer. O singură dată pe școală și lună. */
export async function asiguraInghetScoala(
  admin: Admin,
  scoalaId: string,
  azi: string = aziRomania(),
): Promise<{ ok: true } | { ok: false; error: string }> {
  const citita = await citesteScoalaPlan(admin, scoalaId)
  if (!citita.ok) return citita
  const { an, luna } = lunaDinZi(azi)
  let deja = false
  try {
    deja = await lunaInghetata(admin, scoalaId, an, luna)
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : 'Nu am putut citi luna.' }
  }
  if (!trebuieInghetAutomat({ scoala: citita.scoala, azi, lunaDejaInghetata: deja })) {
    return { ok: true }
  }
  return scrieInghet(admin, scoalaId, azi)
}

export async function asiguraInghetToateScolile(
  admin: Admin,
  azi: string = aziRomania(),
): Promise<{ ok: true; inghetate: number } | { ok: false; error: string }> {
  const { data, error } = await admin.from('scoli').select('id').eq('mod_facturare', MOD_PLAN)
  if (error) return { ok: false, error: mesajPlanLipsa(error.message) ?? error.message }
  let inghetate = 0
  for (const s of data ?? []) {
    const inainte = await citesteLuniPlan(admin, s.id)
    if (!inainte.ok) return inainte
    const rez = await asiguraInghetScoala(admin, s.id, azi)
    if (!rez.ok) return rez
    const dupa = await citesteLuniPlan(admin, s.id)
    if (!dupa.ok) return dupa
    if (dupa.luni.length > inainte.luni.length) inghetate++
  }
  return { ok: true, inghetate }
}

export async function scoalaPlanPentruProfesor(
  admin: Admin,
  profesorId: string,
): Promise<ScoalaPlanStare | null> {
  const citita = await citesteScoalaPlanPentruProfesor(admin, profesorId)
  return citita.ok ? citita.scoala : null
}

export async function scoalaPlanPentruCopil(
  admin: Admin,
  cursantId: string,
): Promise<ScoalaPlanStare | null> {
  const citita = await citesteScoalaPlanPentruCopil(admin, cursantId)
  return citita.ok ? citita.scoala : null
}

export async function citesteScoalaPlanPentruProfesor(
  admin: Admin,
  profesorId: string,
): Promise<{ ok: true; scoala: ScoalaPlanStare | null } | { ok: false; error: string }> {
  const { data: profil, error } = await admin.from('profile').select('scoala_id').eq('id', profesorId).maybeSingle()
  if (error) return { ok: false, error: error.message }
  if (!profil?.scoala_id) return { ok: true, scoala: null }
  const citita = await citesteScoalaPlan(admin, profil.scoala_id)
  if (!citita.ok) return citita
  return { ok: true, scoala: citita.scoala }
}

export async function citesteScoalaPlanPentruCopil(
  admin: Admin,
  cursantId: string,
): Promise<{ ok: true; scoala: ScoalaPlanStare | null } | { ok: false; error: string }> {
  const { data: copil, error } = await admin.from('cursanti').select('scoala_id').eq('id', cursantId).maybeSingle()
  if (error) return { ok: false, error: error.message }
  if (!copil) return { ok: false, error: 'Copilul nu a fost găsit.' }
  if (!copil.scoala_id) return { ok: true, scoala: null }
  const citita = await citesteScoalaPlan(admin, copil.scoala_id)
  if (!citita.ok) return citita
  return { ok: true, scoala: citita.scoala }
}

export async function profesorBlocatDePauza(
  admin: Admin,
  profesorId: string,
): Promise<{ ok: true; blocat: boolean } | { ok: false; error: string }> {
  const { data: links, error } = await admin
    .from('profesor_cursanti')
    .select('cursant_id')
    .eq('profesor_id', profesorId)
  if (error) return { ok: false, error: error.message }
  const ids = (links ?? []).map(l => l.cursant_id)
  const scoalaProfesor = await citesteScoalaPlanPentruProfesor(admin, profesorId)
  if (!scoalaProfesor.ok) return scoalaProfesor
  if (ids.length === 0) {
    return { ok: true, blocat: profesorBlocatDePauzaCopiilor({ scoliCopii: [], scoalaProfesor: scoalaProfesor.scoala }) }
  }
  const scoliCopii: Array<ScoalaPlanStare | null> = []
  for (const id of ids) {
    const citita = await citesteScoalaPlanPentruCopil(admin, id)
    if (!citita.ok) return citita
    scoliCopii.push(citita.scoala)
  }
  return {
    ok: true,
    blocat: profesorBlocatDePauzaCopiilor({ scoliCopii, scoalaProfesor: scoalaProfesor.scoala }),
  }
}

export function planDinAzi(mod: ModFacturare, azi: string = aziRomania()): {
  plan_din: string | null
  inghet_manual_luna: string | null
} {
  if (!scoalaEstePePlan({ mod_facturare: mod })) {
    return { plan_din: null, inghet_manual_luna: null }
  }
  return { plan_din: azi, inghet_manual_luna: null }
}
