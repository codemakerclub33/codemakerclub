'use server'

import { listeazaTotiUtilizatorii, gasesteUtilizatorDupaEmail } from '@/lib/supabase/authUsers'
import { createAdminClient } from '@/lib/supabase/admin'
import { createClient } from '@/lib/supabase/server'
import { incarcaPermisiuni } from '@/lib/permisiuniServer'
import { normalizeazaPermisiuni, PERMISIUNI_TOATE, type PermisiuniProfesor } from '@/lib/permisiuni'
import { isSupabaseAdminConfigured, isSupabaseConfigured } from '@/lib/supabase/env'

async function requireStaff(): Promise<
  { ok: true; userId: string; rol: string } | { ok: false; error: string }
> {
  if (!isSupabaseConfigured() || !isSupabaseAdminConfigured()) {
    return { ok: false, error: 'Supabase nu e configurat complet.' }
  }
  const supabase = await createClient()
  const { data: auth } = await supabase.auth.getUser()
  if (!auth.user) {
    return { ok: false, error: 'Trebuie să fii autentificat.' }
  }

  const admin = createAdminClient()
  const { data: profile } = await admin
    .from('profile')
    .select('rol, scoala_id')
    .eq('id', auth.user.id)
    .maybeSingle()

  if (!profile || (profile.rol !== 'admin' && profile.rol !== 'profesor' && profile.rol !== 'scoala')) {
    return { ok: false, error: 'Acces interzis.' }
  }
  return { ok: true, userId: auth.user.id, rol: profile.rol }
}

async function requireAdmin(): Promise<
  { ok: true; userId: string } | { ok: false; error: string }
> {
  const staff = await requireStaff()
  if (!staff.ok) return staff
  if (staff.rol !== 'admin') {
    return { ok: false, error: 'Doar adminul poate gestiona profesorii.' }
  }
  return { ok: true, userId: staff.userId }
}

export type StaffMember = {
  id: string
  email: string
  nume: string
  rol: 'admin' | 'profesor'
  /** Doar pentru profesori; vizibile doar adminului. */
  permisiuni?: PermisiuniProfesor
}

export async function listStaffAction(): Promise<
  { ok: true; data: StaffMember[] } | { ok: false; error: string; data: [] }
> {
  const gate = await requireStaff()
  if (!gate.ok) return { ok: false, error: gate.error, data: [] }

  const admin = createAdminClient()
  let { data: profiles, error } = (await admin
    .from('profile')
    .select('id, rol, nume_afisat, permisiuni')
    .in('rol', ['admin', 'profesor'])
    .order('created_at', { ascending: true })) as unknown as {
    data: Array<{ id: string; rol: string; nume_afisat: string | null; permisiuni?: unknown }> | null
    error: { message: string } | null
  }
  if (error) {
    // Migrarea „permisiuni” nu e rulată încă: citim fără coloană.
    const vechi = await admin
      .from('profile')
      .select('id, rol, nume_afisat')
      .in('rol', ['admin', 'profesor'])
      .order('created_at', { ascending: true })
    profiles = vechi.data
    error = vechi.error
  }

  if (error) return { ok: false, error: error.message, data: [] }

  const byId = new Map((await listeazaTotiUtilizatorii(admin)).map(u => [u.id, u]))

  let scoalaId: string | null = null
  if (gate.rol === 'scoala') {
    const { data: me } = await admin.from('profile').select('scoala_id').eq('id', gate.userId).maybeSingle()
    scoalaId = me?.scoala_id ?? null
    if (!scoalaId) return { ok: false, error: 'Acces interzis.', data: [] }
  }

  let scoalaProfesori: Set<string> | null = null
  if (scoalaId) {
    const { data: profs } = await admin.from('profile').select('id').eq('rol', 'profesor').eq('scoala_id', scoalaId)
    scoalaProfesori = new Set((profs ?? []).map(p => p.id))
  }

  const data: StaffMember[] = (profiles ?? [])
    .filter(p => p.rol === 'admin' || p.rol === 'profesor')
    .filter(p => (scoalaProfesori ? scoalaProfesori.has(p.id) : true))
    .map(p => {
      const u = byId.get(p.id)
      const isAdmin = p.rol === 'admin'
      return {
        id: p.id,
        // Profesorul nu vede emailurile altora (nici ale adminului, nici ale colegilor): doar pe al lui.
        email:
          gate.rol === 'admin'
            ? isAdmin ? '' : (u?.email ?? '—')
            : gate.rol === 'profesor' && p.id === gate.userId ? (u?.email ?? '') : '',
        nume: p.nume_afisat || (isAdmin ? 'Admin' : u?.email) || '—',
        rol: p.rol as 'admin' | 'profesor',
        ...(gate.rol === 'admin' && !isAdmin ? { permisiuni: normalizeazaPermisiuni(p.permisiuni) } : {}),
      }
    })

  return { ok: true, data }
}

