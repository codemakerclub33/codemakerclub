/** Date demo locale pentru școli, când Supabase nu e configurat. Nu se folosesc în producție. */

import type { DetaliuScoala } from '@/app/actions/scoli'
import type { PlanScoalaEcran } from '@/app/actions/planScoala'
import type { LunaPlan, ModFacturare } from '@/lib/planScoala'

export const DEMO_SCOALA_ID = '11111111-1111-4111-8111-111111111111'
const KEY = 'ckp-demo-scoala-v1'
const PLAN_KEY = 'ckp-demo-plan-scoala-v1'

type DemoPlanStore = {
  mod_facturare: ModFacturare
  prima_luna_asteapta_inghet: boolean
  luni: LunaPlan[]
}

export type DemoScoalaStore = {
  detaliu: DetaliuScoala
  contEmail: string | null
  contParola: string | null
}

function seed(): DemoScoalaStore {
  return {
    contEmail: null,
    contParola: null,
    detaliu: {
      id: DEMO_SCOALA_ID,
      nume: 'Școala Gimnazială Nr. 3',
      profesori: [
        { id: 'p1', nume: 'Ana Ionescu', grupe: 1, copii: 3 },
        { id: 'p2', nume: 'Mihai Popa', grupe: 1, copii: 2 },
      ],
      profesoriLiberi: [{ id: 'p3', nume: 'Elena Dumitru' }],
      grupe: [
        {
          id: 'g1',
          nume: 'Grupa A · marți',
          profesor_id: 'p1',
          profesor: 'Ana Ionescu',
          copii: [
            { id: 'c1', nume: 'Maria Stan', ramase: 3 },
            { id: 'c2', nume: 'Andrei Radu', ramase: 1 },
            { id: 'c3', nume: 'Ioana Marin', ramase: 0 },
          ],
        },
        {
          id: 'g2',
          nume: 'Grupa B · joi',
          profesor_id: 'p2',
          profesor: 'Mihai Popa',
          copii: [
            { id: 'c4', nume: 'David Enache', ramase: 4 },
            { id: 'c5', nume: 'Sara Pavel', ramase: 2 },
          ],
        },
      ],
      faraGrupa: [{ id: 'c6', nume: 'Luca Dobre', profesor: 'Ana Ionescu', ramase: 2 }],
      copiiAtelier: [{ id: 'c7', nume: 'Vlad Georgescu' }],
      plati: [
        {
          id: 'pay1',
          cursant_id: 'c1',
          profesor_id: 'p1',
          suma: 300,
          data_plata: '2026-12-03',
          metoda: 'transfer',
          nota: null,
          prenume: 'Maria',
          nume: 'Stan',
        },
        {
          id: 'pay2',
          cursant_id: 'c2',
          profesor_id: 'p1',
          suma: 300,
          data_plata: '2026-12-05',
          metoda: 'cash',
          nota: null,
          prenume: 'Andrei',
          nume: 'Radu',
        },
        {
          id: 'pay3',
          cursant_id: 'c4',
          profesor_id: 'p2',
          suma: 600,
          data_plata: '2026-12-08',
          metoda: 'card',
          nota: null,
          prenume: 'David',
          nume: 'Enache',
        },
        {
          id: 'pay-auto',
          cursant_id: 'c1',
          profesor_id: 'p1',
          suma: 200,
          data_plata: '2026-12-10',
          metoda: 'card',
          nota: 'taxă modul',
          prenume: 'Maria',
          nume: 'Stan',
        },
      ],
      contScoala: null,
    },
  }
}

export function getDemoScoala(): DemoScoalaStore {
  if (typeof window === 'undefined') return seed()
  try {
    const raw = localStorage.getItem(KEY)
    if (raw) return JSON.parse(raw) as DemoScoalaStore
  } catch {
    /* ignore */
  }
  const s = seed()
  localStorage.setItem(KEY, JSON.stringify(s))
  return s
}

export function saveDemoScoala(store: DemoScoalaStore) {
  if (typeof window === 'undefined') return
  localStorage.setItem(KEY, JSON.stringify(store))
}

/** Plăți Autodidact din demo, legate după id, nu după notă. */
export function idsPlatiAutodidactDemo(): Set<string> {
  return new Set(['pay-auto'])
}

