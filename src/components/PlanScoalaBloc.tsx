'use client'

import { useState } from 'react'
import {
  etichetaMod,
  leiPlan,
  type LunaPlan,
  type ModFacturare,
} from '@/lib/planScoala'
import { LUNI_RO } from '@/lib/incasari'
import type { PlanScoalaEcran } from '@/app/actions/planScoala'
import {
  ingheataLunaCurentaAction,
  inregistreazaPlataPlanAction,
  punePauzaCursuriAction,
  schimbaModFacturareAction,
} from '@/app/actions/planScoala'
import ConfirmButton from '@/components/ConfirmButton'

function lunaNume(luna: number) {
  return LUNI_RO[luna - 1] ?? String(luna)
}

function RandLuna({
  luna,
  admin,
  scoalaId,
  onDone,
}: {
  luna: LunaPlan
  admin: boolean
  scoalaId: string
  onDone: () => Promise<void>
}) {
  const [dataPlata, setDataPlata] = useState(new Date().toISOString().slice(0, 10))
  const [metoda, setMetoda] = useState<'cash' | 'transfer' | 'card'>('transfer')
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)

  return (
    <li className="rounded-xl bg-slate-50 px-4 py-3">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-slate-900">
            {lunaNume(luna.luna)} {luna.an}
          </p>
          <p className="text-xs text-slate-500 mt-0.5">
            {luna.copii === 1 ? '1 copil' : `${luna.copii} copii`} · înghețată pe {luna.data_inghet}
          </p>
          <p className="text-sm text-slate-700 mt-1">
            Net {leiPlan(luna.net)} · TVA {leiPlan(luna.tva)} · Total {leiPlan(luna.total)}
          </p>
        </div>
        <span
          className={`text-xs font-semibold px-2 py-1 rounded-full ${
            luna.stare === 'platita' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-800'
          }`}
        >
          {luna.stare === 'platita' ? 'Plătită' : 'Scadentă'}
        </span>
      </div>
      {luna.stare === 'platita' ? (
        <p className="text-xs text-slate-500 mt-2">
          Plătită pe {luna.plata_data} · {leiPlan(luna.plata_suma ?? luna.total)} · {luna.plata_metoda}
        </p>
      ) : admin ? (
        <form
          className="mt-3 flex flex-wrap items-end gap-2"
          onSubmit={e => {
            e.preventDefault()
            setSaving(true)
            setError(null)
            void inregistreazaPlataPlanAction({
              scoalaId,
              an: luna.an,
              luna: luna.luna,
              data_plata: dataPlata,
              suma: luna.total,
              metoda,
            }).then(async r => {
              setSaving(false)
              if (!r.ok) setError(r.error)
              else await onDone()
            })
          }}
        >
          <label className="text-xs text-slate-500">
            Data
            <input
              type="date"
              value={dataPlata}
              onChange={e => setDataPlata(e.target.value)}
              className="mt-1 block rounded-lg border border-slate-200 px-2 py-1.5 text-sm"
              required
            />
          </label>
          <label className="text-xs text-slate-500">
            Metoda
            <select
              value={metoda}
              onChange={e => setMetoda(e.target.value as 'cash' | 'transfer' | 'card')}
              className="mt-1 block rounded-lg border border-slate-200 px-2 py-1.5 text-sm"
            >
              <option value="transfer">Transfer</option>
              <option value="cash">Cash</option>
              <option value="card">Card</option>
            </select>
          </label>
          <p className="text-sm font-semibold text-slate-900 pb-1.5">{leiPlan(luna.total)}</p>
          <button
            type="submit"
            disabled={saving}
            className="text-sm font-semibold bg-blue-600 text-white rounded-xl px-3 py-1.5 disabled:opacity-50"
          >
            {saving ? 'Salvez…' : 'Înregistrează plata'}
          </button>
          {error ? <p className="w-full text-sm text-red-600">{error}</p> : null}
        </form>
      ) : null}
    </li>
  )
}

