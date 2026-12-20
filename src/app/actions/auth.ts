'use server'

import { esteBlocat, inregistreaza, ipClient, reseteaza } from '@/lib/rateLimit'
import { esteBlocatDb, inregistreazaDb, reseteazaDb } from '@/lib/rateLimitDb'
import { genereazaSecretAuthElev, pinEgal } from '@/lib/authHelpers'
import { gasesteUtilizatorDupaEmail } from '@/lib/supabase/authUsers'
import { createClient } from '@/lib/supabase/server'
import { createAdminClient } from '@/lib/supabase/admin'
import {
  elevAuthEmail,
  elevAuthPassword,
  isSupabaseAdminConfigured,
  isSupabaseConfigured,
} from '@/lib/supabase/env'
import type { RolDb } from '@/lib/supabase/types'

export type AuthSessionPayload =
  | { rol: 'admin'; email: string; nume: string; userId: string }
  | {
      rol: 'profesor'
      email: string
      nume: string
      userId: string
      cursant_ids: string[]
    }
  | {
      rol: 'scoala'
      email: string
      nume: string
      userId: string
      scoala_id: string
    }
  | {
      rol: 'parinte'
      email: string
      nume: string
      userId: string
      cursant_ids: string[]
    }
  | {
      rol: 'elev'
      username: string
      cursant_id: string
      prenume: string
      nume: string
      userId: string
    }

export type AuthActionResult =
  | { ok: true; session: AuthSessionPayload }
  | { ok: false; error: string }

async function buildSession(userId: string): Promise<AuthActionResult> {
  const admin = isSupabaseAdminConfigured() ? createAdminClient() : null
  const supabase = await createClient()

  const client = admin ?? supabase
  const { data: profile, error } = await client
    .from('profile')
    .select('id, rol, cursant_id, nume_afisat, scoala_id')
    .eq('id', userId)
    .maybeSingle()

  if (error || !profile) {
    return { ok: false, error: 'Profil lipsă. Contactează administratorul.' }
  }

  const { data: authUser } = admin
    ? await admin.auth.admin.getUserById(userId)
    : await supabase.auth.getUser()

  const email = authUser?.user?.email ?? ''
  const rol = profile.rol as RolDb

  if (rol === 'admin') {
    return {
      ok: true,
      session: {
        rol: 'admin',
        email,
        nume: profile.nume_afisat || email,
        userId,
      },
    }
  }

  if (rol === 'profesor') {
    const { data: links, error: linkErr } = await client
      .from('profesor_cursanti')
      .select('cursant_id')
      .eq('profesor_id', userId)
    // Dacă migrația nu e rulatǎ încă, nu blocăm login-ul
    if (linkErr) {
      console.warn('[auth] profesor_cursanti:', linkErr.message)
    }
    return {
      ok: true,
      session: {
        rol: 'profesor',
        email,
        nume: profile.nume_afisat || email,
        userId,
        cursant_ids: linkErr ? [] : (links ?? []).map(l => l.cursant_id),
      },
    }
  }

  if (rol === 'scoala') {
    if (!profile.scoala_id) {
      return { ok: false, error: 'Contul de școală nu e legat de o școală.' }
    }
    return {
      ok: true,
      session: {
        rol: 'scoala',
        email,
        nume: profile.nume_afisat || email,
        userId,
        scoala_id: profile.scoala_id,
      },
    }
  }

  if (rol === 'parinte') {
    const { data: links } = await client
      .from('parinte_cursanti')
      .select('cursant_id')
      .eq('parinte_id', userId)
    return {
      ok: true,
      session: {
        rol: 'parinte',
        email,
        nume: profile.nume_afisat || `Părinte`,
        userId,
        cursant_ids: (links ?? []).map(l => l.cursant_id),
      },
    }
  }

  if (rol === 'elev' && profile.cursant_id) {
    const { data: cursant } = await client
      .from('cursanti')
      .select('id, prenume, nume, username, activ')
      .eq('id', profile.cursant_id)
      .maybeSingle()

    if (!cursant || !cursant.activ) {
      return { ok: false, error: 'Cont elev inactiv sau inexistent.' }
    }

    return {
      ok: true,
      session: {
        rol: 'elev',
        username: cursant.username,
        cursant_id: cursant.id,
        prenume: cursant.prenume,
        nume: cursant.nume,
        userId,
      },
    }
  }

  return { ok: false, error: 'Rol necunoscut.' }
}

const FEREASTRA_LOGIN = 15 * 60 * 1000
const EROARE_PREA_MULTE = 'Prea multe încercări. Așteaptă 15 minute și încearcă din nou.'

export async function loginEmailAction(
  email: string,
  parola: string,
): Promise<AuthActionResult> {
  if (!isSupabaseConfigured()) {
    return { ok: false, error: 'Supabase nu e configurat.' }
  }

  const ip = await ipClient()
  const cheieIp = `login-ip:${ip}`
  const cheieCont = `login-email:${email.trim().toLowerCase()}`
  if (esteBlocat(cheieIp, 20, FEREASTRA_LOGIN) || esteBlocat(cheieCont, 8, FEREASTRA_LOGIN)) {
    return { ok: false, error: EROARE_PREA_MULTE }
  }

  const supabase = await createClient()
  const { data, error } = await supabase.auth.signInWithPassword({
    email: email.trim().toLowerCase(),
    password: parola,
  })

  if (error || !data.user) {
    inregistreaza(cheieIp, FEREASTRA_LOGIN)
    inregistreaza(cheieCont, FEREASTRA_LOGIN)
    return { ok: false, error: 'Email sau parolă greșită.' }
  }
  reseteaza(cheieCont)

  return buildSession(data.user.id)
}

