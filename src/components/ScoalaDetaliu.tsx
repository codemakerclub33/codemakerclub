'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Banknote, ChevronDown, ChevronRight, Download, Users, UserRound } from 'lucide-react'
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
import ConfirmButton from '@/components/ConfirmButton'
import { culoareSold } from '@/lib/soldSedinte'
import {
  LUNI_RO,
  aniDisponibili,
  descarcaPdfIncasari,
  filtreazaPlatiPerioada,
  totalSiPeMetode,
} from '@/lib/incasari'

const copiiText = (n: number) => (n === 1 ? '1 copil' : `${n} copii`)
const grupeText = (n: number) => (n === 1 ? '1 grupă' : `${n} grupe`)
const profesoriText = (n: number) => (n === 1 ? '1 profesor' : `${n} profesori`)

const card = 'bg-white rounded-2xl shadow-sm border border-slate-100 p-6 mb-6'

function lei(suma: number) {
  const rotunjit = Math.round(suma * 100) / 100
  const text = Number.isInteger(rotunjit)
    ? String(rotunjit)
    : rotunjit.toLocaleString('ro-RO', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
  return `${text} lei`
}

function platiText(n: number) {
  return n === 1 ? '1 plată' : `${n} plăți`
}

function SedinteRamase({ n }: { n: number | null }) {
  if (n == null) return <span className="text-xs text-slate-300">—</span>
  const text = n === 1 ? '1 rămasă' : `${n} rămase`
  return <span className={`text-xs font-semibold tabular-nums whitespace-nowrap ${culoareSold(n)}`}>{text}</span>
}

export default function ScoalaDetaliu({ scoalaId }: { scoalaId: string }) {
  const router = useRouter()
  const [data, setData] = useState<DetaliuScoala | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)
  const [deschise, setDeschise] = useState<Record<string, boolean>>({})
  const [profesorId, setProfesorId] = useState('')
  const [grupaNume, setGrupaNume] = useState('')
  const [grupaProfesor, setGrupaProfesor] = useState('')
  const acum = new Date()
  const [luna, setLuna] = useState(acum.getMonth())
  const [an, setAn] = useState(acum.getFullYear())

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
  const platiLuna = filtreazaPlatiPerioada(data.plati, luna, an)
  const incasatLuna = totalSiPeMetode(platiLuna).total
  const incasatTotal = data.plati.reduce((s, p) => s + p.suma, 0)
  const ani = aniDisponibili(data.plati)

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
        <ConfirmButton
          label="Șterge școala"
          intrebare="Ștergi școala? Copiii se întorc la atelier."
          className="text-sm text-red-600 hover:underline"
          onConfirm={() => {
            void stergeScoalaAction(data.id).then(rez => {
              if (!rez.ok) setError(rez.error)
              else router.push('/scoli')
            })
          }}
        />
      </div>

      {error ? <p className="text-sm text-red-600 mb-4">{error}</p> : null}

      <div className="flex flex-wrap items-end justify-end gap-2 mb-4">
        <label className="min-w-[140px]">
          <span className="text-xs font-medium text-slate-500 mb-1 block">Lună</span>
          <select
            value={luna}
            onChange={e => setLuna(Number(e.target.value))}
            className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm bg-white"
          >
            {LUNI_RO.map((nume, i) => (
              <option key={nume} value={i}>
                {nume}
              </option>
            ))}
          </select>
        </label>
        <label className="min-w-[100px]">
          <span className="text-xs font-medium text-slate-500 mb-1 block">An</span>
          <select
            value={an}
            onChange={e => setAn(Number(e.target.value))}
            className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm bg-white"
          >
            {ani.map(y => (
              <option key={y} value={y}>
                {y}
              </option>
            ))}
          </select>
        </label>
        <button
          type="button"
          onClick={() =>
            descarcaPdfIncasari({
              luna,
              an,
              plati: platiLuna,
              cursanti: data.plati.map(p => ({ id: p.cursant_id, prenume: p.prenume, nume: p.nume })),
              pentru: data.nume,
            })
          }
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 text-white text-sm font-medium hover:bg-slate-800"
        >
          <Download size={16} />
          PDF {LUNI_RO[luna]}
        </button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {(
          [
            { icon: Users, fond: 'bg-blue-50 text-blue-600', val: String(totalCopii), label: 'Copii', sub: 'în școală acum' },
            { icon: UserRound, fond: 'bg-amber-50 text-amber-600', val: String(data.faraGrupa.length), label: 'Fără grupă', sub: 'de așezat' },
            {
              icon: Banknote,
              fond: 'bg-emerald-50 text-emerald-600',
              val: lei(incasatLuna),
              label: 'Încasări luna',
              sub: `${LUNI_RO[luna]} ${an} · ${platiText(platiLuna.length)}`,
            },
            {
              icon: Banknote,
              fond: 'bg-teal-50 text-teal-600',
              val: lei(incasatTotal),
              label: 'Încasări totale',
              sub: platiText(data.plati.length),
            },
          ] as const
        ).map(c => (
          <div key={c.label} className="bg-white rounded-xl p-4 shadow-sm border border-slate-100">
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center mb-2.5 ${c.fond}`}>
              <c.icon size={18} />
            </div>
            <p className="text-2xl font-bold text-slate-900">{c.val}</p>
            <p className="text-slate-700 text-sm font-medium mt-0.5">{c.label}</p>
            <p className="text-slate-400 text-xs mt-0.5">{c.sub}</p>
          </div>
        ))}
      </div>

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
                <ConfirmButton
                  label="Scoate din școală"
                  intrebare={`Scoți pe ${p.nume} din școală? Contul rămâne.`}
                  confirmLabel="Da, scoate"
                  onConfirm={() => void actiune(scoateProfesorDinScoalaAction(data.id, p.id))}
                />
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
                    <span className="text-xs font-semibold text-slate-700">{copiiText(g.copii.length)}</span>
                    <span className="text-xs text-slate-500">{g.profesor}</span>
                  </button>
                  {deschisa ? (
                    <div className="px-4 pb-4">
                      {g.copii.length === 0 ? (
                        <p className="text-sm text-slate-400">Niciun copil în grupa asta.</p>
                      ) : (
                        <ul className="divide-y divide-slate-200 rounded-xl bg-white border border-slate-100">
                          {g.copii.map((c, i) => (
                            <li key={c.id} className="flex items-center gap-3 px-3 py-2">
                              <span className="w-5 text-xs font-semibold text-slate-400 tabular-nums">{i + 1}</span>
                              <span className="text-sm text-slate-900 min-w-0 flex-1">{c.nume}</span>
                              <SedinteRamase n={c.ramase} />
                              <Link
                                href={`/cursanti/${c.id}`}
                                className="text-xs font-medium text-blue-600 hover:underline whitespace-nowrap"
                              >
                                Progres
                              </Link>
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
                      <div className="mt-3">
                        <ConfirmButton
                          label="Șterge grupa"
                          intrebare={`Ștergi ${g.nume}? Copiii rămân în școală și la profesor, fără grupă.`}
                          onConfirm={() => void actiune(stergeGrupaAction(g.id))}
                        />
                      </div>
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
            {data.faraGrupa.map((c, i) => (
              <li key={c.id} className="flex flex-wrap items-center justify-between gap-3 py-2">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-5 text-xs font-semibold text-slate-400 tabular-nums">{i + 1}</span>
                  <span className="text-sm font-medium text-slate-900">{c.nume}</span>
                  <SedinteRamase n={c.ramase} />
                  <span className="text-xs text-slate-400">{c.profesor}</span>
                  <Link
                    href={`/cursanti/${c.id}`}
                    className="text-xs font-medium text-blue-600 hover:underline whitespace-nowrap"
                  >
                    Progres
                  </Link>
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
                  <ConfirmButton
                    label="Scoate din școală"
                    intrebare={`Scoți pe ${c.nume}? Se întoarce la atelier.`}
                    confirmLabel="Da, scoate"
                    onConfirm={() => void actiune(scoateCopilDinScoalaAction(c.id))}
                  />
                </div>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </div>
  )
}
