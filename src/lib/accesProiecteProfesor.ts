import { NextResponse } from 'next/server'
import { createAdminClient } from '@/lib/supabase/admin'
import { createClient } from '@/lib/supabase/server'
import { isSupabaseAdminConfigured, isSupabaseConfigured } from '@/lib/supabase/env'
import { copilPoateDeschideLectii } from '@/lib/planScoala'
import { citesteScoalaPlanPentruCopil, profesorBlocatDePauza } from '@/lib/planScoalaDb'

/** Fișierele de proiect ale profesorului: doar admin și profesor. Pauza urmează școala copilului. */
export async function refuzAccesProiecteProfesor(req: Request): Promise<NextResponse | null> {
  if (!isSupabaseConfigured() || !isSupabaseAdminConfigured()) {
    if (process.env.NODE_ENV === 'production') {
      return NextResponse.json({ error: 'Serviciu indisponibil.' }, { status: 503 })
    }
    return null
  }

  const supabase = await createClient()
  const { data: auth } = await supabase.auth.getUser()
  if (!auth.user) {
    return NextResponse.json({ error: 'Neautentificat.' }, { status: 401 })
  }

  const admin = createAdminClient()
  const { data: profil, error: profilErr } = await admin
    .from('profile')
    .select('rol, cursant_id')
    .eq('id', auth.user.id)
    .maybeSingle()
  if (profilErr) {
    return NextResponse.json({ error: 'Serviciu indisponibil.' }, { status: 503 })
  }

  if (profil?.rol === 'admin') return null

  if (profil?.rol === 'profesor') {
    const cursantId = new URL(req.url).searchParams.get('cursant')
    if (cursantId && /^[0-9a-f-]{36}$/i.test(cursantId)) {
      const { data: link } = await admin
        .from('profesor_cursanti')
        .select('cursant_id')
        .eq('profesor_id', auth.user.id)
        .eq('cursant_id', cursantId)
        .maybeSingle()
      if (!link) return NextResponse.json({ error: 'Acces interzis.' }, { status: 403 })
      const citita = await citesteScoalaPlanPentruCopil(admin, cursantId)
      if (!citita.ok || !copilPoateDeschideLectii(citita.scoala)) {
        return NextResponse.json(
          { error: 'Cursurile școlii sunt în pauză până la înregistrarea plății.' },
          { status: 403 },
        )
      }
      return null
    }
    const pauza = await profesorBlocatDePauza(admin, auth.user.id)
    if (!pauza.ok || pauza.blocat) {
      return NextResponse.json(
        { error: 'Cursurile școlii sunt în pauză până la înregistrarea plății.' },
        { status: 403 },
      )
    }
    return null
  }

  if (profil?.rol === 'elev' && profil.cursant_id) {
    const citita = await citesteScoalaPlanPentruCopil(admin, profil.cursant_id)
    if (!citita.ok || !copilPoateDeschideLectii(citita.scoala)) {
      return NextResponse.json({ error: 'Lecțiile sunt în pauză.' }, { status: 403 })
    }
    return NextResponse.json({ error: 'Acces interzis.' }, { status: 403 })
  }

  return NextResponse.json({ error: 'Acces interzis.' }, { status: 403 })
}