export async function loginElevAction(
  username: string,
  pin: string,
): Promise<AuthActionResult> {
  if (!isSupabaseConfigured()) {
    return { ok: false, error: 'Supabase nu e configurat.' }
  }

  const u = username.trim().toLowerCase()
  if (!u || !/^\d{4,6}$/.test(pin.trim())) {
    return { ok: false, error: 'Username sau PIN greșit.' }
  }

  const ip = await ipClient()
  const cheieIp = `login-ip:${ip}`
  const cheieCont = `login-elev:${u}`
  // Un PIN are doar 10.000 de combinații: limită strânsă pe cont (5 greșeli / 15 min).
  if (esteBlocat(cheieIp, 20, FEREASTRA_LOGIN) || esteBlocat(cheieCont, 5, FEREASTRA_LOGIN)) {
    return { ok: false, error: EROARE_PREA_MULTE }
  }

  const admin = isSupabaseAdminConfigured() ? createAdminClient() : null
  if (admin) {
    if (
      (await esteBlocatDb(admin, cheieIp, 20, FEREASTRA_LOGIN)) ||
      (await esteBlocatDb(admin, cheieCont, 5, FEREASTRA_LOGIN))
    ) {
      return { ok: false, error: EROARE_PREA_MULTE }
    }
  }

  const pinCurat = pin.trim()
  let parolaAuth = elevAuthPassword(pinCurat)

  if (admin) {
    const { data: cursant } = await admin.from('cursanti').select('id, username, activ').eq('username', u).maybeSingle()
    if (!cursant || !cursant.activ) {
      inregistreaza(cheieIp, FEREASTRA_LOGIN)
      inregistreaza(cheieCont, FEREASTRA_LOGIN)
      await inregistreazaDb(admin, cheieIp, FEREASTRA_LOGIN)
      await inregistreazaDb(admin, cheieCont, FEREASTRA_LOGIN)
      return { ok: false, error: 'Username sau PIN greșit.' }
    }

    const { data: pinCitit, error: pinErr } = await admin
      .from('cursanti_pin')
      .select('pin, auth_parola')
      .eq('cursant_id', cursant.id)
      .maybeSingle()
    let pinRow = pinCitit
    if (pinErr && /auth_parola/i.test(pinErr.message)) {
      const fallback = await admin.from('cursanti_pin').select('pin').eq('cursant_id', cursant.id).maybeSingle()
      pinRow = fallback.data ? { pin: fallback.data.pin, auth_parola: null } : null
    }

    if (pinRow?.pin && !pinEgal(pinRow.pin, pinCurat)) {
      inregistreaza(cheieIp, FEREASTRA_LOGIN)
      inregistreaza(cheieCont, FEREASTRA_LOGIN)
      await inregistreazaDb(admin, cheieIp, FEREASTRA_LOGIN)
      await inregistreazaDb(admin, cheieCont, FEREASTRA_LOGIN)
      // Închide ghicirea directă pe Auth: parola nu mai e derivată din PIN.
      if (!pinRow.auth_parola) {
        const elevUser = await gasesteUtilizatorDupaEmail(admin, elevAuthEmail(u))
        if (elevUser) {
          const secret = genereazaSecretAuthElev()
          await admin.auth.admin.updateUserById(elevUser.id, { password: secret })
          await admin.from('cursanti_pin').update({ auth_parola: secret }).eq('cursant_id', cursant.id)
        }
      }
      return { ok: false, error: 'Username sau PIN greșit.' }
    }

    if (pinRow?.auth_parola) {
      parolaAuth = pinRow.auth_parola
    } else if (pinRow?.pin && pinEgal(pinRow.pin, pinCurat)) {
      const elevUser = await gasesteUtilizatorDupaEmail(admin, elevAuthEmail(u))
      if (elevUser) {
        const secret = genereazaSecretAuthElev()
        const { error: rotErr } = await admin.auth.admin.updateUserById(elevUser.id, { password: secret })
        if (!rotErr) {
          await admin.from('cursanti_pin').update({ auth_parola: secret }).eq('cursant_id', cursant.id)
          parolaAuth = secret
        }
      }
    }
  }

  const supabase = await createClient()
  const { data, error } = await supabase.auth.signInWithPassword({
    email: elevAuthEmail(u),
    password: parolaAuth,
  })

  if (error || !data.user) {
    inregistreaza(cheieIp, FEREASTRA_LOGIN)
    inregistreaza(cheieCont, FEREASTRA_LOGIN)
    if (admin) {
      await inregistreazaDb(admin, cheieIp, FEREASTRA_LOGIN)
      await inregistreazaDb(admin, cheieCont, FEREASTRA_LOGIN)
    }
    return { ok: false, error: 'Username sau PIN greșit.' }
  }
  reseteaza(cheieCont)
  if (admin) await reseteazaDb(admin, cheieCont)

  return buildSession(data.user.id)
}

export async function logoutAction(): Promise<void> {
  if (!isSupabaseConfigured()) return
  const supabase = await createClient()
  await supabase.auth.signOut()
}

export async function getAuthSessionAction(): Promise<AuthSessionPayload | null> {
  if (!isSupabaseConfigured()) return null
  const supabase = await createClient()
  const { data } = await supabase.auth.getUser()
  if (!data.user) return null
  const r = await buildSession(data.user.id)
  return r.ok ? r.session : null
}
