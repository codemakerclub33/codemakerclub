'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { School } from 'lucide-react'
import { adaugaScoalaAction, listScoliAction, scoalaMeaAction, type ScoalaLista } from '@/app/actions/scoli'
import { isSupabaseConfiguredClient } from '@/lib/supabase/publicFlag'
import { getSession } from '@/lib/auth'
import { DEMO_SCOALA_ID, getDemoScoala } from '@/lib/demoScoala'

const CULORI_ICON = [
  'bg-blue-100 text-blue-700',
  'bg-violet-100 text-violet-700',
  'bg-amber-100 text-amber-700',
  'bg-rose-100 text-rose-700',
  'bg-sky-100 text-sky-700',
  'bg-orange-100 text-orange-700',
  'bg-teal-100 text-teal-700',
  'bg-fuchsia-100 text-fuchsia-700',
  'bg-cyan-100 text-cyan-700',
  'bg-indigo-100 text-indigo-700',
]

function culoareIcon(id: string) {
  let n = 0
  for (let i = 0; i < id.length; i++) n = (n * 31 + id.charCodeAt(i)) >>> 0
  return CULORI_ICON[n % CULORI_ICON.length]
}

const profesoriText = (n: number) => (n === 1 ? '1 profesor' : `${n} profesori`)
const grupeText = (n: number) => (n === 1 ? '1 grupă' : `${n} grupe`)
const copiiText = (n: number) => (n === 1 ? '1 copil' : `${n} copii`)

export default function ScoliPanel() {
  const router = useRouter()
  const [scoli, setScoli] = useState<ScoalaLista[]>([])
  const [loading, setLoading] = useState(true)
  const [esteScoala, setEsteScoala] = useState<boolean | null>(null)
  const [nume, setNume] = useState('')
  const [mod, setMod] = useState<'atelier' | 'plan'>('atelier')
  const [ingheata, setIngheata] = useState(false)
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
    let anulat = false
    const s = getSession()
    if (s?.rol === 'scoala') {
      setEsteScoala(true)
      const idSesiune = s.scoala_id || (!isSupabaseConfiguredClient() ? DEMO_SCOALA_ID : '')
      if (idSesiune) {
        router.replace(`/scoli/${idSesiune}`)
        return
      }
      void scoalaMeaAction().then(r => {
        if (anulat || !r.ok) return
        router.replace(`/scoli/${r.scoalaId}`)
      })
      return () => {
        anulat = true
      }
    }
    setEsteScoala(false)
    if (!isSupabaseConfiguredClient()) {
      const d = getDemoScoala().detaliu
      const copii = d.grupe.reduce((n, g) => n + g.copii.length, 0) + d.faraGrupa.length
      setScoli([{ id: d.id, nume: d.nume, profesori: d.profesori.length, grupe: d.grupe.length, copii, mod_facturare: 'atelier' }])
      setLoading(false)
      return
    }
    void refresh()
    return () => {
      anulat = true
    }
  }, [router])

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setSaving(true)
    const r = await adaugaScoalaAction(nume, mod, mod === 'plan' && ingheata)
    setSaving(false)
    if (!r.ok) {
      setError(r.error)
      return
    }
    setNume('')
    setMod('atelier')
    setIngheata(false)
    await refresh()
  }

  if (esteScoala !== false) {
    return <p className="text-sm text-slate-400">Se încarcă…</p>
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
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${culoareIcon(s.id)}`}>
                      <School size={18} />
                    </div>
                    <div className="min-w-0">
                      <p className="font-semibold text-slate-900 truncate">{s.nume}</p>
                      <p className="text-xs text-slate-400">
                        {s.mod_facturare === 'plan' ? 'Plan de școală' : 'Atelier'} · {profesoriText(s.profesori)} · {grupeText(s.grupe)} · {copiiText(s.copii)}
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
          <p className="text-sm text-slate-400 mb-5">Numele și modul de facturare. Profesorii și grupele se pun în pagina școlii.</p>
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
            <label className="block">
              <span className="text-sm font-medium text-slate-700 mb-1.5 block">Mod de facturare</span>
              <select
                value={mod}
                onChange={e => setMod(e.target.value as 'atelier' | 'plan')}
                className="w-full rounded-xl border border-slate-200 px-4 py-2.5 outline-none focus:border-blue-500"
              >
                <option value="atelier">Atelier</option>
                <option value="plan">Plan de școală</option>
              </select>
            </label>
            {mod === 'plan' ? (
              <label className="flex items-center gap-2 text-sm text-slate-600">
                <input type="checkbox" checked={ingheata} onChange={e => setIngheata(e.target.checked)} />
                Îngheață luna curentă o dată. Altfel prima sumă apare pe 1 ale lunii următoare.
              </label>
            ) : null}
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
