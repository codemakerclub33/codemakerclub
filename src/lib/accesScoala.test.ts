import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import {
  poateMutaCopilIntreGrupe,
  poateVedeaCursant,
  poateVedeaScoala,
  scoalaPoateAdministraScoala,
  scoalaPoateBifaLectii,
  scoalaPoateCreaConturi,
  scoalaPoateDeschideLectie,
  scoalaPoateDeschideProiecteProfesor,
  scoalaPoateEdita,
  scoalaPoateScriePlati,
  scoalaPoateVedeaAutodidact,
  scoalaPoateVedeaContactParinte,
  scoalaPoateVedeaLectiiCopil,
  scoalaPoateVedeaPlata,
} from './accesScoala.ts'

const profesorA = {
  rol: 'profesor' as const,
  userId: 'prof-a',
  scoalaId: 'scoala-a',
  cursantIds: ['copil-a'],
}
const profesorB = {
  rol: 'profesor' as const,
  userId: 'prof-b',
  scoalaId: 'scoala-b',
  cursantIds: ['copil-b'],
}
const scoalaA = { rol: 'scoala' as const, userId: 'cont-a', scoalaId: 'scoala-a' }
const scoalaB = { rol: 'scoala' as const, userId: 'cont-b', scoalaId: 'scoala-b' }
const copilA = { id: 'copil-a', scoalaId: 'scoala-a' }
const copilB = { id: 'copil-b', scoalaId: 'scoala-b' }
const grupaA = { id: 'grupa-a', scoalaId: 'scoala-a' }
const grupaB = { id: 'grupa-b', scoalaId: 'scoala-b' }

describe('acces școală', () => {
  it('profesorul A nu vede copilul profesorului B', () => {
    assert.equal(poateVedeaCursant(profesorA, copilB), false)
    assert.equal(poateVedeaCursant(profesorB, copilA), false)
    assert.equal(poateVedeaCursant(profesorA, copilA), true)
  })

  it('școala A nu vede școala B și nici copiii ei', () => {
    assert.equal(poateVedeaScoala(scoalaA, 'scoala-b'), false)
    assert.equal(poateVedeaCursant(scoalaA, copilB), false)
    assert.equal(poateVedeaScoala(scoalaA, 'scoala-a'), true)
    assert.equal(poateVedeaCursant(scoalaA, copilA), true)
  })

  it('profesorul nu mută un copil de atelier în grupa școlii', () => {
    const copilAtelier = { id: 'copil-atelier', scoalaId: null }
    assert.equal(poateMutaCopilIntreGrupe(profesorA, copilAtelier, grupaA), false)
    assert.equal(poateMutaCopilIntreGrupe(profesorA, copilA, grupaA), false)
  })

  it('școala mută un copil doar între grupele ei', () => {
    assert.equal(poateMutaCopilIntreGrupe(scoalaA, copilA, grupaA), true)
    assert.equal(poateMutaCopilIntreGrupe(scoalaA, copilA, grupaB), false)
    assert.equal(poateMutaCopilIntreGrupe(scoalaA, copilB, grupaB), false)
    assert.equal(poateMutaCopilIntreGrupe(scoalaB, copilA, grupaA), false)
  })

  it('contul de școală nu scrie plăți, conturi sau școala', () => {
    assert.equal(scoalaPoateScriePlati(), false)
    assert.equal(scoalaPoateCreaConturi(), false)
    assert.equal(scoalaPoateAdministraScoala(), false)
  })

  it('școala vede contactul părintelui doar la copiii ei', () => {
    assert.equal(scoalaPoateVedeaContactParinte(scoalaA, copilA), true)
    assert.equal(scoalaPoateVedeaContactParinte(scoalaA, copilB), false)
    assert.equal(scoalaPoateVedeaContactParinte(scoalaB, copilA), false)
  })

  it('școala nu deschide lecții, proiecte și nu bifează', () => {
    assert.equal(scoalaPoateDeschideLectie(), false)
    assert.equal(scoalaPoateDeschideProiecteProfesor(), false)
    assert.equal(scoalaPoateBifaLectii(), false)
    assert.equal(scoalaPoateEdita(), false)
  })

  it('școala nu vede lecțiile copilului', () => {
    assert.equal(scoalaPoateVedeaLectiiCopil(), false)
  })

  it('școala nu vede Autodidact, nici dacă nota plății a fost schimbată', () => {
    const legate = new Set(['plata-auto'])
    assert.equal(scoalaPoateVedeaAutodidact(), false)
    assert.equal(scoalaPoateVedeaPlata({ id: 'plata-auto', nota: 'alt text' }, legate), false)
    assert.equal(scoalaPoateVedeaPlata({ id: 'plata-auto', nota: null }, legate), false)
    assert.equal(scoalaPoateVedeaPlata({ id: 'plata-sedinte', nota: 'ședințe' }, legate), true)
    assert.equal(scoalaPoateVedeaPlata({ id: 'plata-veche', nota: 'Autodidact · Modul 1' }, legate), false)
  })
})
