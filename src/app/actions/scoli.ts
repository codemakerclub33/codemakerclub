'use server'

import { gasesteUtilizatorDupaEmail } from '@/lib/supabase/authUsers'
import { createAdminClient } from '@/lib/supabase/admin'
import { createClient } from '@/lib/supabase/server'
import { isSupabaseAdminConfigured, isSupabaseConfigured } from '@/lib/supabase/env'
import {
  poateMutaCopilIntreGrupe,
  poateVedeaScoala,
  type ActorAcces,
} from '@/lib/accesScoala'
import { idsPlatiAutodidact, platiVizibileScolii } from '@/lib/platiAutodidact'
import { MOD_ATELIER, MOD_PLAN, type ModFacturare } from '@/lib/planScoala'
import { asiguraInghetToateScolile, ingheataLunaCurentaManual, mesajPlanLipsa, planDinAzi } from '@/lib/planScoalaDb'
import { aziRomania } from '@/lib/planScoala'

const UUID = /^[0-9a-f-]{36}$/i

async function requireProfesorCuScoala(): Promise<
  { ok: true; userId: string; scoalaId: string } | { ok: false; error: string }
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
    .select('rol, scoala_id')
    .eq('id', auth.user.id)
    .maybeSingle()
  if (profile?.rol !== 'profesor' || !profile.scoala_id) {
    return { ok: false, error: 'Nu ești profesorul unei școli.' }
  }
  return { ok: true, userId: auth.user.id, scoalaId: profile.scoala_id }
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
  if (profile?.rol !== 'admin') return { ok: false, error: 'Doar adminul poate gestiona școlile.' }
  return { ok: true }
}

async function requireScoala(): Promise<
  { ok: true; userId: string; scoalaId: string } | { ok: false; error: string }
> {
  if (!isSupabaseConfigured() || !isSupabaseAdminConfigured()) {
    return { ok: false, error: 'Supabase nu e configurat complet.' }
  }
  const supabase = await createClient()
  const { data: auth } = await supabase.auth.getUser()
  if (!auth.user) return { ok: false, error: 'Trebuie să fii autentificat.' }
  const admin = createAdminClient()
  const { data: profile, error: profileErr } = await admin
    .from('profile')
    .select('rol, scoala_id')
    .eq('id', auth.user.id)
    .maybeSingle()
  if (profileErr) return { ok: false, error: mesajDb(profileErr.message) }
  if (profile?.rol !== 'scoala' || !profile.scoala_id) {
    return { ok: false, error: 'Nu ești contul unei școli.' }
  }
  return { ok: true, userId: auth.user.id, scoalaId: profile.scoala_id }
}

async function actorCurent(): Promise<{ ok: true; actor: ActorAcces } | { ok: false; error: string }> {
  if (!isSupabaseConfigured() || !isSupabaseAdminConfigured()) {
    return { ok: false, error: 'Supabase nu e configurat complet.' }
  }
  const supabase = await createClient()
  const { data: auth } = await supabase.auth.getUser()
  if (!auth.user) return { ok: false, error: 'Trebuie să fii autentificat.' }
  const admin = createAdminClient()
  const { data: profile } = await admin
    .from('profile')
    .select('rol, scoala_id')
    .eq('id', auth.user.id)
    .maybeSingle()
  if (profile?.rol === 'admin') return { ok: true, actor: { rol: 'admin' } }
  if (profile?.rol === 'scoala' && profile.scoala_id) {
    return { ok: true, actor: { rol: 'scoala', userId: auth.user.id, scoalaId: profile.scoala_id } }
  }
  if (profile?.rol === 'profesor') {
    const { data: links } = await admin.from('profesor_cursanti').select('cursant_id').eq('profesor_id', auth.user.id)
    return {
      ok: true,
      actor: {
        rol: 'profesor',
        userId: auth.user.id,
        scoalaId: profile.scoala_id ?? null,
        cursantIds: (links ?? []).map(l => l.cursant_id),
      },
    }
  }
  return { ok: false, error: 'Acces interzis.' }
}

async function emailContScoala(
  admin: ReturnType<typeof createAdminClient>,
  scoalaId: string,
): Promise<{ id: string; email: string } | null> {
  const { data: cont } = await admin
    .from('profile')
    .select('id')
    .eq('rol', 'scoala')
    .eq('scoala_id', scoalaId)
    .maybeSingle()
  if (!cont) return null
  const { data } = await admin.auth.admin.getUserById(cont.id)
  return { id: cont.id, email: data.user?.email ?? '' }
}

function mesajDb(message: string) {
  if (/does not exist|schema cache|scoala_id|grupa_id/i.test(message)) {
    return 'Școlile nu sunt încă în baza de date.'
  }
  return message
}

