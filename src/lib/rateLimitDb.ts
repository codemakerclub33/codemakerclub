import type { SupabaseClient } from '@supabase/supabase-js'
import type { Database } from '@/lib/supabase/types'

type Admin = SupabaseClient<Database>

export async function esteBlocatDb(
  admin: Admin,
  cheie: string,
  max: number,
  fereastraMs: number,
): Promise<boolean> {
  const { data, error } = await admin
    .from('login_incercari')
    .select('incercari, fereastra_inceput')
    .eq('cheie', cheie)
    .maybeSingle()
  if (error || !data) return false
  const inceput = new Date(data.fereastra_inceput).getTime()
  if (Date.now() - inceput >= fereastraMs) return false
  return data.incercari >= max
}

export async function inregistreazaDb(
  admin: Admin,
  cheie: string,
  fereastraMs: number,
): Promise<void> {
  const { data } = await admin
    .from('login_incercari')
    .select('incercari, fereastra_inceput')
    .eq('cheie', cheie)
    .maybeSingle()
  const acum = Date.now()
  if (!data || acum - new Date(data.fereastra_inceput).getTime() >= fereastraMs) {
    await admin.from('login_incercari').upsert({
      cheie,
      incercari: 1,
      fereastra_inceput: new Date().toISOString(),
    })
    return
  }
  await admin
    .from('login_incercari')
    .update({ incercari: data.incercari + 1 })
    .eq('cheie', cheie)
}

export async function reseteazaDb(admin: Admin, cheie: string): Promise<void> {
  await admin.from('login_incercari').delete().eq('cheie', cheie)
}