export default function PlanScoalaBloc({
  plan,
  admin,
  onDone,
}: {
  plan: PlanScoalaEcran
  admin: boolean
  onDone: () => Promise<void>
}) {
  const [mod, setMod] = useState<ModFacturare>(plan.mod_facturare)
  const [ingheata, setIngheata] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const restante = plan.luni.filter(l => l.stare === 'scadenta')
  const neplatit = restante.reduce((s, l) => s + l.total, 0)

  return (
    <section className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 mb-6">
      <h2 className="font-bold text-slate-900 text-lg mb-1">Plan de școală</h2>
      <p className="text-sm text-slate-400 mb-4">
        10 lei/copil/lună + TVA 21%, minim 300 lei + TVA. Suma lunii se îngheață pe 1, ora României.
      </p>

      {admin ? (
        <form
          className="flex flex-wrap items-end gap-3 mb-4"
          onSubmit={e => {
            e.preventDefault()
            setError(null)
            void schimbaModFacturareAction({
              scoalaId: plan.scoalaId,
              mod,
              ingheataLunaCurenta: mod === 'plan' && ingheata,
            }).then(async r => {
              if (!r.ok) setError(r.error)
              else await onDone()
            })
          }}
        >
          <label className="text-sm">
            <span className="text-slate-500 block mb-1">Mod de facturare</span>
            <select
              value={mod}
              onChange={e => setMod(e.target.value as ModFacturare)}
              className="rounded-xl border border-slate-200 px-3 py-2 text-sm"
            >
              <option value="atelier">Atelier</option>
              <option value="plan">Plan de școală</option>
            </select>
          </label>
          {mod === 'plan' && plan.mod_facturare !== 'plan' ? (
            <label className="text-sm text-slate-600 flex items-center gap-2 pb-2">
              <input type="checkbox" checked={ingheata} onChange={e => setIngheata(e.target.checked)} />
              Îngheață luna curentă o dată
            </label>
          ) : null}
          <button type="submit" className="text-sm font-semibold bg-slate-900 text-white rounded-xl px-4 py-2">
            Salvează modul
          </button>
        </form>
      ) : (
        <p className="text-sm text-slate-700 mb-4">Mod: {etichetaMod(plan.mod_facturare)}</p>
      )}

      {plan.pauza_cursuri ? (
        <p className="mb-4 rounded-xl border border-amber-100 bg-amber-50 px-3.5 py-2 text-sm text-amber-900">
          Școala este în pauză. Cursurile sunt oprite până la înregistrarea plății. Contul de școală rămâne
          deschis. Suma neplătită: {leiPlan(neplatit)}.
        </p>
      ) : null}

      {plan.mod_facturare === 'plan' ? (
        <>
          {plan.prima_luna_asteapta_inghet ? (
            <p className="text-sm text-slate-600 mb-4">
              Prima sumă apare după îngheț. Fără înghețarea lunii curente, prima sumă apare pe 1 ale lunii
              următoare.
            </p>
          ) : null}

          {plan.luna_curenta ? (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-4">
              <div className="rounded-xl bg-slate-50 p-3">
                <p className="text-xs text-slate-400">Copii înghețați</p>
                <p className="text-xl font-bold text-slate-900">{plan.luna_curenta.copii}</p>
              </div>
              <div className="rounded-xl bg-slate-50 p-3">
                <p className="text-xs text-slate-400">Net</p>
                <p className="text-xl font-bold text-slate-900">{leiPlan(plan.luna_curenta.net)}</p>
              </div>
              <div className="rounded-xl bg-slate-50 p-3">
                <p className="text-xs text-slate-400">TVA 21%</p>
                <p className="text-xl font-bold text-slate-900">{leiPlan(plan.luna_curenta.tva)}</p>
              </div>
              <div className="rounded-xl bg-slate-50 p-3">
                <p className="text-xs text-slate-400">Total</p>
                <p className="text-xl font-bold text-slate-900">{leiPlan(plan.luna_curenta.total)}</p>
              </div>
            </div>
          ) : null}

          {admin && plan.poate_ingheta_luna_curenta ? (
            <button
              type="button"
              className="mb-4 text-sm font-semibold text-blue-600 hover:underline"
              onClick={() => {
                void ingheataLunaCurentaAction(plan.scoalaId).then(async r => {
                  if (!r.ok) setError(r.error)
                  else await onDone()
                })
              }}
            >
              Îngheață luna curentă
            </button>
          ) : null}

          {admin && restante.length > 0 && !plan.pauza_cursuri ? (
            <div className="mb-4">
              <ConfirmButton
                label="Pune pauză la cursuri"
                intrebare="Pui pauză la cursurile acestei școli? Profesorii nu deschid lecții și nu bifează progres. Copiii nu deschid lecții. Datele rămân."
                confirmLabel="Da, pune pauză"
                onConfirm={() => {
                  void punePauzaCursuriAction(plan.scoalaId).then(async r => {
                    if (!r.ok) setError(r.error)
                    else await onDone()
                  })
                }}
              />
            </div>
          ) : null}

          {plan.luni.length > 0 ? (
            <ul className="space-y-2">
              {plan.luni.map(l => (
                <RandLuna
                  key={`${l.an}-${l.luna}`}
                  luna={l}
                  admin={admin}
                  scoalaId={plan.scoalaId}
                  onDone={onDone}
                />
              ))}
            </ul>
          ) : null}
        </>
      ) : (
        <p className="text-sm text-slate-500">
          Școala e pe atelier: pachete de ședințe pe copil. Lunile de plan deja înghețate rămân mai jos, dacă
          există.
        </p>
      )}

      {plan.mod_facturare !== 'plan' && plan.luni.length > 0 ? (
        <ul className="space-y-2 mt-4">
          {plan.luni.map(l => (
            <RandLuna
              key={`${l.an}-${l.luna}`}
              luna={l}
              admin={admin}
              scoalaId={plan.scoalaId}
              onDone={onDone}
            />
          ))}
        </ul>
      ) : null}

      {error ? <p className="text-sm text-red-600 mt-3">{error}</p> : null}
    </section>
  )
}