export function copiiDemoScoala(): Array<{
  id: string
  nume: string
  prenume: string
  email_parinte: string
  telefon_parinte: string | null
  data_inscriere: string
  activ: boolean
}> {
  const d = getDemoScoala().detaliu
  const toti = [
    ...d.grupe.flatMap(g => g.copii),
    ...d.faraGrupa.map(c => ({ id: c.id, nume: c.nume, ramase: c.ramase })),
  ]
  return toti.map(c => {
    const [prenume, ...rest] = c.nume.split(' ')
    return {
      id: c.id,
      prenume: prenume || c.nume,
      nume: rest.join(' ') || '',
      email_parinte: `${c.id}@demo.scoala`,
      telefon_parinte: null,
      data_inscriere: '2026-09-01',
      activ: true,
    }
  })
}

export function creeazaContDemoScoala(email: string, parola: string): { ok: true } | { ok: false; error: string } {
  const s = getDemoScoala()
  if (s.contEmail) return { ok: false, error: 'Școala are deja un cont.' }
  s.contEmail = email
  s.contParola = parola
  s.detaliu.contScoala = { email }
  saveDemoScoala(s)
  try {
    const raw = localStorage.getItem('ckp-auth-creds-v2')
    const creds = raw ? JSON.parse(raw) : { email: [], elev: [] }
    creds.email = (creds.email ?? []).filter((e: { email: string }) => e.email.toLowerCase() !== email.toLowerCase())
    creds.email.push({
      tip: 'scoala',
      email,
      parola,
      nume: s.detaliu.nume,
      cursant_ids: [],
    })
    localStorage.setItem('ckp-auth-creds-v2', JSON.stringify(creds))
  } catch {
    /* ignore */
  }
  return { ok: true }
}

export function reseteazaParolaDemoScoala(parola: string) {
  const s = getDemoScoala()
  s.contParola = parola
  saveDemoScoala(s)
  if (!s.contEmail) return
  try {
    const raw = localStorage.getItem('ckp-auth-creds-v2')
    if (!raw) return
    const creds = JSON.parse(raw) as { email: Array<{ email: string; parola: string }> }
    const cont = creds.email.find(e => e.email.toLowerCase() === s.contEmail!.toLowerCase())
    if (cont) {
      cont.parola = parola
      localStorage.setItem('ckp-auth-creds-v2', JSON.stringify(creds))
    }
  } catch {
    /* ignore */
  }
}

/** Plan demo: implicit atelier, deci Dashboard-ul nu arată suma de plan. */
export function getDemoPlanScoala(): PlanScoalaEcran | null {
  if (typeof window === 'undefined') return null
  try {
    const raw = localStorage.getItem(PLAN_KEY)
    if (!raw) return null
    const plan = JSON.parse(raw) as DemoPlanStore
    if (plan.mod_facturare !== 'plan') return null
    const luni = Array.isArray(plan.luni) ? plan.luni : []
    return {
      scoalaId: DEMO_SCOALA_ID,
      nume: getDemoScoala().detaliu.nume,
      mod_facturare: 'plan',
      pauza_cursuri: false,
      luna_curenta: luni[0] ?? null,
      luni,
      prima_luna_asteapta_inghet: Boolean(plan.prima_luna_asteapta_inghet) || luni.length === 0,
    }
  } catch {
    return null
  }
}

export function mutaCopilDemo(copilId: string, grupaId: string) {
  const s = getDemoScoala()
  const d = s.detaliu
  let copil: { id: string; nume: string; ramase: number | null } | null = null
  d.faraGrupa = d.faraGrupa.filter(c => {
    if (c.id === copilId) {
      copil = { id: c.id, nume: c.nume, ramase: c.ramase }
      return false
    }
    return true
  })
  for (const g of d.grupe) {
    const gasit = g.copii.find(c => c.id === copilId)
    if (gasit) {
      copil = gasit
      g.copii = g.copii.filter(c => c.id !== copilId)
    }
  }
  const tinta = d.grupe.find(g => g.id === grupaId)
  if (copil && tinta) tinta.copii.push(copil)
  saveDemoScoala(s)
  return d
}
