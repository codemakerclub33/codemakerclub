import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { incasariCopiiLunaSiTotal, type PlataLike } from './incasari.ts'

const plati: PlataLike[] = [
  { id: '1', cursant_id: 'c1', suma: 300, data_plata: '2026-12-03', metoda: 'transfer', nota: null },
  { id: '2', cursant_id: 'c2', suma: 300, data_plata: '2026-12-05', metoda: 'cash', nota: null },
  { id: '3', cursant_id: 'c3', suma: 600, data_plata: '2026-11-08', metoda: 'card', nota: null },
]

describe('încasări copii pe dashboard', () => {
  it('adună luna curentă și totalul din aceleași plăți', () => {
    assert.deepEqual(incasariCopiiLunaSiTotal(plati, '2026-12-20'), {
      luna: 600,
      total: 1200,
      nrLuna: 2,
      nrTotal: 3,
      an: 2026,
      lunaIndex: 11,
    })
  })

  it('luna fără plăți rămâne 0, totalul păstrează lunile anterioare', () => {
    assert.deepEqual(incasariCopiiLunaSiTotal(plati, '2027-01-02'), {
      luna: 0,
      total: 1200,
      nrLuna: 0,
      nrTotal: 3,
      an: 2027,
      lunaIndex: 0,
    })
  })
})
