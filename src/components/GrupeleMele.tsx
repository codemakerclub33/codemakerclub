'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { ChevronDown, ChevronRight } from 'lucide-react'
import {
  grupeleMeleAction,
  grupeleScoliiAction,
  profesorAdaugaGrupaAction,
  profesorPuneCopilAction,
  profesorStergeGrupaAction,
  scoalaPuneCopilInGrupaAction,
  type GrupeleMele,
} from '@/app/actions/scoli'
import { getSession } from '@/lib/auth'
import { isSupabaseConfiguredClient } from '@/lib/supabase/publicFlag'
import { getDemoScoala, mutaCopilDemo } from '@/lib/demoScoala'
import ConfirmButton from '@/components/ConfirmButton'
import { culoareSold } from '@/lib/soldSedinte'

const card = 'bg-white rounded-2xl shadow-sm border border-slate-100 p-6 mb-6'
const copiiText = (n: number) => (n === 1 ? '1 copil' : `${n} copii`)

function SedinteRamase({ n }: { n: number | null }) {
  if (n == null) return <span className="text-xs text-slate-300">—</span>
  const text = n === 1 ? '1 rămasă' : `${n} rămase`
  return <span className={`text-xs font-semibold tabular-nums whitespace-nowrap ${culoareSold(n)}`}>{text}</span>
}

