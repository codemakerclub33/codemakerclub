import { readFile, stat } from 'fs/promises'
import path from 'path'
import { NextResponse } from 'next/server'
import { createAdminClient } from '@/lib/supabase/admin'
import { createClient } from '@/lib/supabase/server'
import { isSupabaseAdminConfigured, isSupabaseConfigured } from '@/lib/supabase/env'

const TIPURI: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.svg': 'image/svg+xml',
}

function radacina() {
  return path.join(process.cwd(), 'content', 'lectii', 'web', 'proiecte-profesor')
}

async function doarPersonal(): Promise<NextResponse | null> {
  if (!isSupabaseConfigured() || !isSupabaseAdminConfigured()) return null

  const supabase = await createClient()
  const { data: auth } = await supabase.auth.getUser()
  if (!auth.user) {
    return NextResponse.json({ error: 'Neautentificat.' }, { status: 401 })
  }

  const admin = createAdminClient()
  const { data: profil } = await admin
    .from('profile')
    .select('rol')
    .eq('id', auth.user.id)
    .maybeSingle()

  if (profil?.rol === 'admin' || profil?.rol === 'profesor' || profil?.rol === 'scoala') return null
  return NextResponse.json({ error: 'Acces interzis.' }, { status: 403 })
}

export async function GET(
  _req: Request,
  ctx: { params: Promise<{ cale?: string[] }> },
) {
  const refuz = await doarPersonal()
  if (refuz) return refuz

  const { cale } = await ctx.params
  const bucati = cale ?? []
  if (bucati.some(b => b === '..' || b === '.' || b.includes('/') || b.includes('\\'))) {
    return NextResponse.json({ error: 'Cale invalidă.' }, { status: 400 })
  }

  const rad = radacina()
  let tinta = path.resolve(rad, ...bucati)
  if (tinta !== rad && !tinta.startsWith(rad + path.sep)) {
    return NextResponse.json({ error: 'Cale invalidă.' }, { status: 400 })
  }

  try {
    const info = await stat(tinta)
    if (info.isDirectory()) tinta = path.join(tinta, 'index.html')
  } catch {
    return NextResponse.json({ error: 'Nu există.' }, { status: 404 })
  }

  const ext = path.extname(tinta).toLowerCase()
  const tip = TIPURI[ext]
  if (!tip) return NextResponse.json({ error: 'Nu există.' }, { status: 404 })

  try {
    const continut = await readFile(tinta)
    return new NextResponse(continut, {
      headers: {
        'Content-Type': tip,
        'Cache-Control': 'private, no-store',
        'X-Content-Type-Options': 'nosniff',
      },
    })
  } catch {
    return NextResponse.json({ error: 'Nu există.' }, { status: 404 })
  }
}
