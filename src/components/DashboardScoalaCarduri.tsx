'use client'

import Link from 'next/link'
import { AlertCircle, Banknote, School, UserRound, Users, UsersRound } from 'lucide-react'
import { cardDatoriePlanDashboard, leiPlan } from '@/lib/planScoala'
import { LUNI_RO, type PlataLike, incasariCopiiLunaSiTotal } from '@/lib/incasari'
import { aziRomania } from '@/lib/planScoala'
import type { PlanScoalaEcran } from '@/app/actions/planScoala'

function lei(suma: number) {
  return leiPlan(suma)
}

function faraGrupaText(n: number) {
  return n === 1 ? '1 fără grupă' : `${n} fără grupă`
}

function grupeText(n: number) {
  return n === 1 ? '1 grupă' : `${n} grupe`
}

type CardScoala = {
  key: string
  value: string
  label: string
  sub?: string
  icon: typeof Users
  color: string
  bg: string
  card: string
  href?: string
}

export default function DashboardScoalaCarduri({
  plan,
  plati,
  copiiScoala,
  faraGrupa,
  profesori,
  grupe,
  soldScazut,
}: {
  plan: PlanScoalaEcran | null
  plati: PlataLike[]
  copiiScoala: number
  faraGrupa: number
  profesori: number
  grupe: number
  soldScazut: number
}) {
  const datorie = cardDatoriePlanDashboard(plan)
  const azi = aziRomania()
  const incasari = incasariCopiiLunaSiTotal(plati, azi)
  const lunaNume = LUNI_RO[incasari.lunaIndex] ?? ''

  const cards: CardScoala[] = []

  if (datorie.fel !== 'ascuns') {
    cards.push({
      key: 'datorie',
      value: datorie.fel === 'asteapta' ? '—' : lei(datorie.total),
      label: 'De plată către Code Maker Club',
      sub:
        datorie.fel === 'asteapta'
          ? 'Suma apare pe 1 ale lunii următoare.'
          : datorie.fel === 'scadenta'
            ? 'Scadentă'
            : 'Plătită',
      icon: School,
      color:
        datorie.fel === 'scadenta'
          ? 'text-orange-600'
          : datorie.fel === 'platita'
            ? 'text-emerald-600'
            : 'text-slate-400',
      bg:
        datorie.fel === 'scadenta'
          ? 'bg-orange-100'
          : datorie.fel === 'platita'
            ? 'bg-emerald-100'
            : 'bg-slate-50',
      card:
        datorie.fel === 'scadenta'
          ? 'bg-orange-50 border-orange-200'
          : datorie.fel === 'platita'
            ? 'bg-emerald-50 border-emerald-200'
            : 'bg-white border-slate-100',
    })
  }

  cards.push(
    {
      key: 'copii-scoala',
      value: String(copiiScoala),
      label: 'Copii în școală',
      sub: faraGrupaText(faraGrupa),
      icon: UserRound,
      color: 'text-sky-600',
      bg: 'bg-sky-50',
      card: 'bg-white border-slate-100',
    },
    {
      key: 'incasat',
      value: lei(incasari.luna),
      label: 'Încasat de la copii',
      sub: `${lunaNume} ${incasari.an}`,
      icon: Banknote,
      color: 'text-emerald-600',
      bg: 'bg-emerald-50',
      card: 'bg-white border-slate-100',
    },
    {
      key: 'sold-scazut',
      value: String(soldScazut),
      label: 'Sold scăzut copii',
      icon: AlertCircle,
      color: soldScazut > 0 ? 'text-amber-500' : 'text-slate-400',
      bg: soldScazut > 0 ? 'bg-amber-100' : 'bg-slate-50',
      card: soldScazut > 0 ? 'bg-amber-50 border-amber-200' : 'bg-white border-slate-100',
      href: '/abonamente?sold=scazut',
    },
    {
      key: 'profesori-grupe',
      value: String(profesori),
      label: 'Profesori și grupe',
      sub: grupeText(grupe),
      icon: UsersRound,
      color: 'text-indigo-500',
      bg: 'bg-indigo-50',
      card: 'bg-white border-slate-100',
    },
  )

  return (
    <div className="grid grid-cols-2 gap-4 mb-6 lg:grid-cols-3 xl:grid-cols-5">
      {cards.map(({ key, value, label, sub, icon: Icon, color, bg, card, href }) => {
        const continut = (
          <>
            <div className={`w-10 h-10 ${bg} rounded-lg flex items-center justify-center mb-2.5`}>
              <Icon size={18} className={color} />
            </div>
            <p className="text-2xl font-bold text-slate-900">{value}</p>
            <p className="text-slate-700 text-sm font-medium mt-0.5">{label}</p>
            {sub ? <p className="text-slate-400 text-xs mt-0.5">{sub}</p> : null}
          </>
        )
        const clase = `rounded-xl p-4 shadow-sm border ${card}`
        if (href) {
          return (
            <Link
              key={key}
              href={href}
              className={`${clase} block hover:shadow-md transition-shadow`}
            >
              {continut}
            </Link>
          )
        }
        return (
          <div key={key} className={clase}>
            {continut}
          </div>
        )
      })}
    </div>
  )
}