export async function adaugaProfesorAction(input: {
  nume: string
  email: string
  parola: string
}): Promise<{ ok: true; email: string } | { ok: false; error: string }> {
  const gate = await requireAdmin()
  if (!gate.ok) return gate

  const nume = input.nume.trim()
  const email = input.email.trim().toLowerCase()
  const parola = input.parola

  if (!nume) return { ok: false, error: 'Numele e obligatoriu.' }
  if (!email.includes('@')) return { ok: false, error: 'Email invalid.' }
  if (parola.length < 8) return { ok: false, error: 'Parola trebuie să aibă minim 8 caractere.' }

  const admin = createAdminClient()

  if (await gasesteUtilizatorDupaEmail(admin, email)) {
    return { ok: false, error: 'Există deja un cont cu acest email.' }
  }

  const { data, error } = await admin.auth.admin.createUser({
    email,
    password: parola,
    email_confirm: true,
    app_metadata: { rol: 'profesor' },
    user_metadata: { nume },
  })

  if (error || !data.user) {
    return { ok: false, error: error?.message ?? 'Nu am putut crea contul.' }
  }

  const { error: pErr } = await admin.from('profile').insert({
    id: data.user.id,
    rol: 'profesor',
    cursant_id: null,
    nume_afisat: nume,
  })

  if (pErr) {
    await admin.auth.admin.deleteUser(data.user.id)
    return { ok: false, error: pErr.message }
  }

  return { ok: true, email }
}

/** Permisiunile utilizatorului curent (pentru ascunderea butoanelor în interfață). */
export async function permisiuniMeleAction(): Promise<
  { ok: true; rol: 'admin' | 'profesor'; permisiuni: PermisiuniProfesor } | { ok: false; error: string }
> {
  const gate = await requireStaff()
  if (!gate.ok) return gate
  if (gate.rol === 'scoala') return { ok: false, error: 'Acces interzis.' }
  if (gate.rol === 'admin') return { ok: true, rol: 'admin', permisiuni: PERMISIUNI_TOATE }
  const permisiuni = await incarcaPermisiuni(createAdminClient(), gate.userId)
  return { ok: true, rol: 'profesor', permisiuni }
}

export async function seteazaPermisiuniAction(
  profesorId: string,
  permisiuni: PermisiuniProfesor,
): Promise<{ ok: true } | { ok: false; error: string }> {
  const gate = await requireAdmin()
  if (!gate.ok) return gate
  if (!/^[0-9a-f-]{36}$/i.test(profesorId)) return { ok: false, error: 'Profesor invalid.' }
  const admin = createAdminClient()
  const { data: p } = await admin.from('profile').select('rol').eq('id', profesorId).maybeSingle()
  if (p?.rol !== 'profesor') return { ok: false, error: 'Profesorul nu a fost găsit.' }
  const { error } = await admin
    .from('profile')
    .update({ permisiuni: normalizeazaPermisiuni(permisiuni) })
    .eq('id', profesorId)
  if (error) {
    return {
      ok: false,
      error: /permisiuni/.test(error.message)
        ? 'Rulează migrarea SQL „permisiuni_profesor” în Supabase.'
        : error.message,
    }
  }
  return { ok: true }
}

/**
 * Șterge contul profesorului. Copiii rămân în școală, fără grupă.
 * Grupele lui se șterg. Legăturile profesor–copil dispar odată cu profilul.
 */
export async function stergeProfesorAction(
  profesorId: string,
): Promise<{ ok: true } | { ok: false; error: string }> {
  const gate = await requireAdmin()
  if (!gate.ok) return gate
  if (!/^[0-9a-f-]{36}$/i.test(profesorId)) return { ok: false, error: 'Profesor invalid.' }
  if (profesorId === gate.userId) return { ok: false, error: 'Nu poți șterge contul cu care ești logat.' }

  const admin = createAdminClient()
  const { data: p } = await admin.from('profile').select('rol').eq('id', profesorId).maybeSingle()
  if (p?.rol !== 'profesor') return { ok: false, error: 'Profesorul nu a fost găsit.' }

  const { data: grupe, error: gRead } = await admin.from('grupe').select('id').eq('profesor_id', profesorId)
  if (gRead) return { ok: false, error: gRead.message }
  const grupaIds = (grupe ?? []).map(g => g.id)
  if (grupaIds.length > 0) {
    const { error: cErr } = await admin.from('cursanti').update({ grupa_id: null }).in('grupa_id', grupaIds)
    if (cErr) return { ok: false, error: cErr.message }
    const { error: gErr } = await admin.from('grupe').delete().eq('profesor_id', profesorId)
    if (gErr) return { ok: false, error: gErr.message }
  }

  const { error } = await admin.auth.admin.deleteUser(profesorId)
  if (error) return { ok: false, error: error.message }
  return { ok: true }
}
