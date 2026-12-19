import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { idsPlatiAutodidact, platiVizibileScolii } from './platiAutodidact.ts'

type Rand = { plata_id: string | null; cursant_id: string }

function adminFals(opts: {
  pagini?: Rand[][]
  error?: { message: string } | null
  arunca?: boolean
  onRange?: (de: number, pana: number) => void
  onIn?: () => void
}) {
  return {
    from(table: string) {
      assert.equal(table, 'acces_autodidact')
      return {
        select(cols: string) {
          assert.equal(cols, 'plata_id, cursant_id')
          return {
            not(col: string, op: string, val: null) {
              assert.equal(col, 'plata_id')
              assert.equal(op, 'is')
              assert.equal(val, null)
              return {
                in() {
                  opts.onIn?.()
                  return this
                },
                async range(de: number, pana: number) {
                  opts.onRange?.(de, pana)
                  if (opts.arunca) throw new Error('retea')
                  if (opts.error) return { data: null, error: opts.error }
                  const pagina = Math.floor(de / 1000)
                  return { data: opts.pagini?.[pagina] ?? [], error: null }
                },
              }
            },
          }
        },
      }
    },
  }
}

describe('plati Autodidact', () => {
  it('la eroare de citire nu lasă nicio plată vizibilă școlii', async () => {
    const lookup = await idsPlatiAutodidact(
      adminFals({ error: { message: 'timeout' } }) as never,
      ['copil-a'],
    )
    assert.equal(lookup.ok, false)
    const vizibile = platiVizibileScolii(
      [
        { id: 'plata-auto', nota: 'taxă modul' },
        { id: 'plata-sedinte', nota: 'ședințe' },
      ],
      lookup,
    )
    assert.deepEqual(vizibile, [])
  })

  it('la excepție ascunde plățile școlii', async () => {
    const lookup = await idsPlatiAutodidact(adminFals({ arunca: true }) as never, ['copil-a'])
    assert.equal(lookup.ok, false)
    assert.deepEqual(
      platiVizibileScolii([{ id: 'plata-sedinte', nota: null }], lookup),
      [],
    )
  })

  it('nu trimite lista de copii prin .in()', async () => {
    let apelIn = 0
    const copii = Array.from({ length: 400 }, (_, i) => `copil-${i}`)
    const lookup = await idsPlatiAutodidact(
      adminFals({
        pagini: [[{ plata_id: 'plata-auto', cursant_id: 'copil-12' }]],
        onIn: () => {
          apelIn += 1
        },
      }) as never,
      copii,
    )
    assert.equal(apelIn, 0)
    assert.equal(lookup.ok, true)
    if (lookup.ok) assert.equal(lookup.ids.has('plata-auto'), true)
  })

  it('dacă o pagină ulterioară eșuează, ascunde plățile', async () => {
    const primaPagina = Array.from({ length: 1000 }, (_, i) => ({
      plata_id: `plata-${i}`,
      cursant_id: 'copil-a',
    }))
    const admin = {
      from() {
        return {
          select() {
            return {
              not() {
                return {
                  async range(de: number) {
                    if (de === 0) return { data: primaPagina, error: null }
                    return { data: null, error: { message: 'pagina 2' } }
                  },
                }
              },
            }
          },
        }
      },
    }
    const lookup = await idsPlatiAutodidact(admin as never, ['copil-a'])
    assert.equal(lookup.ok, false)
    assert.deepEqual(platiVizibileScolii([{ id: 'plata-0', nota: null }], lookup), [])
  })

  it('păstrează doar plățile copiilor ceruți și filtrează Autodidact după id', async () => {
    const lookup = await idsPlatiAutodidact(
      adminFals({
        pagini: [[
          { plata_id: 'plata-auto', cursant_id: 'copil-a' },
          { plata_id: 'plata-alta-scoala', cursant_id: 'copil-b' },
        ]],
      }) as never,
      ['copil-a'],
    )
    assert.equal(lookup.ok, true)
    const vizibile = platiVizibileScolii(
      [
        { id: 'plata-auto', nota: 'taxă modul' },
        { id: 'plata-sedinte', nota: 'ședințe' },
      ],
      lookup,
    )
    assert.deepEqual(vizibile.map(p => p.id), ['plata-sedinte'])
  })
})
