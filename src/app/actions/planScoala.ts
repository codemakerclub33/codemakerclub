'use server'

import { createAdminClient } from '@/lib/supabase/admin'
import { createClient } from '@/lib/supabase/server'
import { isSupabaseAdminConfigured, isSupabaseConfigured } from '@/lib/supabase/env'
import {
  aziRomania,
  MOD_ATELIER,
  MOD_PLAN,
  poateInghetaLunaCurenta,
  poatePunePauzaCursuri,
  scoalaPoateInregistraPlataPlan,
  sumaPlataValida,
  type LunaPlan,
  type ModFacturare,
} from '@/lib/planScoala'
import {
  asiguraInghetScoala,
  asiguraInghetToateScolile,
  citesteLuniPlan,
  citesteScoalaPlan,
  ingheataLunaCurentaManual,
  mesajPlanLipsa,
  planDinAzi,
  scoalaPlanPentruCopil,
  scoalaPlanPentruProfesor,
} from '@/lib/planScoalaDb'
import { lunaDinZi } from '@/lib/planScoala'

const UUID = /^[0-9a-f-]{36}$/i
const DATA_ISO = /^\d{4}-\d{2}-\d{2}$/

export type PlanScoalaEcran = {
  scoalaId: string
  nume: string
  mod_facturare: ModFacturare
  pauza_cursuri: boolean
  poate_ingheta_luna_curenta: boolean
  luna_curenta: LunaPlan | null
  luni: LunaPlan[]
  prima_luna_asteapta_inghet: boolean
}

async function requireAdmin(): Promise<{ ok: true } | { ok: false; error: string }> {
  if (!isSupabaseConfigured() || !isSupabaseAdminConfigured()) {
    return { ok: false, error: 'Supabase nu e configurat complet.' }
  }
  const supabase = await createClient()
  const { data: auth } = await supabase.auth.getUser()
  if (!auth.user) return { ok: false, error: 'Trebuie să fii autentificat.' }
  const admin = createAdminClient()
  const { data: profile } = await admin.from('profile').select('rol').eq('id', auth.user.id).maybeSingle()
  if (profile?.rol !== 'admin') return { ok: false, error: 'Doar adminul poate face asta.' }
  return { ok: true }
}

async function actorPlan(): Promise<
  | { ok: true; rol: 'admin' | 'scoala' | 'profesor' | 'elev' | 'parinte'; userId: string; scoalaId: string | null; cursantId: string | null }
  | { ok: false; error: string }
> {
  if (!isSupabaseConfigured() || !isSupabaseAdminConfigured()) {
    return { ok: false, error: 'Supabase nu e configurat complet.' }
  }
  const supabase = await createClient()
  const { data: auth } = await supabase.auth.getUser()
  if (!auth.user) return { ok: false, error: 'Trebuie să fii autentificat.' }
  const admin = createAdminClient()
  const { data: profile } = await admin
    .from('profile')
    .select('rol, scoala_id, cursant_id')
    .eq('id', auth.user.id)
    .maybeSingle()
  if (!profile) return { ok: false, error: 'Acces interzis.' }
  if (
    profile.rol !== 'admin' &&
    profile.rol !== 'scoala' &&
    profile.rol !== 'profesor' &&
    profile.rol !== 'elev' &&
    profile.rol !== 'parinte'
  ) {
    return { ok: false, error: 'Acces interzis.' }
  }
  return {
    ok: true,
    rol: profile.rol,
    userId: auth.user.id,
    scoalaId: profile.scoala_id ?? null,
    cursantId: profile.cursant_id ?? null,
  }
}

function caMod(valoare: string): ModFacturare | null {
  if (valoare === MOD_ATELIER || valoare === MOD_PLAN) return valoare
  return null
}

