'use server'

import { createAdminClient } from '@/lib/supabase/admin'
import { createClient } from '@/lib/supabase/server'
import { isSupabaseConfigured } from '@/lib/supabase/env'
import { defaultModulPentruCurs } from '@/lib/curriculum'
import { lectii, module as moduleCurriculum } from '@/lib/mockData'
import { mesajSedinteEpuizate } from '@/lib/notificari'
import { trimiteEmailSedinteEpuizateReal } from '@/lib/emailResend'
import { calculeazaSoldCursant } from '@/lib/soldSedinte'
import { ziBucurestiISO } from '@/lib/ziBucuresti'
import { copilPoateDeschideLectii } from '@/lib/planScoala'
import { citesteScoalaPlanPentruCopil } from '@/lib/planScoalaDb'
import {
  alertaSedinteEpuizatePlan,
  soldAfisatPlan,
  trebuieConsumSedintaPlan,
} from '@/lib/planCopil'

function isUuid(id: string): boolean {
  return /^[0-9a-f-]{36}$/i.test(id)
}

type AccesOk = { ok: true; userId: string; client: ReturnType<typeof createAdminClient>; rol: string }
type AccesFail = { ok: false; error: string }

/** Acces staff (scriere) sau părinte/elev pe propriul cursant (citire). */
async function verificaAcces(
  cursantId: string,
  mode: 'read' | 'write' = 'write',
): Promise<AccesOk | AccesFail> {
  if (!isSupabaseConfigured()) return { ok: false, error: 'Supabase nu e configurat.' }
  if (!isUuid(cursantId)) return { ok: false, error: 'ID cursant invalid.' }

  const supabase = await createClient()
  const { data: auth } = await supabase.auth.getUser()
  if (!auth.user) return { ok: false, error: 'Neautentificat.' }

  const client = createAdminClient()

  const { data: profile } = await client
    .from('profile')
    .select('rol, cursant_id, scoala_id')
    .eq('id', auth.user.id)
    .maybeSingle()

  if (!profile) return { ok: false, error: 'Acces interzis.' }

  if (profile.rol === 'admin') {
    return { ok: true, userId: auth.user.id, client, rol: profile.rol }
  }

  if (profile.rol === 'profesor') {
    const { data: link } = await client
      .from('profesor_cursanti')
      .select('cursant_id')
      .eq('profesor_id', auth.user.id)
      .eq('cursant_id', cursantId)
      .maybeSingle()
    if (!link) return { ok: false, error: 'Nu ai acces la acest cursant.' }
    if (mode === 'write') {
      const citita = await citesteScoalaPlanPentruCopil(client, cursantId)
      if (!citita.ok) return { ok: false, error: 'Cursurile școlii sunt în pauză. Nu poți bifa progresul.' }
      if (!copilPoateDeschideLectii(citita.scoala)) {
        return { ok: false, error: 'Cursurile școlii sunt în pauză. Nu poți bifa progresul.' }
      }
    }
    return { ok: true, userId: auth.user.id, client, rol: profile.rol }
  }

  if (mode === 'read' && profile.rol === 'scoala') {
    if (!profile.scoala_id) return { ok: false, error: 'Nu ai acces la acest cursant.' }
    const { data: copil } = await client
      .from('cursanti')
      .select('scoala_id')
      .eq('id', cursantId)
      .maybeSingle()
    if (!copil || copil.scoala_id !== profile.scoala_id) {
      return { ok: false, error: 'Nu ai acces la acest cursant.' }
    }
    return { ok: true, userId: auth.user.id, client, rol: profile.rol }
  }

  if (mode === 'read' && profile.rol === 'parinte') {
    const { data: link } = await client
      .from('parinte_cursanti')
      .select('cursant_id')
      .eq('parinte_id', auth.user.id)
      .eq('cursant_id', cursantId)
      .maybeSingle()
    if (!link) return { ok: false, error: 'Nu ai acces la acest cursant.' }
    return { ok: true, userId: auth.user.id, client, rol: profile.rol }
  }

  if (mode === 'read' && profile.rol === 'elev' && profile.cursant_id === cursantId) {
    return { ok: true, userId: auth.user.id, client, rol: profile.rol }
  }

  return { ok: false, error: 'Acces interzis.' }
}

