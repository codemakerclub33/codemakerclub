'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { ChevronDown, ChevronRight } from 'lucide-react'
import {
  adaugaGrupaAction,
  detaliuScoalaAction,
  puneCopilInGrupaAction,
  puneProfesorInScoalaAction,
  scoateCopilDinScoalaAction,
  scoateProfesorDinScoalaAction,
  stergeGrupaAction,
  stergeScoalaAction,
  type DetaliuScoala,
} from '@/app/actions/scoli'

const copiiText = (n: number) => (n === 1 ? '1 copil' : `${n} copii`)
const grupeText = (n: number) => (n === 1 ? '1 grupă' : `${n} grupe`)
const profesoriText = (n: number) => (n === 1 ? '1 profesor' : `${n} profesori`)

const card = 'bg-white rounded-2xl shadow-sm border border-slate-100 p-6 mb-6'

export default function ScoalaDetaliu({ scoalaId }: { scoalaId: string }) {
  const router = useRouter()
  const [data, setData] = useState<DetaliuScoala | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)
  const [deschise, setDeschise] = useState<Record<string, boolean>>({})
  const [profesorId, setProfesorId] = useState('')
  const [grupaNume, setGrupaNume] = useState('')
  const [grupaProfesor, setGrupaProfesor] = useState('')

  const refresh = async () => {
    const r = await detaliuScoalaAction(scoalaId)
    if (r.ok) {
      setData(r.data)
      setError(null)
    } else {
      setError(r.error)
    }
    setLoading(false)
  }

  useEffect(() => {
    void refresh()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scoalaId])

  async function actiune(r: Promise<{ ok: true } | { ok: false; error: string }>) {
    const rez = await r
    if (!rez.ok) {
      setError(rez.error)
      return false
    }
    setError(null)
    await refresh()
    return true
  }

  if (loading && !data) return <p className="text-sm text-slate-400">Se încarcă…</p>
  if (!data) return <p className="text-sm text-red-600">{error || 'Școala nu a fost găsită.'}</p>

  const totalCopii = data.grupe.reduce((n, g) => n + g.copii.length, 0) + data.faraGrupa.length

  return (
    <div>
      <Link href="/scoli" className="text-sm text-blue-600 hover:underline">
        ← Școli
      </Link>
      <div className="mt-3 mb-8 flex items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">{data.nume}</h1>
          <p className="text-slate-500 mt-1">
            {profesoriText(data.profesori.length)} · {grupeText(data.grupe.length)} · {copiiText(totalCopii)}
          </p>
        </div>
        <button
          type="button"
          className="text-sm text-red-600 hover:underline"
          onClick={() => {
            if (!window.confirm(`Ștergi școala ${data.nume}? Copiii se întorc la atelier.`)) return
            void stergeScoalaAction(data.id).then(rez => {
              if (!rez.ok) setError(rez.error)
              else router.push('/scoli')
            })
          }}
        >
          Șterge școala
        </button>
      </div>

      {error ? <p className="text-sm text-red-600 mb-4">{error}</p> : null}

      <section className={card}>
        <h2 className="font-bold text-slate-900 text-lg mb-4">Profesori</h2>
        {data.profesori.length === 0 ? (
          <p className="text-sm text-slate-400 mb-4">Niciun profesor în școala asta.</p>
        ) : (
          <ul className="space-y-2 mb-4">
            {data.profesori.map(p => (
              <li key={p.id} className="flex items-center justify-between gap-3 rounded-xl bg-slate-50 px-4 py-3">
                <div>
                  <p className="text-sm font-semibold text-slate-900">{p.nume}</p>
                  <p className="text-xs text-slate-400">
                    {grupeText(p.grupe)} · {copiiText(p.copii)}
                  </p>
                </div>
                <button
                  type="button"
                  className="text-xs text-slate-500 hover:text-red-600"
                  onClick={() => void actiune(scoateProfesorDinScoalaAction(data.id, p.id))}
                >
                  Scoate din școală
                </button>
              </li>
            ))}
          </ul>
        )}
        <form
          className="flex flex-wrap gap-2"
          onSubmit={e => {
            e.preventDefault()
            if (!profesorId) return
            void actiune(puneProfesorInScoalaAction(data.id, profesorId)).then(ok => {
              if (ok) setProfesorId('')
            })
          }}
        >
          <select
            value={profesorId}
            onChange={e => setProfesorId(e.target.value)}
            className="rounded-xl border border-slate-200 px-3 py-2 text-sm min-w-[240px]"
          >
            <option value="">Alege un profesor fără școală</option>
            {data.profesoriLiberi.map(p => (
              <option key={p.id} value={p.id}>
                {p.nume}
              </option>
            ))}
          </select>
          <button type="submit" className="text-sm font-semibold bg-blue-600 text-white rounded-xl px-4 py-2">
            Pune în școală
          </button>
        </form>
      </section>

      <section className={card}>
        <h2 className="font-bold text-slate-900 text-lg mb-4">Grupe</h2>
        {data.grupe.length === 0 ? (
          <p className="text-sm text-slate-400 mb-4">Nicio grupă încă. Profesorii le fac din pagina lor Grupe.</p>
        ) : (
          <ul className="space-y-2 mb-4">
            {data.grupe.map(g => {
              const deschisa = deschise[g.id] === true
              return (
                <li key={g.id} className="rounded-xl bg-slate-50">
                  <button
                    type="button"
                    className="w-full flex items-center gap-3 px-4 py-3 text-left"
                    onClick={() => setDeschise(s => ({ ...s, [g.id]: !deschisa }))}
                  >
                    {deschisa ? (
                      <ChevronDown size={16} className="text-slate-400" />
                    ) : (
                      <ChevronRight size={16} className="text-slate-400" />
                    )}
                    <span className="text-sm font-semibold text-slate-900">{g.nume}</span>
                    <span className="text-xs text-slate-500">{g.profesor}</span>
                    <span className="ml-auto text-xs font-medium text-slate-600">{copiiText(g.copii.length)}</span>
                  </button>
                  {deschisa ? (
                    <div className="px-4 pb-4">
                      {g.copii.length === 0 ? (
                        <p className="text-sm text-slate-400">Niciun copil în grupa asta.</p>
                      ) : (
                        <ul className="divide-y divide-slate-200 rounded-xl bg-white border border-slate-100">
                          {g.copii.map(c => (
                            <li key={c.id} className="flex items-center justify-between gap-3 px-3 py-2">
                              <span className="text-sm text-slate-900">{c.nume}</span>
                              <select
                                value={g.id}
                                onChange={e => {
                                  const v = e.target.value
                                  if (v === '__scoate') {
                                    void actiune(scoateCopilDinScoalaAction(c.id))
                                  } else {
                                    void actiune(puneCopilInGrupaAction(v, c.id))
                                  }
                                }}
                                className="rounded-lg border border-slate-200 px-2 py-1 text-xs bg-white"
                              >
                                {data.grupe.map(x => (
                                  <option key={x.id} value={x.id}>
                                    {x.nume}
                                  </option>
                                ))}
                                <option value="__scoate">Scoate din școală</option>
                              </select>
                            </li>
                          ))}
                        </ul>
                      )}
                      <select
                        value=""
                        onChange={e => {
                          if (e.target.value) void actiune(puneCopilInGrupaAction(g.id, e.target.value))
                        }}
                        className="mt-3 block rounded-lg border border-slate-200 px-2 py-1.5 text-xs bg-white"
                      >
                        <option value="">
                          {data.copiiAtelier.length === 0
                            ? 'Nu mai sunt copii de la atelier'
                            : '+ Adaugă un copil de la atelier'}
                        </option>
                        {data.copiiAtelier.map(c => (
                          <option key={c.id} value={c.id}>
                            {c.nume}
                          </option>
                        ))}
                      </select>
                      <button
                        type="button"
                        className="mt-3 text-xs text-slate-500 hover:text-red-600"
                        onClick={() => {
                          if (!window.confirm(`Ștergi grupa ${g.nume}? Copiii rămân în școală și la profesor, fără grupă.`)) return
                          void actiune(stergeGrupaAction(g.id))
                        }}
                      >
                        Șterge grupa
                      </button>
                    </div>
                  ) : null}
                </li>
              )
            })}
          </ul>
        )}
        {data.profesori.length > 0 ? (
          <form
            className="flex flex-wrap gap-2"
            onSubmit={e => {
              e.preventDefault()
              void actiune(
                adaugaGrupaAction({ scoalaId: data.id, nume: grupaNume, profesorId: grupaProfesor }),
              ).then(ok => {
                if (!ok) return
                setGrupaNume('')
                setGrupaProfesor('')
              })
            }}
          >
            <input
              value={grupaNume}
              onChange={e => setGrupaNume(e.target.value)}
              placeholder="ex. Grupa B, miercuri"
              className="rounded-xl border border-slate-200 px-3 py-2 text-sm min-w-[220px]"
              required
            />
            <select
              value={grupaProfesor}
              onChange={e => setGrupaProfesor(e.target.value)}
              className="rounded-xl border border-slate-200 px-3 py-2 text-sm"
              required
            >
              <option value="">Profesorul grupei</option>
              {data.profesori.map(p => (
                <option key={p.id} value={p.id}>
                  {p.nume}
                </option>
              ))}
            </select>
            <button type="submit" className="text-sm font-semibold bg-blue-600 text-white rounded-xl px-4 py-2">
              Adaugă grupa
            </button>
          </form>
        ) : null}
      </section>

      {data.faraGrupa.length > 0 ? (
        <section className={card}>
          <h2 className="font-bold text-slate-900 text-lg mb-1">Fără grupă</h2>
          <p className="text-sm text-slate-400 mb-4">Copii adăugați de profesori, încă neașezați pe grupe.</p>
          <ul className="divide-y divide-slate-100">
            {data.faraGrupa.map(c => (
              <li key={c.id} className="flex flex-wrap items-center justify-between gap-3 py-2">
                <div>
                  <span className="text-sm font-medium text-slate-900">{c.nume}</span>
                  <span className="text-xs text-slate-400 ml-2">{c.profesor}</span>
                </div>
                <div className="flex items-center gap-3">
                  {data.grupe.length > 0 ? (
                    <select
                      value=""
                      onChange={e => {
                        if (e.target.value) void actiune(puneCopilInGrupaAction(e.target.value, c.id))
                      }}
                      className="rounded-lg border border-slate-200 px-2 py-1 text-xs bg-white"
                    >
                      <option value="">Pune în grupa…</option>
                      {data.grupe.map(g => (
                        <option key={g.id} value={g.id}>
                          {g.nume} · {g.profesor}
                        </option>
                      ))}
                    </select>
                  ) : null}
                  <button
                    type="button"
                    className="text-xs text-slate-500 hover:text-red-600"
                    onClick={() => {
                      if (!window.confirm(`Scoți pe ${c.nume} din școală? Se întoarce la atelier.`)) return
                      void actiune(scoateCopilDinScoalaAction(c.id))
                    }}
                  >
                    Scoate din școală
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </div>
  )
}