export default function GrupeleMele() {
  const [data, setData] = useState<GrupeleMele | null>(null)
  const [loaded, setLoaded] = useState(false)
  const [deschise, setDeschise] = useState<Record<string, boolean>>({})
  const [nume, setNume] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [saving, setSaving] = useState(false)
  const [esteScoala, setEsteScoala] = useState(false)

  const refresh = async () => {
    const s = getSession()
    const scoala = s?.rol === 'scoala'
    setEsteScoala(scoala)
    if (!isSupabaseConfiguredClient()) {
      if (!scoala) {
        setData(null)
        setLoaded(true)
        return
      }
      const d = getDemoScoala().detaliu
      setData({
        scoalaNume: d.nume,
        grupe: d.grupe.map(g => ({ id: g.id, nume: `${g.nume} · ${g.profesor}` })),
        copii: [
          ...d.grupe.flatMap(g => g.copii.map(c => ({ id: c.id, nume: c.nume, grupa_id: g.id, ramase: c.ramase }))),
          ...d.faraGrupa.map(c => ({ id: c.id, nume: c.nume, grupa_id: null, ramase: c.ramase })),
        ],
      })
      setLoaded(true)
      return
    }
    const r = scoala ? await grupeleScoliiAction() : await grupeleMeleAction()
    if (r.ok) setData(r.data)
    else setError(r.error)
    setLoaded(true)
  }

  useEffect(() => {
    void refresh()
  }, [])

  async function muta(cursantId: string, grupaId: string | null) {
    setError(null)
    if (!isSupabaseConfiguredClient()) {
      if (grupaId) mutaCopilDemo(cursantId, grupaId)
      await refresh()
      return
    }
    const r = esteScoala
      ? grupaId
        ? await scoalaPuneCopilInGrupaAction(cursantId, grupaId)
        : { ok: false as const, error: 'Alege o grupă a școlii.' }
      : await profesorPuneCopilAction(cursantId, grupaId)
    if (!r.ok) setError(r.error)
    await refresh()
  }

  if (!loaded) return <p className="text-sm text-slate-400">Se încarcă…</p>
  if (!data) {
    return (
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Grupe</h1>
        <p className="text-slate-500 mt-1">Nu ești pus încă într-o școală.</p>
      </div>
    )
  }

  const faraGrupa = data.copii.filter(c => !c.grupa_id)

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">Grupe</h1>
        <p className="text-slate-500 mt-1">
          {esteScoala
            ? `${data.scoalaNume}. Vezi toate grupele școlii și mută copiii între ele.`
            : `${data.scoalaNume}. Copiii pe care îi adaugi la Cursanți apar aici, fără grupă.`}
        </p>
      </div>

      {error ? <p className="text-sm text-red-600 mb-4">{error}</p> : null}

      <section className={card}>
        <h2 className="font-bold text-slate-900 text-lg mb-4">{esteScoala ? 'Grupele școlii' : 'Grupele mele'}</h2>
        {data.grupe.length === 0 ? (
          <p className="text-sm text-slate-400 mb-4">
            {esteScoala ? 'Nicio grupă încă.' : 'Nu ai nicio grupă. Adaugă prima mai jos.'}
          </p>
        ) : (
          <ul className="space-y-2 mb-4">
            {data.grupe.map(g => {
              const copiiGrupei = data.copii.filter(c => c.grupa_id === g.id)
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
                    <span className="text-xs font-semibold text-slate-700">{copiiText(copiiGrupei.length)}</span>
                  </button>
                  {deschisa ? (
                    <div className="px-4 pb-4">
                      {copiiGrupei.length === 0 ? (
                        <p className="text-sm text-slate-400">Niciun copil în grupa asta.</p>
                      ) : (
                        <ul className="divide-y divide-slate-200 rounded-xl bg-white border border-slate-100">
                          {copiiGrupei.map((c, i) => (
                            <li key={c.id} className="flex items-center gap-3 px-3 py-2">
                              <span className="w-5 text-xs font-semibold text-slate-400 tabular-nums">{i + 1}</span>
                              <span className="text-sm text-slate-900 min-w-0 flex-1">{c.nume}</span>
                              <SedinteRamase n={c.ramase} />
                              {esteScoala ? null : (
                                <Link
                                  href={`/cursanti/${c.id}`}
                                  className="text-xs font-medium text-blue-600 hover:underline whitespace-nowrap"
                                >
                                  Progres
                                </Link>
                              )}
                              <select
                                value={g.id}
                                onChange={e => void muta(c.id, e.target.value === '__fara' ? null : e.target.value)}
                                className="rounded-lg border border-slate-200 px-2 py-1 text-xs bg-white"
                              >
                                {data.grupe.map(x => (
                                  <option key={x.id} value={x.id}>
                                    {x.nume}
                                  </option>
                                ))}
                                {esteScoala ? null : <option value="__fara">Fără grupă</option>}
                              </select>
                            </li>
                          ))}
                        </ul>
                      )}
                      {esteScoala ? null : (
                        <>
                          <select
                            value=""
                            onChange={e => {
                              if (e.target.value) void muta(e.target.value, g.id)
                            }}
                            className="mt-3 block rounded-lg border border-slate-200 px-2 py-1.5 text-xs bg-white"
                          >
                            <option value="">
                              {faraGrupa.length === 0 ? 'Niciun copil fără grupă' : '+ Adaugă un copil fără grupă'}
                            </option>
                            {faraGrupa.map(c => (
                              <option key={c.id} value={c.id}>
                                {c.nume}
                              </option>
                            ))}
                          </select>
                          <div className="mt-3">
                            <ConfirmButton
                              label="Șterge grupa"
                              intrebare={`Ștergi ${g.nume}? Copiii rămân la tine, fără grupă.`}
                              onConfirm={() => {
                                void profesorStergeGrupaAction(g.id).then(async r => {
                                  if (!r.ok) setError(r.error)
                                  await refresh()
                                })
                              }}
                            />
                          </div>
                        </>
                      )}
                    </div>
                  ) : null}
                </li>
              )
            })}
          </ul>
        )}

        {esteScoala ? null : (
        <form
          className="flex flex-wrap gap-2"
          onSubmit={e => {
            e.preventDefault()
            setSaving(true)
            setError(null)
            void profesorAdaugaGrupaAction(nume).then(async r => {
              setSaving(false)
              if (!r.ok) {
                setError(r.error)
                return
              }
              setNume('')
              await refresh()
            })
          }}
        >
          <input
            value={nume}
            onChange={e => setNume(e.target.value)}
            placeholder="ex. Grupa B, miercuri"
            className="rounded-xl border border-slate-200 px-3 py-2 text-sm min-w-[220px]"
            required
          />
          <button
            type="submit"
            disabled={saving}
            className="text-sm font-semibold bg-blue-600 text-white rounded-xl px-4 py-2 disabled:opacity-50"
          >
            Adaugă grupa
          </button>
        </form>
        )}
      </section>

      {faraGrupa.length > 0 ? (
        <section className={card}>
          <h2 className="font-bold text-slate-900 text-lg mb-1">Fără grupă</h2>
          <p className="text-sm text-slate-400 mb-4">
            {esteScoala
              ? 'Copii din școală, încă neașezați pe grupe.'
              : 'Copii adăugați de tine, încă neașezați pe grupe.'}
          </p>
          <ul className="divide-y divide-slate-100">
            {faraGrupa.map((c, i) => (
              <li key={c.id} className="flex flex-wrap items-center justify-between gap-3 py-2">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-5 text-xs font-semibold text-slate-400 tabular-nums">{i + 1}</span>
                  <span className="text-sm font-medium text-slate-900">{c.nume}</span>
                  <SedinteRamase n={c.ramase} />
                  {esteScoala ? null : (
                    <Link
                      href={`/cursanti/${c.id}`}
                      className="text-xs font-medium text-blue-600 hover:underline whitespace-nowrap"
                    >
                      Progres
                    </Link>
                  )}
                </div>
                {data.grupe.length > 0 ? (
                  <select
                    value=""
                    onChange={e => {
                      if (e.target.value) void muta(c.id, e.target.value)
                    }}
                    className="rounded-lg border border-slate-200 px-2 py-1 text-xs bg-white"
                  >
                    <option value="">Pune în grupa…</option>
                    {data.grupe.map(g => (
                      <option key={g.id} value={g.id}>
                        {g.nume}
                      </option>
                    ))}
                  </select>
                ) : null}
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </div>
  )
}