/** Același sold ca în lista de cursanți: ședințe plătite minus cele consumate. */
async function solduriRamase(
  admin: ReturnType<typeof createAdminClient>,
  ids: string[],
): Promise<Map<string, number | null>> {
  const sold = new Map<string, number | null>()
  if (ids.length === 0) return sold
  const [{ data: abonamente, error: aErr }, { data: sedinte, error: sErr }] = await Promise.all([
    admin.from('abonamente').select('cursant_id, sedinte_incluse').in('cursant_id', ids),
    admin.from('sedinte').select('cursant_id').in('cursant_id', ids).eq('consuma_sedinta', true),
  ])
  if (aErr) throw new Error(aErr.message)
  if (sErr) throw new Error(sErr.message)
  const plate = new Map<string, number>()
  for (const ab of abonamente ?? []) {
    plate.set(ab.cursant_id, (plate.get(ab.cursant_id) ?? 0) + ab.sedinte_incluse)
  }
  const consumate = new Map<string, number>()
  for (const s of sedinte ?? []) {
    consumate.set(s.cursant_id, (consumate.get(s.cursant_id) ?? 0) + 1)
  }
  for (const id of ids) {
    const incluse = plate.get(id) ?? 0
    const folosite = consumate.get(id) ?? 0
    sold.set(id, incluse === 0 && folosite === 0 ? null : incluse - folosite)
  }
  return sold
}

export type ScoalaLista = {
  id: string
  nume: string
  profesori: number
  grupe: number
  copii: number
  mod_facturare: ModFacturare
}

export async function listScoliAction(): Promise<
  { ok: true; data: ScoalaLista[] } | { ok: false; error: string; data: [] }
> {
  const gate = await requireAdmin()
  if (!gate.ok) return { ok: false, error: gate.error, data: [] }
  const admin = createAdminClient()

  const inghet = await asiguraInghetToateScolile(admin)
  if (!inghet.ok) {
    return { ok: false, error: inghet.error, data: [] }
  }

  const [scoli, grupe, profesori, copii] = await Promise.all([
    admin.from('scoli').select('id, nume, mod_facturare').order('nume'),
    admin.from('grupe').select('scoala_id'),
    admin.from('profile').select('scoala_id').eq('rol', 'profesor').not('scoala_id', 'is', null),
    admin.from('cursanti').select('scoala_id').not('scoala_id', 'is', null),
  ])
  if (scoli.error) {
    return { ok: false, error: mesajPlanLipsa(scoli.error.message) ?? mesajDb(scoli.error.message), data: [] }
  }

  const numara = (rows: Array<{ scoala_id?: string | null }> | null, id: string) =>
    (rows ?? []).filter(r => r.scoala_id === id).length

  return {
    ok: true,
    data: (scoli.data ?? []).map(s => ({
      id: s.id,
      nume: s.nume,
      profesori: numara(profesori.data, s.id),
      grupe: numara(grupe.data, s.id),
      copii: numara(copii.data, s.id),
      mod_facturare: s.mod_facturare === MOD_PLAN ? MOD_PLAN : MOD_ATELIER,
    })),
  }
}

export async function adaugaScoalaAction(
  numeBrut: string,
  modBrut: string = MOD_ATELIER,
  ingheataLunaCurenta = false,
): Promise<{ ok: true; id: string } | { ok: false; error: string }> {
  const gate = await requireAdmin()
  if (!gate.ok) return gate
  const nume = numeBrut.trim()
  if (nume.length < 2) return { ok: false, error: 'Scrie numele școlii.' }
  const mod = modBrut === MOD_PLAN ? MOD_PLAN : MOD_ATELIER
  const admin = createAdminClient()
  const azi = aziRomania()
  const { data, error } = await admin
    .from('scoli')
    .insert({ nume, mod_facturare: mod, ...planDinAzi(mod, azi) })
    .select('id')
    .single()
  if (error || !data) {
    if (error?.message.includes('scoli_nume_idx')) return { ok: false, error: 'Există deja o școală cu acest nume.' }
    return { ok: false, error: mesajPlanLipsa(error?.message ?? '') ?? mesajDb(error?.message ?? 'Nu am putut salva școala.') }
  }
  if (mod === MOD_PLAN && ingheataLunaCurenta) {
    const inghet = await ingheataLunaCurentaManual(admin, data.id, azi)
    if (!inghet.ok) return inghet
  }
  return { ok: true, id: data.id }
}

export type ProfesorScoala = { id: string; nume: string; grupe: number; copii: number }
export type CopilScoala = { id: string; nume: string; ramase: number | null }
export type CopilFaraGrupa = { id: string; nume: string; profesor: string; ramase: number | null }
export type GrupaScoala = {
  id: string
  nume: string
  profesor_id: string | null
  profesor: string
  copii: CopilScoala[]
}