export type ProgresCursantData = {
  cursant: { id: string; prenume: string; nume: string } | null
  inscrieri: Array<{
    id: string
    cursant_id: string
    curs_id: string
    modul_activ_id: string | null
    activ: boolean
  }>
  progres: Array<{
    id: string
    cursant_id: string
    lectie_id: string
    bifat: boolean
    data_bifat: string | null
  }>
  abonament: {
    id: string
    tip: string
    sedinte_incluse: number
    sedinte_ramase: number
  } | null
  sedinte: Array<{
    id: string
    cursant_id: string
    abonament_id: string | null
    data: string
    prezent: boolean
    consuma_sedinta: boolean
    lectie_id: string | null
    nota: string | null
  }>
  /** Accesuri „Autodidact” (modul întreg, 30 de zile). Valabilitatea o decide clientul/UI pe dată. */
  autodidact: Array<{
    id: string
    modul_id: string
    curs_id: string
    data_start: string
    data_sfarsit: string
  }>
  /** Doar pentru școală: procent pe curs, fără id-uri de lecție. */
  procent_global?: number
  procente_cursuri?: Record<string, number>
  /** Copilul nu deschide lecțiile cât școala pe plan e în pauză. Părintele tot vede progresul. */
  pauza_scoala?: boolean
  /** Copilul e într-o școală pe plan: pachetul părintelui e opțional. */
  plan_scoala?: boolean
}

function procenteCursuri(
  inscrieri: Array<{ curs_id: string; activ: boolean }>,
  progres: Array<{ lectie_id: string; bifat: boolean }>,
): { procent_global: number; procente_cursuri: Record<string, number> } {
  const bifate = new Set(progres.filter(p => p.bifat).map(p => p.lectie_id))
  const moduleDupaCurs = new Map<string, string[]>()
  for (const m of moduleCurriculum) {
    const lista = moduleDupaCurs.get(m.curs_id) ?? []
    lista.push(m.id)
    moduleDupaCurs.set(m.curs_id, lista)
  }

  const procente_cursuri: Record<string, number> = {}
  let total = 0
  let parcurse = 0
  for (const inscriere of inscrieri.filter(i => i.activ)) {
    const moduleIds = new Set(moduleDupaCurs.get(inscriere.curs_id) ?? [])
    const lectiiCurs = lectii.filter(l => moduleIds.has(l.modul_id))
    const facute = lectiiCurs.filter(l => bifate.has(l.id)).length
    procente_cursuri[inscriere.curs_id] =
      lectiiCurs.length > 0 ? Math.round((facute / lectiiCurs.length) * 100) : 0
    total += lectiiCurs.length
    parcurse += facute
  }

  return {
    procent_global: total > 0 ? Math.round((parcurse / total) * 100) : 0,
    procente_cursuri,
  }
}

