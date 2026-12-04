'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { School } from 'lucide-react'
import { adaugaScoalaAction, listScoliAction, type ScoalaLista } from '@/app/actions/scoli'
import { isSupabaseConfiguredClient } from '@/lib/supabase/publicFlag'

export default function ScoliPanel() {
  const [scoli, setScoli] = useState<ScoalaLista[]>([])
  const [loading, setLoading] = useState(true)
  const [nume, setNume] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [saving, setSaving] = useState(false)

  const refresh = async () => {
    setLoading(true)
    const r = await listScoliAction()
    if (r.ok) setScoli(r.data)
    else setError(r.error)
    setLoading(false)
  }

  useEffect(() => {
    if (!isSupabaseConfiguredClient()) {
      setLoading(false)
      return
    }
    void refresh()
  }, [])

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setSaving(true)
    const r = await adaugaScoalaAction(nume)
    setSaving(false)
    if (!r.ok) {
      setError(r.error)
      return
    }
    setNume('')
    await refresh()
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">Școli</h1>
        <p className="text-slate-500 mt-1">Fiecare școală, cu profesorii, grupele și copiii ei</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
          <h2 className="font-bold text-slate-900 text-lg mb-4">Lista</h2>
          {loading ? (
            <p className="text-sm text-slate-400">Se încarcă…</p>
          ) : scoli.length === 0 ? (
            <p className="text-sm text-slate-400">Nicio școală încă. Copiii de la atelier rămân la Cursanți.</p>
          ) : (
            <ul className="space-y-3">
              {scoli.map(s => (
                <li key={s.id}>
                  <Link
                    href={`/scoli/${s.id}`}
                    className="flex items-center gap-3 p-4 rounded-xl bg-slate-50 hover:bg-slate-100"
                  >
                    <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
                      <School size={18} />
                    </div>
                    <div className="min-w-0">
                      <p className="font-semibold text-slate-900 truncate">{s.nume}</p>
                      <p className="text-xs text-slate-400">
                        {s.profesori} profesori · {s.grupe} grupe · {s.copii} copii
                      </p>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          )}
          {error ? <p className="text-sm text-red-600 mt-4">{error}</p> : null}
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
          <h2 className="font-bold text-slate-900 text-lg mb-1">Adaugă școală</h2>
          <p className="text-sm text-slate-400 mb-5">Doar numele. Profesorii și grupele se pun în pagina școlii.</p>
          <form onSubmit={onSubmit} className="space-y-4">
            <label className="block">
              <span className="text-sm font-medium text-slate-700 mb-1.5 block">Nume *</span>
              <input
                value={nume}
                onChange={e => setNume(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-4 py-2.5 outline-none focus:border-blue-500"
                placeholder="ex. Școala nr. 5"
                required
              />
            </label>
            <button
              type="submit"
              disabled={saving}
              className="bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white font-semibold rounded-xl px-4 py-2.5"
            >
              {saving ? 'Salvez…' : 'Salvează școala'}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