export type DetaliuScoala = {
  id: string
  nume: string
  profesori: ProfesorScoala[]
  profesoriLiberi: { id: string; nume: string }[]
  grupe: GrupaScoala[]
  faraGrupa: CopilFaraGrupa[]
  copiiAtelier: { id: string; nume: string }[]
  plati: PlataScoala[]
  contScoala: { email: string } | null
}

export type PlataScoala = {
  id: string
  cursant_id: string
  profesor_id: string | null
  suma: number
  data_plata: string
  metoda: 'cash' | 'transfer' | 'card'
  nota: string | null
  prenume: string
  nume: string
}

export async function detaliuScoalaAction(scoalaId: string): Promise<
  { ok: true; data: DetaliuScoala } | { ok: false; error: string }
> {
  const cine = await actorCurent()
  if (!cine.ok) return cine
  if (!UUID.test(scoalaId)) return { ok: false, error: 'Școală invalidă.' }
  if (!poateVedeaScoala(cine.actor, scoalaId) || cine.actor.rol === 'profesor') {
    return { ok: false, error: 'Nu ai acces la această școală.' }
  }
  const admin = createAdminClient()
  const esteAdmin = cine.actor.rol === 'admin'

  const { data: scoala, error } = await admin.from('scoli').select('id, nume').eq('id', scoalaId).maybeSingle()
  if (error) return { ok: false, error: mesajDb(error.message) }
  if (!scoala) return { ok: false, error: 'Școala nu a fost găsită.' }

  const [profesori, grupe, copiiScoala, atelier] = await Promise.all([
    admin.from('profile').select('id, nume_afisat, scoala_id').eq('rol', 'profesor').order('nume_afisat'),
    admin.from('grupe').select('id, nume, profesor_id').eq('scoala_id', scoalaId).order('nume'),
    admin.from('cursanti').select('id, prenume, nume, grupa_id, creat_de').eq('scoala_id', scoalaId).order('prenume'),
    esteAdmin
      ? admin.from('cursanti').select('id, prenume, nume').is('scoala_id', null).eq('activ', true).order('prenume')
      : Promise.resolve({ data: [] as Array<{ id: string; prenume: string; nume: string }>, error: null }),
  ])
  if (profesori.error) return { ok: false, error: mesajDb(profesori.error.message) }
  if (grupe.error) return { ok: false, error: mesajDb(grupe.error.message) }
  if (copiiScoala.error) return { ok: false, error: mesajDb(copiiScoala.error.message) }

  const copii = copiiScoala.data ?? []
  const profesoriScoala = (profesori.data ?? []).filter(p => p.scoala_id === scoalaId)
  const numeProf = new Map((profesori.data ?? []).map(p => [p.id, p.nume_afisat || 'Profesor']))
  const numeCopil = (c: { prenume: string; nume: string }) => `${c.prenume} ${c.nume}`.trim()

  const legaturi = copii.length
    ? await admin
        .from('profesor_cursanti')
        .select('profesor_id, cursant_id')
        .in('cursant_id', copii.map(c => c.id))
        .in('profesor_id', profesoriScoala.map(p => p.id).concat('00000000-0000-0000-0000-000000000000'))
    : { data: [] as Array<{ profesor_id: string; cursant_id: string }> }
  const profesorulCopilului = new Map<string, string>()
  for (const l of legaturi.data ?? []) profesorulCopilului.set(l.cursant_id, l.profesor_id)

  let plati: PlataScoala[] = []
  if (copii.length > 0) {
    const { data: randuri, error: platiErr } = await admin
      .from('plati')
      .select('id, cursant_id, suma, data_plata, metoda, nota')
      .in('cursant_id', copii.map(c => c.id))
    if (platiErr) return { ok: false, error: mesajDb(platiErr.message) }
    const copilDupaId = new Map(copii.map(c => [c.id, c]))
    const randuriVizibile = esteAdmin
      ? (randuri ?? [])
      : platiVizibileScolii(randuri ?? [], await idsPlatiAutodidact(admin, copii.map(c => c.id)))
    plati = randuriVizibile
      .map(p => {
        const c = copilDupaId.get(p.cursant_id)
        const profesorId = profesorulCopilului.get(p.cursant_id) ?? null
        const profesorAlScolii =
          profesorId && profesoriScoala.some(prof => prof.id === profesorId) ? profesorId : null
        return {
          id: p.id,
          cursant_id: p.cursant_id,
          profesor_id: profesorAlScolii,
          suma: Number(p.suma),
          data_plata: p.data_plata,
          metoda: p.metoda,
          nota: p.nota,
          prenume: c?.prenume ?? '',
          nume: c?.nume ?? '',
        }
      })
  }

  let ramase = new Map<string, number | null>()
  try {
    ramase = await solduriRamase(admin, copii.map(c => c.id))
  } catch (e) {
    return { ok: false, error: mesajDb(e instanceof Error ? e.message : 'Nu am putut citi ședințele.') }
  }

  const grupeScoala = (grupe.data ?? []).map(g => ({
    id: g.id,
    nume: g.nume,
    profesor_id: g.profesor_id,
    profesor: g.profesor_id ? numeProf.get(g.profesor_id) || 'Profesor' : 'Fără profesor',
    copii: copii
      .filter(c => c.grupa_id === g.id)
      .map(c => ({ id: c.id, nume: numeCopil(c), ramase: ramase.get(c.id) ?? null })),
  }))

  return {
    ok: true,
    data: {
      id: scoala.id,
      nume: scoala.nume,
      profesori: profesoriScoala.map(p => {
        const ale = grupeScoala.filter(g => g.profesor_id === p.id)
        const copiiLui = copii.filter(c => profesorulCopilului.get(c.id) === p.id)
        return { id: p.id, nume: p.nume_afisat || 'Profesor', grupe: ale.length, copii: copiiLui.length }
      }),
      profesoriLiberi: esteAdmin
        ? (profesori.data ?? [])
            .filter(p => !p.scoala_id)
            .map(p => ({ id: p.id, nume: p.nume_afisat || 'Profesor' }))
        : [],
      grupe: grupeScoala,
      copiiAtelier: esteAdmin ? (atelier.data ?? []).map(c => ({ id: c.id, nume: numeCopil(c) })) : [],
      faraGrupa: copii
        .filter(c => !c.grupa_id)
        .map(c => ({
          id: c.id,
          nume: numeCopil(c),
          profesor: numeProf.get(profesorulCopilului.get(c.id) ?? c.creat_de ?? '') || 'Fără profesor',
          ramase: ramase.get(c.id) ?? null,
        })),
      plati,
      contScoala: esteAdmin ? await emailContScoala(admin, scoalaId).then(c => (c ? { email: c.email } : null)) : null,
    },
  }
}

