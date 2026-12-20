'use client'

import { useEffect, useState } from 'react'
import { starePauzaCursuriAction } from '@/app/actions/planScoala'
import { isSupabaseConfiguredClient } from '@/lib/supabase/publicFlag'

export default function PauzaCursuriGate({ children }: { children: React.ReactNode }) {
  const [gata, setGata] = useState(!isSupabaseConfiguredClient())
  const [mesaj, setMesaj] = useState<string | null>(null)

  useEffect(() => {
    if (!isSupabaseConfiguredClient()) return
    void starePauzaCursuriAction().then(r => {
      if (r.ok && r.pauza) setMesaj(r.mesaj)
      setGata(true)
    })
  }, [])

  if (!gata) return <p className="text-sm text-slate-400">Se încarcă…</p>
  if (mesaj) {
    return (
      <div className="bg-white rounded-2xl border border-amber-100 p-8 text-center">
        <h1 className="text-xl font-bold text-slate-900 mb-2">Cursurile sunt în pauză</h1>
        <p className="text-sm text-slate-600">{mesaj}</p>
      </div>
    )
  }
  return <>{children}</>
}
