import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import {
  alertaSedinteEpuizatePlan,
  copilPePlanScoala,
  soldAfisatPlan,
  soldBlocheazaLectiiCopil,
  trebuieConsumSedintaPlan,
} from './planCopil.ts'
import type { ScoalaPlanStare } from './planScoala.ts'

const plan: ScoalaPlanStare = {
  id: 'partener',
  mod_facturare: 'plan',
  plan_din: '2026-12-01',
  inghet_manual_luna: null,
  pauza_cursuri: false,
}

const atelier: ScoalaPlanStare = {
  ...plan,
  id: 'focsani',
  mod_facturare: 'atelier',
}

describe('sold pe plan de școală', () => {
  it('copilul de plan nu e blocat de sold și nu primește alerta de pachet', () => {
    assert.equal(copilPePlanScoala(plan), true)
    assert.equal(soldBlocheazaLectiiCopil({ sold: -3, scoala: plan }), false)
    assert.equal(alertaSedinteEpuizatePlan({ scoala: plan, sold: -1 }), false)
    assert.equal(soldAfisatPlan({ scoala: plan, sold: -2 }), 0)
  })

  it('pachetul opțional se consumă doar cât timp mai sunt ședințe plătite', () => {
    assert.equal(trebuieConsumSedintaPlan({ scoala: plan, soldInainte: 2 }), true)
    assert.equal(trebuieConsumSedintaPlan({ scoala: plan, soldInainte: 0 }), false)
    assert.equal(trebuieConsumSedintaPlan({ scoala: plan, soldInainte: null }), false)
  })

  it('atelierul, inclusiv Focșani, păstrează soldul negativ și blocarea', () => {
    assert.equal(soldBlocheazaLectiiCopil({ sold: -1, scoala: atelier }), true)
    assert.equal(alertaSedinteEpuizatePlan({ scoala: atelier, sold: 0 }), true)
    assert.equal(trebuieConsumSedintaPlan({ scoala: atelier, soldInainte: null }), true)
    assert.equal(soldAfisatPlan({ scoala: atelier, sold: -2 }), -2)
  })
})
