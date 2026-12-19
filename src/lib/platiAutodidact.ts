import type { createAdminClient } from '@/lib/supabase/admin'

/** Plățile legate de un acces Autodidact, după acces_autodidact.plata_id. */
export async function idsPlatiAutodidact(
  admin: ReturnType<typeof createAdminClient>,
  cursantIds: string[] | null,
): Promise<Set<string>> {
  if (cursantIds && cursantIds.length === 0) return new Set()

  let query = admin.from('acces_autodidact').select('plata_id').not('plata_id', 'is', null)
  if (cursantIds) query = query.in('cursant_id', cursantIds)

  const { data, error } = await query
  if (error) return new Set()
  return new Set(
    (data ?? [])
      .map(r => r.plata_id)
      .filter((id): id is string => typeof id === 'string' && id.length > 0),
  )
}
