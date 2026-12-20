import { NextResponse, type NextRequest } from 'next/server'
import { createAdminClient } from '@/lib/supabase/admin'
import { isSupabaseAdminConfigured } from '@/lib/supabase/env'
import { aziRomania } from '@/lib/planScoala'
import { asiguraInghetToateScolile } from '@/lib/planScoalaDb'

/**
 * Îngheață luna curentă pentru școlile pe plan, după calendarul din România.
 * Dacă cronul nu rulează, prima deschidere a ecranului face același îngheț.
 */
export async function GET(request: NextRequest) {
  const secret = process.env.CRON_SECRET?.trim()
  if (!secret) {
    return NextResponse.json({ error: 'CRON_SECRET lipsește.' }, { status: 500 })
  }
  if (request.headers.get('authorization') !== `Bearer ${secret}`) {
    return NextResponse.json({ error: 'Neautorizat.' }, { status: 401 })
  }
  if (!isSupabaseAdminConfigured()) {
    return NextResponse.json({ error: 'Supabase Admin neconfigurat.' }, { status: 500 })
  }

  const azi = aziRomania()
  const rez = await asiguraInghetToateScolile(createAdminClient(), azi)
  if (!rez.ok) return NextResponse.json({ error: rez.error }, { status: 500 })
  return NextResponse.json({ ok: true, azi, inghetate: rez.inghetate })
}
