'use client'

import { cursuri, module, lectii } from '@/lib/mockData'
import { notFound, useParams } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, Check, Lock, BookOpen } from 'lucide-react'
import SedinteRamaseElev from '@/components/SedinteRamaseElev'
import ModulNivelBadge from '@/components/ModulNivelBadge'
import { useElevCursantId } from '@/hooks/useElevCursantId'
import { lectiiAccesibile, useProgresCursant } from '@/hooks/useProgresCursant'
import { accesuriExpirate, dataRo, esteActiv, zileRamase } from '@/lib/autodidact'

export default function InvataCursPage() {
  const params = useParams<{ cursId: string }>()
  const cursId = params.cursId
  const cursantId = useElevCursantId()
  const { data, loading } = useProgresCursant(cursantId)

  const curs = cursuri.find(c => c.id === cursId)

  if (!cursantId || loading) return <p className="text-slate-400">Se încarcă…</p>
  if (data?.pauza_scoala) {
    return (
      <div className="text-center py-16">
        <h1 className="text-xl font-bold text-slate-800 mb-2">Lecțiile sunt în pauză</h1>
        <p className="text-slate-500 text-sm mb-6">Contul rămâne deschis. Lecțiile se redeschid după plată.</p>
        <Link href="/invata" className="text-sky-600 text-sm font-medium">
          ← Înapoi
        </Link>
      </div>
    )
  }
  if (!curs) notFound()

  const azi = new Date().toISOString().slice(0, 10)
  const autodidactActiv = (data?.autodidact ?? []).filter(
    a => a.curs_id === cursId && esteActiv(a, azi),
  )
  const autodidactExpirat = accesuriExpirate(
    (data?.autodidact ?? []).filter(a => a.curs_id === cursId),
    azi,
  )
  const bifate = new Set((data?.progres ?? []).filter(p => p.bifat).map(p => p.lectie_id))
  const { deschise, pauzaSold } = lectiiAccesibile(data)
  const insc = (data?.inscrieri ?? []).find(i => i.curs_id === cursId && i.activ)
  const modulActivId = insc?.modul_activ_id ?? null
  const modulActiv = module.find(m => m.id === modulActivId)

  const isUnlocked = (lectieId: string) => deschise.has(lectieId)
  const isBifata = (lectieId: string) => bifate.has(lectieId)

  const moduleCurs = module
    .filter(m => m.curs_id === cursId)
    .sort((a, b) => a.ordine - b.ordine)
    .map(m => ({
      ...m,
      lectii: lectii.filter(l => l.modul_id === m.id).sort((a, b) => a.ordine - b.ordine),
    }))

  const moduleTrecute = moduleCurs.filter(
    m => m.id !== modulActivId && m.lectii.some(l => isBifata(l.id)),
  )

  const renderLectie = (
    l: { id: string; titlu: string; ordine: number },
    opts: { showLocked: boolean },
  ) => {
    const unlockedL = isUnlocked(l.id)
    const inPauza = !unlockedL && pauzaSold && isBifata(l.id)
    if (!unlockedL && !inPauza && !opts.showLocked) return null

    const inner = (
      <div className="flex items-center gap-3 p-3 rounded-xl bg-white border border-slate-100">
        <span
          className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 ${
            unlockedL ? 'text-white' : 'bg-slate-100 text-slate-400'
          }`}
          style={unlockedL ? { backgroundColor: curs.culoare } : undefined}
        >
          {unlockedL ? <Check size={14} /> : <Lock size={14} />}
        </span>
        <span
          className={`text-sm font-medium flex-1 ${
            unlockedL ? 'text-slate-800' : 'text-slate-400'
          }`}
        >
          {l.titlu}
        </span>
        <span className={`text-[10px] uppercase ${inPauza ? 'text-amber-500' : 'text-slate-300'}`}>
          {inPauza ? 'pauză' : 'lecție'}
        </span>
      </div>
    )

    return (
      <li key={l.id}>
        {unlockedL ? (
          <Link
            href={`/invata/${cursId}/${l.id}`}
            className="block hover:shadow-sm transition-all rounded-xl"
          >
            {inner}
          </Link>
        ) : (
          <div className="opacity-70 cursor-not-allowed">{inner}</div>
        )}
      </li>
    )
  }

  return (
    <div>
      <Link
        href="/invata"
        className="inline-flex items-center gap-2 text-slate-500 hover:text-slate-800 text-sm mb-6"
      >
        <ArrowLeft size={16} /> Înapoi la cursuri
      </Link>

      <div className="flex items-start justify-between gap-4 mb-2">
        <div className="flex items-center gap-3 min-w-0 flex-1">
          <div className="w-3 h-10 rounded-full flex-shrink-0" style={{ backgroundColor: curs.culoare }} />
          <div className="min-w-0">
            <h1 className="text-3xl font-bold text-slate-900">{curs.nume}</h1>
            <p className="text-slate-500 text-sm">{curs.descriere}</p>
          </div>
        </div>
        <div className="flex-shrink-0">
          <SedinteRamaseElev cursantId={cursantId} />
        </div>
      </div>

      {pauzaSold && (
        <p className="mt-4 rounded-xl border border-amber-100 bg-amber-50 px-3.5 py-2 text-sm text-amber-900">
          ⏸️ Lecțiile de acasă sunt în pauză până se reînnoiește abonamentul. Spune-i părintelui 😊
        </p>
      )}

      {autodidactActiv.map(a => (
        <p
          key={a.id}
          className="mt-4 rounded-xl border border-fuchsia-100 bg-fuchsia-50 px-3.5 py-2 text-sm text-fuchsia-900"
        >
          🚀 <strong>Autodidact:</strong> {module.find(m => m.id === a.modul_id)?.nume} — toate lecțiile sunt
          deschise încă {zileRamase(a, azi)} {zileRamase(a, azi) === 1 ? 'zi' : 'zile'} (până pe{' '}
          {new Date(`${a.data_sfarsit}T12:00:00`).toLocaleDateString('ro-RO')}).
          {zileRamase(a, azi) <= 5 && (
            <>
              {' '}
              Îți place? Spune-i părintelui să reînnoiască accesul înainte să expire, ca să continui fără
              pauză 🚀
            </>
          )}
        </p>
      ))}

      {autodidactExpirat.map(a => (
        <p
          key={a.id}
          className="mt-4 rounded-xl border border-amber-100 bg-amber-50 px-3.5 py-2 text-sm text-amber-900"
        >
          ⏳ <strong>Autodidact:</strong> accesul la {module.find(m => m.id === a.modul_id)?.nume} a expirat
          pe {dataRo(a.data_sfarsit)}, deci lecțiile sunt închise. Spune-i părintelui să îl reînnoiască, ca să
          poți continua 😊
        </p>
      ))}

      {!modulActiv ? (
        <p className="mt-8 text-slate-400">Profesorul nu ți-a asociat încă un modul.</p>
      ) : (
        <div className="mt-8 space-y-10">
          <section>
            <div className="flex items-center justify-between mb-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-emerald-600 mb-0.5">
                  Modulul tău acum
                </p>
                <h2 className="font-bold text-slate-900 inline-flex flex-wrap items-center gap-2">
                  {modulActiv.nume}
                  {'nivel' in modulActiv ? (
                    <ModulNivelBadge nivel={modulActiv.nivel} />
                  ) : null}
                </h2>
                {'descriere' in modulActiv && modulActiv.descriere ? (
                  <p className="text-sm text-slate-500 mt-0.5 max-w-xl">{modulActiv.descriere}</p>
                ) : null}
                <p className="text-xs text-slate-400 mt-1">
                  {
                    lectii
                      .filter(l => l.modul_id === modulActiv.id)
                      .filter(l => isBifata(l.id)).length
                  }
                  /{lectii.filter(l => l.modul_id === modulActiv.id).length} lecții deblocate
                </p>
              </div>
            </div>

            <ul className="space-y-2">
              {lectii
                .filter(l => l.modul_id === modulActiv.id)
                .sort((a, b) => a.ordine - b.ordine)
                .map(l => renderLectie(l, { showLocked: true }))}
            </ul>
          </section>

          {moduleTrecute.length > 0 && (
            <section>
              <div className="flex items-center gap-2 mb-4">
                <BookOpen size={16} className="text-slate-400" />
                <h2 className="font-bold text-slate-800">Module trecute — poți recapitula</h2>
              </div>

              <div className="space-y-6">
                {moduleTrecute.map(modul => {
                  const unlockedL = modul.lectii.filter(l => isBifata(l.id))
                  return (
                    <div key={modul.id}>
                      <h3 className="text-sm font-semibold text-slate-600 mb-0.5 inline-flex flex-wrap items-center gap-2">
                        {modul.nume}
                        {'nivel' in modul ? <ModulNivelBadge nivel={modul.nivel} /> : null}
                        <span className="text-xs font-normal text-slate-400">
                          {unlockedL.length} lecții
                        </span>
                      </h3>
                      {'descriere' in modul && modul.descriere ? (
                        <p className="text-xs text-slate-400 mb-2 max-w-xl">{modul.descriere}</p>
                      ) : (
                        <div className="mb-2" />
                      )}
                      <ul className="space-y-2">
                        {modul.lectii.map(l => renderLectie(l, { showLocked: false }))}
                      </ul>
                    </div>
                  )
                })}
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  )
}