export async function puneProfesorInScoalaAction(
  scoalaId: string,
  profesorId: string,
): Promise<{ ok: true } | { ok: false; error: string }> {
  const gate = await requireAdmin()
  if (!gate.ok) return gate
  if (!UUID.test(scoalaId) || !UUID.test(profesorId)) return { ok: false, error: 'Date invalide.' }
  const admin = createAdminClient()
  const { data: p } = await admin.from('profile').select('rol, scoala_id').eq('id', profesorId).maybeSingle()
  if (p?.rol !== 'profesor') return { ok: false, error: 'Profesorul nu a fost găsit.' }
  if (p.scoala_id && p.scoala_id !== scoalaId) {
    return { ok: false, error: 'Profesorul este deja la altă școală.' }
  }
  const { error } = await admin.from('profile').update({ scoala_id: scoalaId }).eq('id', profesorId)
  if (error) return { ok: false, error: mesajDb(error.message) }
  return { ok: true }
}

export async function scoateProfesorDinScoalaAction(
  scoalaId: string,
  profesorId: string,
): Promise<{ ok: true } | { ok: false; error: string }> {
  const gate = await requireAdmin()
  if (!gate.ok) return gate
  if (!UUID.test(scoalaId) || !UUID.test(profesorId)) return { ok: false, error: 'Date invalide.' }
  const admin = createAdminClient()
  const { data: grupe } = await admin.from('grupe').select('id').eq('scoala_id', scoalaId).eq('profesor_id', profesorId)
  if ((grupe ?? []).length > 0) {
    return { ok: false, error: 'Profesorul are grupe în școala asta. Șterge-le sau mută copiii mai întâi.' }
  }
  const { data: legaturi } = await admin.from('profesor_cursanti').select('cursant_id').eq('profesor_id', profesorId)
  const ids = (legaturi ?? []).map(l => l.cursant_id)
  if (ids.length > 0) {
    const { data: copii } = await admin.from('cursanti').select('id').eq('scoala_id', scoalaId).in('id', ids)
    if ((copii ?? []).length > 0) {
      return { ok: false, error: 'Profesorul are copii în școala asta. Scoate-i sau mută-i mai întâi.' }
    }
  }
  const { error } = await admin.from('profile').update({ scoala_id: null }).eq('id', profesorId).eq('scoala_id', scoalaId)
  if (error) return { ok: false, error: mesajDb(error.message) }
  return { ok: true }
}

