import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import {
  calculeazaPlanScoala,
  cardDatoriePlanDashboard,
  copilPoateDeschideLectii,
  lunaArePlataRestanta,
  numaraCopiiScolii,
  parintePoateVedeaProgres,
  pauzaPornesteLaScadenta,
  poatePunePauzaCursuri,
  profesorPoateBifaProgres,
  profesorPoateDeschideLectii,
  scoalaPoateInregistraPlataPlan,
  sumaPlataValida,
  trebuieInghetAutomat,
  type ScoalaPlanStare,
} from './planScoala.ts'

const atelier: ScoalaPlanStare = {
  id: 'focsani',
  nume: 'Code Maker Club Focsani',
  mod_facturare: 'atelier',
  plan_din: null,
  inghet_manual_luna: null,
  pauza_cursuri: false,
}

const plan: ScoalaPlanStare = {
  id: 'partener',
  nume: 'Școala parteneră',
  mod_facturare: 'plan',
  plan_din: '2026-12-01',
  inghet_manual_luna: null,
  pauza_cursuri: false,
}

describe('calcul plan școală', () => {
  it('2, 20 și 30 de copii plătesc minimul 300 + TVA', () => {
    for (const copii of [0, 2, 20, 30]) {
      assert.deepEqual(calculeazaPlanScoala(copii), { copii, net: 300, tva: 63, total: 363 })
    }
  })

  it('31 de copii trec peste minim', () => {
    assert.deepEqual(calculeazaPlanScoala(31), { copii: 31, net: 310, tva: 65.1, total: 375.1 })
  })

  it('40 de copii: 400 + 84 = 484', () => {
    assert.deepEqual(calculeazaPlanScoala(40), { copii: 40, net: 400, tva: 84, total: 484 })
  })

  it('numără activi și inactivi, nu copiii scoși din școală', () => {
    const copii = [
      { scoala_id: 'partener', activ: true },
      { scoala_id: 'partener', activ: false },
      { scoala_id: 'partener', activ: true },
      { scoala_id: null, activ: true },
      { scoala_id: 'focsani', activ: true },
    ]
    assert.equal(numaraCopiiScolii(copii, 'partener'), 3)
  })
})

describe('îngheț lunar', () => {
  it('pe 1 îngheață școala care era deja pe plan', () => {
    assert.equal(
      trebuieInghetAutomat({ scoala: plan, azi: '2027-01-01', lunaDejaInghetata: false }),
      true,
    )
  })

  it('nu îngheață a doua oară luna deja închisă', () => {
    assert.equal(
      trebuieInghetAutomat({ scoala: plan, azi: '2027-01-01', lunaDejaInghetata: true }),
      false,
    )
  })

  it('școala pusă pe plan pe 20 decembrie primește prima sumă pe 1 ale lunii următoare', () => {
    const noua = { ...plan, plan_din: '2026-12-20', inghet_manual_luna: null }
    assert.equal(
      trebuieInghetAutomat({ scoala: noua, azi: '2026-12-20', lunaDejaInghetata: false }),
      false,
    )
    assert.equal(
      trebuieInghetAutomat({ scoala: noua, azi: '2026-12-31', lunaDejaInghetata: false }),
      false,
    )
    assert.equal(
      trebuieInghetAutomat({ scoala: noua, azi: '2027-01-01', lunaDejaInghetata: false }),
      true,
    )
  })

  it('atelierul, inclusiv Focșani, nu se îngheață', () => {
    assert.equal(
      trebuieInghetAutomat({ scoala: atelier, azi: '2027-01-01', lunaDejaInghetata: false }),
      false,
    )
  })

  it('dacă înghețul de pe 1 a fost ratat, se face o dată mai târziu în lună', () => {
    assert.equal(
      trebuieInghetAutomat({ scoala: plan, azi: '2027-01-10', lunaDejaInghetata: false }),
      true,
    )
  })
})