async function ecranPlan(
  scoalaId: string,
  opts: { ingheata: boolean },
): Promise<{ ok: true; data: PlanScoalaEcran } | { ok: false; error: string }> {
  const admin = createAdminClient()
  if (opts.ingheata) {
    await asiguraInghetToateScolile(admin)
    const freeze = await asiguraInghetScoala(admin, scoalaId)
    if (!freeze.ok) return freeze
  }
  const citita = await citesteScoalaPlan(admin, scoalaId)
  if (!citita.ok) return citita
  const luni = await citesteLuniPlan(admin, scoalaId)
  if (!luni.ok) return luni
  const azi = aziRomania()
  const { an, luna } = lunaDinZi(azi)
  const lunaCurenta = luni.luni.find(l => l.an === an && l.luna === luna) ?? null
  return {
    ok: true,
    data: {
      scoalaId: citita.scoala.id,
      nume: citita.scoala.nume || '',
      mod_facturare: citita.scoala.mod_facturare,
      pauza_cursuri: citita.scoala.mod_facturare === MOD_PLAN && citita.scoala.pauza_cursuri,
      poate_ingheta_luna_curenta: poateInghetaLunaCurenta({
        scoala: citita.scoala,
        azi,
        lunaDejaInghetata: Boolean(lunaCurenta),
      }),
      luna_curenta: lunaCurenta,
      luni: luni.luni,
      prima_luna_asteapta_inghet:
        citita.scoala.mod_facturare === MOD_PLAN && luni.luni.length === 0,
    },
  }
}

export async function planScoalaAction(
  scoalaId: string,
): Promise<{ ok: true; data: PlanScoalaEcran } | { ok: false; error: string }> {
  const cine = await actorPlan()
  if (!cine.ok) return cine
  if (!UUID.test(scoalaId)) return { ok: false, error: 'Școală invalidă.' }
  if (cine.rol === 'profesor' || cine.rol === 'elev' || cine.rol === 'parinte') {
    return { ok: false, error: 'Nu ai acces la planul școlii.' }
  }
  if (cine.rol === 'scoala' && cine.scoalaId !== scoalaId) {
    return { ok: false, error: 'Nu ai acces la această școală.' }
  }
  return ecranPlan(scoalaId, { ingheata: true })
}

export async function planScoalaMeaAction(): Promise<
  { ok: true; data: PlanScoalaEcran | null } | { ok: false; error: string }
> {
  const cine = await actorPlan()
  if (!cine.ok) return cine
  if (cine.rol !== 'scoala' || !cine.scoalaId) return { ok: true, data: null }
  const ecran = await ecranPlan(cine.scoalaId, { ingheata: true })
  if (!ecran.ok) return ecran
  if (ecran.data.mod_facturare !== MOD_PLAN) return { ok: true, data: null }
  return ecran
}

export async function schimbaModFacturareAction(input: {
  scoalaId: string
  mod: string
  ingheataLunaCurenta?: boolean
}): Promise<{ ok: true } | { ok: false; error: string }> {
  const gate = await requireAdmin()
  if (!gate.ok) return gate
  if (!UUID.test(input.scoalaId)) return { ok: false, error: 'Școală invalidă.' }
  const mod = caMod(input.mod)
  if (!mod) return { ok: false, error: 'Alege atelier sau plan de școală.' }

  const admin = createAdminClient()
  const citita = await citesteScoalaPlan(admin, input.scoalaId)
  if (!citita.ok) return citita
  if (citita.scoala.mod_facturare === mod) return { ok: true }

  const azi = aziRomania()
  const campuri =
    mod === MOD_PLAN
      ? { mod_facturare: mod, ...planDinAzi(mod, azi), pauza_cursuri: false, pauza_cursuri_la: null }
      : {
          mod_facturare: mod,
          plan_din: null,
          inghet_manual_luna: null,
          pauza_cursuri: false,
          pauza_cursuri_la: null,
        }

  const { error } = await admin.from('scoli').update(campuri).eq('id', input.scoalaId)
  if (error) return { ok: false, error: mesajPlanLipsa(error.message) ?? error.message }

  if (mod === MOD_PLAN && input.ingheataLunaCurenta) {
    return ingheataLunaCurentaManual(admin, input.scoalaId, azi)
  }
  return { ok: true }
}

export async function ingheataLunaCurentaAction(
  scoalaId: string,
): Promise<{ ok: true } | { ok: false; error: string }> {
  const gate = await requireAdmin()
  if (!gate.ok) return gate
  if (!UUID.test(scoalaId)) return { ok: false, error: 'Școală invalidă.' }
  return ingheataLunaCurentaManual(createAdminClient(), scoalaId)
}