export async function adaugaGrupaAction(input: {
  scoalaId: string
  nume: string
  profesorId: string
}): Promise<{ ok: true } | { ok: false; error: string }> {
  const gate = await requireAdmin()
  if (!gate.ok) return gate
  const nume = input.nume.trim()
  if (!UUID.test(input.scoalaId) || !UUID.test(input.profesorId)) return { ok: false, error: 'Date invalide.' }
  if (nume.length < 1) return { ok: false, error: 'Scrie numele grupei.' }
  const admin = createAdminClient()
  const { data: p } = await admin.from('profile').select('rol, scoala_id').eq('id', input.profesorId).maybeSingle()
  if (p?.rol !== 'profesor' || p.scoala_id !== input.scoalaId) {
    return { ok: false, error: 'Alege un profesor al acestei școli.' }
  }
  const { error } = await admin.from('grupe').insert({
    scoala_id: input.scoalaId,
    nume,
    profesor_id: input.profesorId,
  })
  if (error) {
    if (error.message.includes('grupe_scoala_nume_idx')) return { ok: false, error: 'Grupa există deja în școala asta.' }
    return { ok: false, error: mesajDb(error.message) }
  }
  return { ok: true }
}

export async function stergeGrupaAction(grupaId: string): Promise<{ ok: true } | { ok: false; error: string }> {
  const gate = await requireAdmin()
  if (!gate.ok) return gate
  if (!UUID.test(grupaId)) return { ok: false, error: 'Grupă invalidă.' }
  const admin = createAdminClient()
  const { data: grupa } = await admin.from('grupe').select('id').eq('id', grupaId).maybeSingle()
  if (!grupa) return { ok: false, error: 'Grupa nu a fost găsită.' }
  // Copiii rămân la profesorul lor și în școală, fără grupă.
  const { error } = await admin.from('grupe').delete().eq('id', grupaId)
  if (error) return { ok: false, error: mesajDb(error.message) }
  return { ok: true }
}

export async function puneCopilInGrupaAction(
  grupaId: string,
  cursantId: string,
): Promise<{ ok: true } | { ok: false; error: string }> {
  const gate = await requireAdmin()
  if (!gate.ok) return gate
  if (!UUID.test(grupaId) || !UUID.test(cursantId)) return { ok: false, error: 'Date invalide.' }
  const admin = createAdminClient()
  const { data: grupa } = await admin.from('grupe').select('id, scoala_id, profesor_id').eq('id', grupaId).maybeSingle()
  if (!grupa) return { ok: false, error: 'Grupa nu a fost găsită.' }
  const { data: copil } = await admin.from('cursanti').select('id, scoala_id, grupa_id').eq('id', cursantId).maybeSingle()
  if (!copil) return { ok: false, error: 'Copilul nu a fost găsit.' }
  if (copil.scoala_id && copil.scoala_id !== grupa.scoala_id) {
    return { ok: false, error: 'Copilul este deja la altă școală.' }
  }

  const { error } = await admin
    .from('cursanti')
    .update({ grupa_id: grupaId, scoala_id: grupa.scoala_id })
    .eq('id', cursantId)
  if (error) return { ok: false, error: mesajDb(error.message) }

  // Copilul rămâne doar la profesorul grupei, nu și la alți profesori ai școlii.
  const { data: colegi } = await admin.from('profile').select('id').eq('rol', 'profesor').eq('scoala_id', grupa.scoala_id)
  const alti = (colegi ?? []).map(p => p.id).filter(id => id !== grupa.profesor_id)
  if (alti.length > 0) {
    await admin.from('profesor_cursanti').delete().eq('cursant_id', cursantId).in('profesor_id', alti)
  }
  if (grupa.profesor_id) {
    await admin.from('profesor_cursanti').upsert({ profesor_id: grupa.profesor_id, cursant_id: cursantId })
  }
  return { ok: true }
}

export async function scoateCopilDinScoalaAction(cursantId: string): Promise<
  { ok: true } | { ok: false; error: string }
> {
  const gate = await requireAdmin()
  if (!gate.ok) return gate
  if (!UUID.test(cursantId)) return { ok: false, error: 'Copil invalid.' }
  const admin = createAdminClient()
  const { data: copil } = await admin.from('cursanti').select('id, scoala_id').eq('id', cursantId).maybeSingle()
  if (!copil) return { ok: false, error: 'Copilul nu a fost găsit.' }
  if (copil.scoala_id) {
    const { data: colegi } = await admin.from('profile').select('id').eq('rol', 'profesor').eq('scoala_id', copil.scoala_id)
    const ids = (colegi ?? []).map(p => p.id)
    if (ids.length > 0) {
      await admin.from('profesor_cursanti').delete().eq('cursant_id', cursantId).in('profesor_id', ids)
    }
  }
  const { error } = await admin.from('cursanti').update({ grupa_id: null, scoala_id: null }).eq('id', cursantId)
  if (error) return { ok: false, error: mesajDb(error.message) }
  return { ok: true }
}

