import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { copilEsteInPauza, pauzaSeRidicaDupaPlata, profesorBlocatDePauzaCopiilor } from './pauzaCopil.ts'
import type { ScoalaPlanStare } from './planScoala.ts'

const planPauza: ScoalaPlanStare = {
  id: 'partener',
  mod_facturare: 'plan',
  plan_din: '2026-12-01',
  inghet_manual_luna: null,
  pauza_cursuri: true,
}

const atelier: ScoalaPlanStare = {
  id: 'focsani',
  mod_facturare: 'atelier',
  plan_din: null,
  inghet_manual_luna: null,
  pauza_cursuri: false,
}

describe('pauza după școala copilului', () => {
  it('copilul urmează pauza școlii lui', () => {
    assert.equal(copilEsteInPauza(planPauza), true)
    assert.equal(copilEsteInPauza(atelier), false)
    assert.equal(copilEsteInPauza(null), false)
  })

  it('profesorul cu un copil de atelier nu e blocat de pauza școlii', () => {
    assert.equal(
      profesorBlocatDePauzaCopiilor({
        scoliCopii: [planPauza, null],
        scoalaProfesor: planPauza,
      }),
      false,
    )
    assert.equal(
      profesorBlocatDePauzaCopiilor({
        scoliCopii: [planPauza],
        scoalaProfesor: planPauza,
      }),
      true,
    )
  })

  it('plata unei luni nu ridică pauza dacă mai rămâne o lună scadentă', () => {
    assert.equal(pauzaSeRidicaDupaPlata([{ stare: 'platita' }, { stare: 'scadenta' }]), false)
    assert.equal(pauzaSeRidicaDupaPlata([{ stare: 'platita' }, { stare: 'platita' }]), true)
  })
})