export async function getProgresCursantAction(
  cursantId: string,
): Promise<{ ok: true; data: ProgresCursantData } | { ok: false; error: string }> {
  const acces = await verificaAcces(cursantId, 'read')
  if (!acces.ok) return acces
  const { client } = acces

  const [{ data: cursant }, { data: inscrieri }, { data: progres }, { data: abonamente }, { data: sedinte }] =
    await Promise.all([
      client.from('cursanti').select('id, prenume, nume').eq('id', cursantId).maybeSingle(),
      client.from('inscrieri').select('id, cursant_id, curs_id, modul_activ_id, activ').eq('cursant_id', cursantId),
      client.from('progres').select('id, cursant_id, lectie_id, bifat, data_bifat').eq('cursant_id', cursantId),
      client
        .from('abonamente')
        .select('id, tip, sedinte_incluse, activ, cursant_id')
        .eq('cursant_id', cursantId),
      client
        .from('sedinte')
        .select('id, cursant_id, abonament_id, data, prezent, consuma_sedinta, lectie_id, nota')
        .eq('cursant_id', cursantId)
        .order('data', { ascending: false }),
    ])

  // Școala nu vede Autodidact. Tabel lipsă (migrare nerulată) → fără accesuri.
  let autodidactRows: ProgresCursantData['autodidact'] = []
  if (acces.rol !== 'scoala') {
    const { data } = await client
      .from('acces_autodidact')
      .select('id, modul_id, curs_id, data_start, data_sfarsit')
      .eq('cursant_id', cursantId)
      .order('data_sfarsit', { ascending: false })
    autodidactRows = data ?? []
  }

  const cititaScoala = await citesteScoalaPlanPentruCopil(client, cursantId)
  const scoalaCopil = cititaScoala.ok ? cititaScoala.scoala : null
  const planScoala = Boolean(scoalaCopil && scoalaCopil.mod_facturare === 'plan')

  let ab: ProgresCursantData['abonament'] = null
  const aboActiv = (abonamente ?? []).find(a => a.activ) ?? null
  const areConsum = (sedinte ?? []).some(s => s.consuma_sedinta)
  if ((abonamente ?? []).length > 0 || areConsum) {
    const sold = calculeazaSoldCursant(cursantId, abonamente ?? [], sedinte ?? [])
    const oarecare = (abonamente ?? [])[0]
    ab = {
      id: aboActiv?.id ?? oarecare?.id ?? '',
      tip: aboActiv?.tip ?? oarecare?.tip ?? 'lunar',
      sedinte_incluse: sold.sedintePlate,
      sedinte_ramase: soldAfisatPlan({ scoala: scoalaCopil, sold: sold.sold }) ?? sold.sold,
    }
  }

  const esteScoala = acces.rol === 'scoala'
  const procente = esteScoala ? procenteCursuri(inscrieri ?? [], progres ?? []) : null
  const pauzaScoala =
    (acces.rol === 'elev' || acces.rol === 'parinte' || acces.rol === 'profesor') &&
    (!cititaScoala.ok || !copilPoateDeschideLectii(scoalaCopil))

  return {
    ok: true,
    data: {
      cursant: cursant ?? null,
      inscrieri: inscrieri ?? [],
      progres: esteScoala ? [] : (progres ?? []),
      abonament: ab,
      sedinte: esteScoala ? [] : (sedinte ?? []),
      autodidact: autodidactRows,
      ...(procente ?? {}),
      pauza_scoala: pauzaScoala,
      plan_scoala: planScoala,
    },
  }
}

export async function toggleInscriereCursAction(
  cursantId: string,
  cursId: string,
): Promise<{ ok: true; inscris: boolean } | { ok: false; error: string }> {
  const acces = await verificaAcces(cursantId, 'write')
  if (!acces.ok) return acces
  const { client } = acces

  const { data: existing } = await client
    .from('inscrieri')
    .select('id, activ')
    .eq('cursant_id', cursantId)
    .eq('curs_id', cursId)
    .maybeSingle()

  if (existing) {
    const { error } = await client
      .from('inscrieri')
      .update({ activ: !existing.activ })
      .eq('id', existing.id)
    if (error) return { ok: false, error: error.message }
    return { ok: true, inscris: !existing.activ }
  }

  const { error } = await client.from('inscrieri').insert({
    cursant_id: cursantId,
    curs_id: cursId,
    modul_activ_id: defaultModulPentruCurs(cursId),
    activ: true,
  })
  if (error) return { ok: false, error: error.message }
  return { ok: true, inscris: true }
}

export async function setModulActivAction(
  cursantId: string,
  inscriereId: string,
  modulId: string,
): Promise<{ ok: true } | { ok: false; error: string }> {
  const acces = await verificaAcces(cursantId, 'write')
  if (!acces.ok) return acces
  const { client } = acces

  const { error } = await client
    .from('inscrieri')
    .update({ modul_activ_id: modulId })
    .eq('id', inscriereId)
    .eq('cursant_id', cursantId)
  if (error) return { ok: false, error: error.message }
  return { ok: true }
}

