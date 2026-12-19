import { NextResponse } from 'next/server'
import { scoalaPoateDeschideLectie } from '@/lib/accesScoala'
import { createAdminClient } from '@/lib/supabase/admin'
import { createClient } from '@/lib/supabase/server'
import { isSupabaseAdminConfigured, isSupabaseConfigured } from '@/lib/supabase/env'
import { cursantIdDinCerere } from '@/lib/accesLectie'

/** Fișierele de proiect ale profesorului: admin/profesor, sau școala în citire pentru copiii ei. */
export async function refuzAccesProiecteProfesor(req: Request): Promise<NextResponse | null> {
  if (!isSupabaseConfigured() || !isSupabaseAdminConfigured()) return null

  const supabase = await createClient()
  const { data: auth } = await supabase.auth.getUser()
  if (!auth.user) {
    return NextResponse.json({ error: 'Neautentificat.' }, { status: 401 })
  }

  const admin = createAdminClient()
  const { data: profil, error: profilErr } = await admin
    .from('profile')
    .select('rol, scoala_id')
    .eq('id', auth.user.id)
    .maybeSingle()
  if (profilErr) {
    return NextResponse.json({ error: 'Serviciu indisponibil.' }, { status: 503 })
  }

  if (profil?.rol === 'admin' || profil?.rol === 'profesor') return null

  if (profil?.rol === 'scoala' && profil.scoala_id) {
    const actor = { rol: 'scoala' as const, userId: auth.user.id, scoalaId: profil.scoala_id }
    const cursantId = cursantIdDinCerere(req)
    if (!cursantId) {
      return scoalaPoateDeschideLectie(actor)
        ? null
        : NextResponse.json({ error: 'Acces interzis.' }, { status: 403 })
    }
    const { data: copil, error: copilErr } = await admin
      .from('cursanti')
      .select('id, scoala_id')
      .eq('id', cursantId)
      .maybeSingle()
    if (copilErr) {
      return NextResponse.json({ error: 'Serviciu indisponibil.' }, { status: 503 })
    }
    if (copil && scoalaPoateDeschideLectie(actor, { id: copil.id, scoalaId: copil.scoala_id ?? null })) {
      return null
    }
  }

  return NextResponse.json({ error: 'Acces interzis.' }, { status: 403 })
}