export async function stergeScoalaAction(scoalaId: string): Promise<{ ok: true } | { ok: false; error: string }> {
  const gate = await requireAdmin()
  if (!gate.ok) return gate
  if (!UUID.test(scoalaId)) return { ok: false, error: 'Școală invalidă.' }
  const admin = createAdminClient()
  const [{ data: profesori }, { data: copii }] = await Promise.all([
    admin.from('profile').select('id').eq('rol', 'profesor').eq('scoala_id', scoalaId),
    admin.from('cursanti').select('id').eq('scoala_id', scoalaId),
  ])
  const profesorIds = (profesori ?? []).map(p => p.id)
  const copiiIds = (copii ?? []).map(c => c.id)
  if (profesorIds.length > 0 && copiiIds.length > 0) {
    await admin.from('profesor_cursanti').delete().in('profesor_id', profesorIds).in('cursant_id', copiiIds)
  }
  const cont = await emailContScoala(admin, scoalaId)
  if (cont) {
    const { error: contErr } = await admin.auth.admin.deleteUser(cont.id)
    if (contErr) return { ok: false, error: contErr.message }
  }
  const { error } = await admin.from('scoli').delete().eq('id', scoalaId)
  if (error) return { ok: false, error: mesajDb(error.message) }
  return { ok: true }
}

export async function scoalaMeaAction(): Promise<
  { ok: true; scoalaId: string } | { ok: false; error: string }
> {
  const gate = await requireScoala()
  if (!gate.ok) return gate
  return { ok: true, scoalaId: gate.scoalaId }
}

export async function creeazaContScoalaAction(input: {
  scoalaId: string
  email: string
  parola: string
}): Promise<{ ok: true; email: string } | { ok: false; error: string }> {
  const gate = await requireAdmin()
  if (!gate.ok) return gate
  if (!UUID.test(input.scoalaId)) return { ok: false, error: 'Școală invalidă.' }
  const email = input.email.trim().toLowerCase()
  const parola = input.parola
  if (!email.includes('@')) return { ok: false, error: 'Email invalid.' }
  if (parola.length < 8) return { ok: false, error: 'Parola trebuie să aibă minim 8 caractere.' }

  const admin = createAdminClient()
  const { data: scoala } = await admin.from('scoli').select('id, nume').eq('id', input.scoalaId).maybeSingle()
  if (!scoala) return { ok: false, error: 'Școala nu a fost găsită.' }
  if (await emailContScoala(admin, input.scoalaId)) {
    return { ok: false, error: 'Școala are deja un cont.' }
  }
  if (await gasesteUtilizatorDupaEmail(admin, email)) {
    return { ok: false, error: 'Există deja un cont cu acest email.' }
  }

  const { data, error } = await admin.auth.admin.createUser({
    email,
    password: parola,
    email_confirm: true,
    app_metadata: { rol: 'scoala' },
    user_metadata: { nume: scoala.nume },
  })
  if (error || !data.user) return { ok: false, error: error?.message ?? 'Nu am putut crea contul.' }

  const { error: pErr } = await admin.from('profile').insert({
    id: data.user.id,
    rol: 'scoala',
    cursant_id: null,
    nume_afisat: scoala.nume,
    scoala_id: scoala.id,
  })
  if (pErr) {
    await admin.auth.admin.deleteUser(data.user.id)
    if (/profile_un_cont_scoala|duplicate/i.test(pErr.message)) {
      return { ok: false, error: 'Școala are deja un cont.' }
    }
    return { ok: false, error: mesajDb(pErr.message) }
  }
  return { ok: true, email }
}

export async function reseteazaParolaScoalaAction(input: {
  scoalaId: string
  parola: string
}): Promise<{ ok: true } | { ok: false; error: string }> {
  const gate = await requireAdmin()
  if (!gate.ok) return gate
  if (!UUID.test(input.scoalaId)) return { ok: false, error: 'Școală invalidă.' }
  if (input.parola.length < 8) return { ok: false, error: 'Parola trebuie să aibă minim 8 caractere.' }
  const admin = createAdminClient()
  const cont = await emailContScoala(admin, input.scoalaId)
  if (!cont) return { ok: false, error: 'Școala nu are încă un cont.' }
  const { error } = await admin.auth.admin.updateUserById(cont.id, { password: input.parola })
  if (error) return { ok: false, error: error.message }
  return { ok: true }
}

