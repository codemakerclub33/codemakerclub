import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { profesorPoateFolosiParinte } from './parinteAcces.ts'

describe('acces părinte', () => {
  it('adminul poate folosi orice părinte', () => {
    assert.equal(
      profesorPoateFolosiParinte({
        rol: 'admin',
        copiiParinteIds: ['a', 'b'],
        copiiProfesorIds: ['a'],
      }),
      true,
    )
  })

  it('profesorul poate lega un părinte doar dacă toți copiii lui sunt ai profesorului', () => {
    assert.equal(
      profesorPoateFolosiParinte({
        rol: 'profesor',
        copiiParinteIds: ['frate'],
        copiiProfesorIds: ['copil', 'frate'],
      }),
      true,
    )
    assert.equal(
      profesorPoateFolosiParinte({
        rol: 'profesor',
        copiiParinteIds: ['copil-alta-scoala'],
        copiiProfesorIds: ['copil'],
      }),
      false,
    )
  })
})
