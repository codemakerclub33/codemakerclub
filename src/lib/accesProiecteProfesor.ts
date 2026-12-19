import { NextResponse } from 'next/server'
import { createAdminClient } from '@/lib/supabase/admin'
import { createClient } from '@/lib/supabase/server'
import { isSupabaseAdminConfigured, isSupabaseConfigured } from '@/lib/supabase/env'

/** Fișierele de proiect ale profesorului: doar admin și profesor. */
export async function refuzAccesProiecteProfesor(_req: Request): Promise<NextResponse | null> {
  if (!isSupabaseConfigured() || !isSupabaseAdminConfigured()) return null

  const supabase = await createClient()
  const { data: auth } = await supabase.auth.getUser()
  if (!auth.user) {
    return NextResponse.json({ error: 'Neautentificat.' }, { status: 401 })
  }

  const admin = createAdminClient()
  const { data: profil, error: profilErr } = await admin
    .from('profile')
    .select('rol')
    .eq('id', auth.user.id)
    .maybeSingle()
  if (profilErr) {
    return NextResponse.json({ error: 'Serviciu indisponibil.' }, { status: 503 })
  }

  if (profil?.rol === 'admin' || profil?.rol === 'profesor') return null
  return NextResponse.json({ error: 'Acces interzis.' }, { status: 403 })
}