export async function scoalaPuneCopilInGrupaAction(
  cursantId: string,
  grupaId: string,
): Promise<{ ok: true } | { ok: false; error: string }> {
  const gate = await requireScoala()
  if (!gate.ok) return gate
  if (!UUID.test(cursantId) || !UUID.test(grupaId)) return { ok: false, error: 'Date invalide.' }
  const admin = createAdminClient()
  const { data: copil, error: copilErr } = await admin
    .from('cursanti')
    .select('id, scoala_id')
    .eq('id', cursantId)
    .maybeSingle()
  if (copilErr) return { ok: false, error: mesajDb(copilErr.message) }
  const { data: grupa, error: grupaErr } = await admin
    .from('grupe')
    .select('id, scoala_id, profesor_id')
    .eq('id', grupaId)
    .maybeSingle()
  if (grupaErr) return { ok: false, error: mesajDb(grupaErr.message) }
  if (!copil) return { ok: false, error: 'Copilul nu a fost găsit.' }
  if (!grupa) return { ok: false, error: 'Grupa nu a fost găsită.' }
  if (
    !poateMutaCopilIntreGrupe(
      { rol: 'scoala', userId: gate.userId, scoalaId: gate.scoalaId },
      { id: copil.id, scoalaId: copil.scoala_id ?? null },
      { id: grupa.id, scoalaId: grupa.scoala_id },
    )
  ) {
    return { ok: false, error: 'Poți muta doar copiii școlii tale, între grupele aceleiași școli.' }
  }

  const { error } = await admin.rpc('scoala_muta_copil_in_grupa', {
    p_scoala_id: gate.scoalaId,
    p_cursant_id: cursantId,
    p_grupa_id: grupaId,
  })
  if (error) return { ok: false, error: mesajDb(error.message) }
  return { ok: true }
}

export type GrupeleMele = {
  scoalaNume: string
  grupe: { id: string; nume: string }[]
  copii: { id: string; nume: string; grupa_id: string | null; ramase: number | null }[]
}

export async function grupeleScoliiAction(): Promise<
  { ok: true; data: GrupeleMele | null } | { ok: false; error: string }
> {
  const gate = await requireScoala()
  if (!gate.ok) return gate
  const admin = createAdminClient()
  const [{ data: scoala }, { data: grupe }, { data: copii }] = await Promise.all([
    admin.from('scoli').select('nume').eq('id', gate.scoalaId).maybeSingle(),
    admin.from('grupe').select('id, nume, profesor_id').eq('scoala_id', gate.scoalaId).order('nume'),
    admin.from('cursanti').select('id, prenume, nume, grupa_id').eq('scoala_id', gate.scoalaId).order('prenume'),
  ])
  const randuri = copii ?? []
  let ramase = new Map<string, number | null>()
  try {
    ramase = await solduriRamase(admin, randuri.map(c => c.id))
  } catch (e) {
    return { ok: false, error: mesajDb(e instanceof Error ? e.message : 'Nu am putut citi ședințele.') }
  }
  const numeProf = new Map<string, string>()
  const profIds = [...new Set((grupe ?? []).map(g => g.profesor_id).filter((id): id is string => Boolean(id)))]
  if (profIds.length > 0) {
    const { data: profs } = await admin.from('profile').select('id, nume_afisat').in('id', profIds)
    for (const p of profs ?? []) numeProf.set(p.id, p.nume_afisat || 'Profesor')
  }
  return {
    ok: true,
    data: {
      scoalaNume: scoala?.nume || 'Școala ta',
      grupe: (grupe ?? []).map(g => ({
        id: g.id,
        nume: g.profesor_id ? `${g.nume} · ${numeProf.get(g.profesor_id) || 'Profesor'}` : g.nume,
      })),
      copii: randuri.map(c => ({
        id: c.id,
        nume: `${c.prenume} ${c.nume}`.trim(),
        grupa_id: c.grupa_id ?? null,
        ramase: ramase.get(c.id) ?? null,
      })),
    },
  }
}

export async function grupeleMeleAction(): Promise<
  { ok: true; data: GrupeleMele | null } | { ok: false; error: string }
