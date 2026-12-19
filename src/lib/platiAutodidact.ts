import { scoalaPoateVedeaPlata } from '@/lib/accesScoala'
import type { createAdminClient } from '@/lib/supabase/admin'

const PAGINA = 1000

export type RezultatPlatiAutodidact =
  | { ok: true; ids: Set<string> }
  | { ok: false }

type RandAcces = { plata_id: string | null; cursant_id: string }

/**
 * Plățile legate de un acces Autodidact, după acces_autodidact.plata_id.
 * Fără `.in()` pe lista de copii: o școală mare ar lungi URL-ul.
 * La orice eroare întoarce ok: false, ca școala să nu vadă plățile.
 */
export async function idsPlatiAutodidact(
  admin: ReturnType<typeof createAdminClient>,
  cursantIds: string[] | null,
): Promise<RezultatPlatiAutodidact> {
  if (cursantIds && cursantIds.length === 0) return { ok: true, ids: new Set() }

  const permisi = cursantIds ? new Set(cursantIds) : null
  const ids = new Set<string>()

  try {
    for (let de = 0; ; de += PAGINA) {
      const { data, error } = await admin
        .from('acces_autodidact')
        .select('plata_id, cursant_id')
        .not('plata_id', 'is', null)
        .range(de, de + PAGINA - 1)

      if (error || data == null) return { ok: false }

      for (const rand of data as RandAcces[]) {
        if (permisi && !permisi.has(rand.cursant_id)) continue
        if (typeof rand.plata_id === 'string' && rand.plata_id.length > 0) {
          ids.add(rand.plata_id)
        }
      }

      if (data.length < PAGINA) break
    }
  } catch {
    return { ok: false }
  }

  return { ok: true, ids }
}

/** Dacă lookup-ul Autodidact a eșuat, școala nu vede nicio plată. */
export function platiVizibileScolii<T extends { id: string; nota?: string | null }>(
  plati: T[],
  lookup: RezultatPlatiAutodidact,
): T[] {
  if (!lookup.ok) return []
  return plati.filter(p => scoalaPoateVedeaPlata(p, lookup.ids))
}