export type BifareResult = {
  ok: boolean
  error?: string
  bifat: boolean
  consumNou: boolean
  sedinteRamase: number | null
  alertaSold: boolean
  emailTrimis: boolean
  whatsappMesaj: string | null
}

/** Bifează / debifează o lecție pentru un cursant real din Supabase (unlock + consum ședință). */
export async function bifareLectieAction(cursantId: string, lectieId: string): Promise<BifareResult> {
  const empty = (extra: Partial<BifareResult> = {}): BifareResult => ({
    ok: false,
    bifat: false,
    consumNou: false,
    sedinteRamase: null,
    alertaSold: false,
    emailTrimis: false,
    whatsappMesaj: null,
    ...extra,
  })

  const acces = await verificaAcces(cursantId, 'write')
  if (!acces.ok) return empty({ error: acces.error })
  const { client, userId } = acces

  const lectie = lectii.find(l => l.id === lectieId)
  if (!lectie) return empty({ error: 'Lecție inexistentă.' })

  const { data: cursant } = await client
    .from('cursanti')
    .select('id, prenume, email_parinte')
    .eq('id', cursantId)
    .maybeSingle()
  if (!cursant) return empty({ error: 'Cursant inexistent.' })

  const cititaScoala = await citesteScoalaPlanPentruCopil(client, cursantId)
  if (!cititaScoala.ok) return empty({ error: 'Cursurile școlii sunt în pauză. Nu poți bifa progresul.' })
  const scoalaCopil = cititaScoala.scoala

  const { data: existing } = await client
    .from('progres')
    .select('id, bifat, sedinta_id, consum_sedinta_aplicat')
    .eq('cursant_id', cursantId)
    .eq('lectie_id', lectieId)
    .maybeSingle()

  const currentlyBifat = existing?.bifat ?? false

  const { data: abonament } = await client
    .from('abonamente')
    .select('id, sedinte_incluse')
    .eq('cursant_id', cursantId)
    .eq('activ', true)
    .maybeSingle()

  const soldCursantFn = async (): Promise<number | null> => {
    const [{ data: toateAbo }, { data: toateSedinte }] = await Promise.all([
      client
        .from('abonamente')
        .select('id, cursant_id, sedinte_incluse, activ')
        .eq('cursant_id', cursantId),
      client
        .from('sedinte')
        .select('cursant_id, abonament_id, consuma_sedinta')
        .eq('cursant_id', cursantId)
        .eq('consuma_sedinta', true),
    ])
    if (!(toateAbo ?? []).length && !(toateSedinte ?? []).length) return null
    const sold = calculeazaSoldCursant(cursantId, toateAbo ?? [], toateSedinte ?? []).sold
    return soldAfisatPlan({ scoala: scoalaCopil, sold })
  }

  if (currentlyBifat) {
    if (existing) {
      await client.from('progres').update({ bifat: false, data_bifat: null }).eq('id', existing.id)
    }
    return {
      ok: true,
      bifat: false,
      consumNou: false,
      sedinteRamase: await soldCursantFn(),
      alertaSold: false,
      emailTrimis: false,
      whatsappMesaj: null,
    }
  }

  const { data: inscriereOk } = await client
    .from('inscrieri')
    .select('id')
    .eq('cursant_id', cursantId)
    .eq('activ', true)
    .eq('modul_activ_id', lectie.modul_id)
    .maybeSingle()

  if (!inscriereOk) return empty({ error: 'Lecția nu e din modulul asociat cursantului.' })

  let consumNou = false
  let sedintaId: string | null = existing?.sedinta_id ?? null
  let ramase: number | null = null
  let alertaSold = false
  let emailTrimis = false
  let whatsappMesaj: string | null = null

  const dejaConsumat = existing?.consum_sedinta_aplicat === true

  {
    const azi = ziBucurestiISO()

    if (dejaConsumat) {
      consumNou = false
    } else {
      // Prima bifă din zi (Europe/Bucharest) scade o ședință; orice altă bifă în aceeași zi, la orice curs, nu mai scade
      const { data: existentAzi } = await client
        .from('sedinte')
        .select('id')
        .eq('cursant_id', cursantId)
        .eq('data', azi)
        .eq('consuma_sedinta', true)
        .limit(1)
        .maybeSingle()

      if (existentAzi) {
        sedintaId = existentAzi.id
        consumNou = false
      } else if (
        !trebuieConsumSedintaPlan({
          scoala: scoalaCopil,
          soldInainte: await soldCursantFn(),
        })
      ) {
        consumNou = false
      } else {
        // Consumul se înregistrează MEREU (chiar fără abonament activ → sold negativ)
        const { data: noua, error: sedErr } = await client
          .from('sedinte')
          .insert({
            cursant_id: cursantId,
            abonament_id: abonament?.id ?? null,
            data: azi,
            prezent: true,
            consuma_sedinta: true,
            lectie_id: lectieId,
            creat_de: userId,
          })
          .select('id')
          .single()
        if (sedErr?.code === '23505') {
          // Cursă: o altă cerere a consumat deja ședința de azi (index unic)
          const { data: concurenta } = await client
            .from('sedinte')
            .select('id')
            .eq('cursant_id', cursantId)
            .eq('data', azi)
            .eq('consuma_sedinta', true)
            .limit(1)
            .maybeSingle()
          if (!concurenta) {
            return empty({ error: 'Nu am putut scădea ședința. Încearcă din nou.' })
          }
          sedintaId = concurenta.id
          consumNou = false
        } else if (sedErr || !noua) {
          return empty({
            error: `Nu am putut scădea ședința: ${sedErr?.message ?? 'eroare necunoscută'}. Lecția nu a fost bifată.`,
          })
        } else {
          sedintaId = noua.id
          consumNou = true
        }
      }
    }

    ramase = await soldCursantFn()
    alertaSold = alertaSedinteEpuizatePlan({ scoala: scoalaCopil, sold: ramase })

    if (alertaSold && consumNou) {
      whatsappMesaj = mesajSedinteEpuizate(cursant.prenume, ramase)
      const startZi = `${azi}T00:00:00`
      const { data: dejaAzi } = await client
        .from('notificari_email')
        .select('id')
        .eq('cursant_id', cursantId)
        .eq('tip', 'sedinte_epuizate')
        .gte('trimis_la', startZi)
        .maybeSingle()
      if (!dejaAzi) {
        const rez = await trimiteEmailSedinteEpuizateReal({
          emailParinte: cursant.email_parinte,
          prenumeCopil: cursant.prenume,
          sold: ramase,
        })
        if (rez.ok) {
          // Înregistrăm doar emailurile trimise efectiv (altfel se reîncearcă la următoarea bifare)
          await client.from('notificari_email').insert({
            cursant_id: cursantId,
            tip: 'sedinte_epuizate',
            email_catre: cursant.email_parinte,
            sedinte_ramase: ramase ?? 0,
          })
          emailTrimis = true
        } else {
          console.warn('[email] ședințe epuizate netrimis:', rez.error)
        }
      }
    } else if (alertaSold) {
      whatsappMesaj = mesajSedinteEpuizate(cursant.prenume, ramase)
    }
  }

  if (existing) {
    await client
      .from('progres')
      .update({
        bifat: true,
        data_bifat: new Date().toISOString(),
        sedinta_id: sedintaId,
        consum_sedinta_aplicat: dejaConsumat || consumNou,
        bifat_de: userId,
      })
      .eq('id', existing.id)
  } else {
    await client.from('progres').insert({
      cursant_id: cursantId,
      lectie_id: lectieId,
      bifat: true,
      data_bifat: new Date().toISOString(),
      sedinta_id: sedintaId,
      consum_sedinta_aplicat: dejaConsumat || consumNou,
      bifat_de: userId,
    })
  }

  return { ok: true, bifat: true, consumNou, sedinteRamase: ramase, alertaSold, emailTrimis, whatsappMesaj }
}