> {
  const gate = await requireProfesorCuScoala()
  if (!gate.ok) return { ok: true, data: null }
  const admin = createAdminClient()
  const { data: mele } = await admin.from('profesor_cursanti').select('cursant_id').eq('profesor_id', gate.userId)
  const meleIds = (mele ?? []).map(l => l.cursant_id)
  if (meleIds.length > 0) {
    // Copiii adăugați de el înainte să fie pus în școală intră acum în școală.
    await admin
      .from('cursanti')
      .update({ scoala_id: gate.scoalaId })
      .eq('creat_de', gate.userId)
      .is('scoala_id', null)
      .in('id', meleIds)
  }

  const [{ data: scoala }, { data: grupe }, { data: legaturi }] = await Promise.all([
    admin.from('scoli').select('nume').eq('id', gate.scoalaId).maybeSingle(),
    admin.from('grupe').select('id, nume').eq('scoala_id', gate.scoalaId).eq('profesor_id', gate.userId).order('nume'),
    admin.from('profesor_cursanti').select('cursant_id').eq('profesor_id', gate.userId),
  ])
  const ids = (legaturi ?? []).map(l => l.cursant_id)
  const copii = ids.length
    ? await admin
        .from('cursanti')
        .select('id, prenume, nume, grupa_id, scoala_id')
        .in('id', ids)
        .eq('scoala_id', gate.scoalaId)
        .order('prenume')
    : { data: [] }

  const randuri = copii.data ?? []
  let ramase = new Map<string, number | null>()
  try {
    ramase = await solduriRamase(admin, randuri.map(c => c.id))
  } catch (e) {
    return { ok: false, error: mesajDb(e instanceof Error ? e.message : 'Nu am putut citi ședințele.') }
  }

  return {
    ok: true,
    data: {
      scoalaNume: scoala?.nume || 'Școala ta',
      grupe: grupe ?? [],
      copii: randuri.map(c => ({
        id: c.id,
        nume: `${c.prenume} ${c.nume}`.trim(),
        grupa_id: c.grupa_id ?? null,
        ramase: ramase.get(c.id) ?? null,
      })),
    },
  }
}

export async function profesorStergeGrupaAction(grupaId: string): Promise<
  { ok: true } | { ok: false; error: string }
> {
  const gate = await requireProfesorCuScoala()
  if (!gate.ok) return gate
  if (!UUID.test(grupaId)) return { ok: false, error: 'Grupă invalidă.' }
  const admin = createAdminClient()
  const { data: grupa } = await admin
    .from('grupe')
    .select('id, scoala_id, profesor_id')
    .eq('id', grupaId)
    .maybeSingle()
  if (!grupa || grupa.scoala_id !== gate.scoalaId || grupa.profesor_id !== gate.userId) {
    return { ok: false, error: 'Grupa nu este a ta.' }
  }
  const { error } = await admin.from('grupe').delete().eq('id', grupaId)
  if (error) return { ok: false, error: mesajDb(error.message) }
  return { ok: true }
}

export async function profesorAdaugaGrupaAction(numeBrut: string): Promise<
  { ok: true } | { ok: false; error: string }
> {
  const gate = await requireProfesorCuScoala()
  if (!gate.ok) return gate
  const nume = numeBrut.trim()
  if (nume.length < 1) return { ok: false, error: 'Scrie numele grupei.' }
  const admin = createAdminClient()
  const { error } = await admin.from('grupe').insert({
    scoala_id: gate.scoalaId,
    nume,
    profesor_id: gate.userId,
  })
  if (error) {
    if (error.message.includes('grupe_scoala_nume_idx')) return { ok: false, error: 'Grupa există deja.' }
    return { ok: false, error: mesajDb(error.message) }
  }
  return { ok: true }
}

export async function profesorPuneCopilAction(
  cursantId: string,
  grupaId: string | null,
): Promise<{ ok: true } | { ok: false; error: string }> {
  const gate = await requireProfesorCuScoala()
  if (!gate.ok) return gate
  if (!UUID.test(cursantId)) return { ok: false, error: 'Copil invalid.' }
  if (grupaId && !UUID.test(grupaId)) return { ok: false, error: 'Grupă invalidă.' }
  const admin = createAdminClient()
  const { data: link } = await admin
    .from('profesor_cursanti')
    .select('cursant_id')
    .eq('profesor_id', gate.userId)
    .eq('cursant_id', cursantId)
    .maybeSingle()
  if (!link) return { ok: false, error: 'Copilul nu este la tine.' }

  const { data: copil } = await admin.from('cursanti').select('scoala_id').eq('id', cursantId).maybeSingle()
  if (!copil) return { ok: false, error: 'Copilul nu a fost găsit.' }
  if (copil.scoala_id && copil.scoala_id !== gate.scoalaId) {
    return { ok: false, error: 'Copilul este la altă școală.' }
  }

  if (grupaId) {
    const { data: grupa } = await admin
      .from('grupe')
      .select('id, scoala_id, profesor_id')
      .eq('id', grupaId)
      .maybeSingle()
    if (!grupa || grupa.scoala_id !== gate.scoalaId || grupa.profesor_id !== gate.userId) {
      return { ok: false, error: 'Grupa nu este a ta.' }
    }
  }

  const { error } = await admin
    .from('cursanti')
    .update({ grupa_id: grupaId, scoala_id: gate.scoalaId })
    .eq('id', cursantId)
  if (error) return { ok: false, error: mesajDb(error.message) }
  return { ok: true }
}