export async function inregistreazaPlataPlanAction(input: {
  scoalaId: string
  an: number
  luna: number
  data_plata: string
  suma: number
  metoda: string
}): Promise<{ ok: true } | { ok: false; error: string }> {
  const cine = await actorPlan()
  if (!cine.ok) return cine
  if (cine.rol !== 'admin' || scoalaPoateInregistraPlataPlan()) {
    return { ok: false, error: 'Doar adminul înregistrează plata școlii către Code Maker Club.' }
  }
  if (!UUID.test(input.scoalaId)) return { ok: false, error: 'Școală invalidă.' }
  if (!Number.isInteger(input.an) || !Number.isInteger(input.luna) || input.luna < 1 || input.luna > 12) {
    return { ok: false, error: 'Lună invalidă.' }
  }
  if (!DATA_ISO.test(input.data_plata)) return { ok: false, error: 'Dată invalidă.' }
  if (!['cash', 'transfer', 'card'].includes(input.metoda)) return { ok: false, error: 'Metodă invalidă.' }

  const admin = createAdminClient()
  const luni = await citesteLuniPlan(admin, input.scoalaId)
  if (!luni.ok) return luni
  const luna = luni.luni.find(l => l.an === input.an && l.luna === input.luna)
  if (!luna) return { ok: false, error: 'Luna nu a fost înghețată.' }
  if (luna.stare === 'platita') return { ok: false, error: 'Luna este deja plătită.' }
  if (!sumaPlataValida(input.suma, luna.total)) {
    return { ok: false, error: 'Plata școlii e o singură plată, pe totalul înghețat al lunii.' }
  }

  const { error } = await admin
    .from('scoli_luni_plan')
    .update({
      stare: 'platita',
      plata_data: input.data_plata,
      plata_suma: luna.total,
      plata_metoda: input.metoda as 'cash' | 'transfer' | 'card',
    })
    .eq('scoala_id', input.scoalaId)
    .eq('an', input.an)
    .eq('luna', input.luna)
    .eq('stare', 'scadenta')
  if (error) return { ok: false, error: mesajPlanLipsa(error.message) ?? error.message }

  const { error: pauzaErr } = await admin
    .from('scoli')
    .update({ pauza_cursuri: false, pauza_cursuri_la: null })
    .eq('id', input.scoalaId)
  if (pauzaErr) return { ok: false, error: mesajPlanLipsa(pauzaErr.message) ?? pauzaErr.message }
  return { ok: true }
}

export async function punePauzaCursuriAction(
  scoalaId: string,
): Promise<{ ok: true } | { ok: false; error: string }> {
  const gate = await requireAdmin()
  if (!gate.ok) return gate
  if (!UUID.test(scoalaId)) return { ok: false, error: 'Școală invalidă.' }
  const admin = createAdminClient()
  const citita = await citesteScoalaPlan(admin, scoalaId)
  if (!citita.ok) return citita
  const luni = await citesteLuniPlan(admin, scoalaId)
  if (!luni.ok) return luni
  const poate = poatePunePauzaCursuri({ scoala: citita.scoala, luni: luni.luni })
  if (!poate.ok) return poate
  const { error } = await admin
    .from('scoli')
    .update({ pauza_cursuri: true, pauza_cursuri_la: new Date().toISOString() })
    .eq('id', scoalaId)
  if (error) return { ok: false, error: mesajPlanLipsa(error.message) ?? error.message }
  return { ok: true }
}

export async function starePauzaCursuriAction(): Promise<
  { ok: true; pauza: boolean; mesaj: string | null } | { ok: false; error: string }
> {
  const cine = await actorPlan()
  if (!cine.ok) return cine
  const admin = createAdminClient()
  if (cine.rol === 'profesor') {
    const scoala = await scoalaPlanPentruProfesor(admin, cine.userId)
    const pauza = Boolean(scoala && scoala.mod_facturare === MOD_PLAN && scoala.pauza_cursuri)
    return {
      ok: true,
      pauza,
      mesaj: pauza
        ? 'Cursurile școlii sunt în pauză până la înregistrarea plății. Datele, grupele și istoricul rămân.'
        : null,
    }
  }
  if (cine.rol === 'elev' && cine.cursantId) {
    const scoala = await scoalaPlanPentruCopil(admin, cine.cursantId)
    const pauza = Boolean(scoala && scoala.mod_facturare === MOD_PLAN && scoala.pauza_cursuri)
    return {
      ok: true,
      pauza,
      mesaj: pauza ? 'Lecțiile sunt în pauză. Contul rămâne deschis.' : null,
    }
  }
  return { ok: true, pauza: false, mesaj: null }
}