describe('plată și pauză', () => {
  it('plata e pe totalul înghețat, fără rest parțial', () => {
    assert.equal(sumaPlataValida(363, 363), true)
    assert.equal(sumaPlataValida(300, 363), false)
    assert.equal(sumaPlataValida(363.01, 363), false)
  })

  it('școala nu înregistrează plata planului', () => {
    assert.equal(scoalaPoateInregistraPlataPlan(), false)
  })

  it('scadența singură nu pune pauza', () => {
    assert.equal(pauzaPornesteLaScadenta(), false)
    assert.equal(lunaArePlataRestanta([{ stare: 'scadenta' }]), true)
    assert.equal(plan.pauza_cursuri, false)
  })

  it('adminul poate pune pauză doar dacă școala pe plan nu a plătit', () => {
    assert.equal(poatePunePauzaCursuri({ scoala: plan, luni: [{ stare: 'scadenta' }] }).ok, true)
    assert.equal(poatePunePauzaCursuri({ scoala: plan, luni: [{ stare: 'platita' }] }).ok, false)
    assert.equal(poatePunePauzaCursuri({ scoala: atelier, luni: [{ stare: 'scadenta' }] }).ok, false)
  })

  it('în pauză profesorii școlii nu deschid lecții și nu bifează; Focșani rămâne liber', () => {
    const pauza = { ...plan, pauza_cursuri: true }
    assert.equal(profesorPoateDeschideLectii({ rol: 'profesor', scoala: pauza }), false)
    assert.equal(profesorPoateBifaProgres({ rol: 'profesor', scoala: pauza }), false)
    assert.equal(profesorPoateDeschideLectii({ rol: 'admin', scoala: pauza }), true)
    assert.equal(profesorPoateDeschideLectii({ rol: 'profesor', scoala: atelier }), true)
    assert.equal(
      profesorPoateDeschideLectii({ rol: 'profesor', scoala: { ...atelier, pauza_cursuri: true } }),
      true,
    )
  })

  it('în pauză copiii școlii nu deschid lecții; după plată accesul revine', () => {
    const pauza = { ...plan, pauza_cursuri: true }
    assert.equal(copilPoateDeschideLectii(pauza), false)
    assert.equal(copilPoateDeschideLectii(plan), true)
    assert.equal(copilPoateDeschideLectii(atelier), true)
  })

  it('părintele vede progresul deja făcut și în pauză', () => {
    assert.equal(parintePoateVedeaProgres(), true)
  })

  it('plata ridică pauza doar când nu mai e nicio lună scadentă', () => {
    assert.equal(lunaArePlataRestanta([{ stare: 'platita' }, { stare: 'scadenta' }]), true)
    assert.equal(lunaArePlataRestanta([{ stare: 'platita' }]), false)
  })
})

describe('card datorie pe dashboard-ul școlii', () => {
  it('atelierul, inclusiv Focșani, nu vede suma de plan', () => {
    assert.deepEqual(
      cardDatoriePlanDashboard({
        mod_facturare: 'atelier',
        prima_luna_asteapta_inghet: false,
        luna_curenta: null,
        luni: [],
      }),
      { fel: 'ascuns' },
    )
    assert.deepEqual(cardDatoriePlanDashboard(null), { fel: 'ascuns' })
  })

  it('până la prima sumă, cardul așteaptă 1 ale lunii următoare', () => {
    assert.deepEqual(
      cardDatoriePlanDashboard({
        mod_facturare: 'plan',
        prima_luna_asteapta_inghet: true,
        luna_curenta: null,
        luni: [],
      }),
      { fel: 'asteapta' },
    )
  })

  it('luna neplătită e scadentă, cu totalul datorat', () => {
    assert.deepEqual(
      cardDatoriePlanDashboard({
        mod_facturare: 'plan',
        prima_luna_asteapta_inghet: false,
        luna_curenta: { stare: 'scadenta', total: 363 },
        luni: [
          { stare: 'scadenta', total: 363 },
          { stare: 'platita', total: 363 },
        ],
      }),
      { fel: 'scadenta', total: 363 },
    )
  })

  it('după plata înregistrată de admin, cardul e plătit', () => {
    assert.deepEqual(
      cardDatoriePlanDashboard({
        mod_facturare: 'plan',
        prima_luna_asteapta_inghet: false,
        luna_curenta: { stare: 'platita', total: 363 },
        luni: [{ stare: 'platita', total: 363 }],
      }),
      { fel: 'platita', total: 363 },
    )
  })
})
