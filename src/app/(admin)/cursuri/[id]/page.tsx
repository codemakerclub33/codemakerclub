import { cursuri, module, lectii } from '@/lib/mockData'
import { hasLectieContent } from '@/lib/lectiiContent'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, BookOpen, ChevronRight, FileText } from 'lucide-react'
import ModulNivelBadge from '@/components/ModulNivelBadge'

export default async function CursDetaliuPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const curs = cursuri.find(c => c.id === id)
  if (!curs) notFound()

  const moduleCurs = module
    .filter(m => m.curs_id === id)
    .sort((a, b) => a.ordine - b.ordine)
    .map(m => ({
      ...m,
      lectii: lectii.filter(l => l.modul_id === m.id).sort((a, b) => a.ordine - b.ordine),
    }))

  const totalLectii = moduleCurs.reduce((s, m) => s + m.lectii.length, 0)

  return (
    <div>
      <div className="flex items-center gap-4 mb-8">
        <Link href="/cursuri" className="text-slate-400 hover:text-slate-600 transition-colors">
          <ArrowLeft size={22} />
        </Link>
        <div className="flex items-center gap-3">
          <div className="w-4 h-10 rounded-full" style={{ backgroundColor: curs.culoare }} />
          <div>
            <h1 className="text-3xl font-bold text-slate-900">{curs.nume}</h1>
            <p className="text-slate-400 text-sm">
              {moduleCurs.length} module · {totalLectii} lecții
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        {moduleCurs.map(modul => (
          <div key={modul.id} className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
            <div className="p-5 border-b border-slate-50 flex items-center gap-3">
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center"
                style={{ backgroundColor: `${curs.culoare}20` }}
              >
                <BookOpen size={16} style={{ color: curs.culoare }} />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 inline-flex flex-wrap items-center gap-2">
                  {modul.nume}
                  {'nivel' in modul ? <ModulNivelBadge nivel={modul.nivel} /> : null}
                </h3>
                {'descriere' in modul && modul.descriere ? (
                  <p className="text-sm text-slate-500 mt-0.5">{modul.descriere}</p>
                ) : null}
                <p className="text-slate-400 text-xs mt-0.5">{modul.lectii.length} lecții</p>
              </div>
            </div>
            <div className="p-3 space-y-1">
              {modul.lectii.map(l => {
                const areContinut = hasLectieContent(modul.id, l.ordine)
                return (
                  <Link
                    key={l.id}
                    href={`/cursuri/${id}/${l.id}`}
                    className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 hover:bg-slate-100 transition-colors group"
                  >
                    <span
                      className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 text-white"
                      style={{ backgroundColor: curs.culoare }}
                    >
                      {l.ordine}
                    </span>
                    <span className="text-sm font-medium text-slate-700 flex-1 group-hover:text-slate-900">
                      {l.titlu}
                    </span>
                    {areContinut ? (
                      <span className="hidden sm:inline-flex items-center gap-1 text-[11px] font-medium text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
                        <FileText size={10} /> Conținut
                      </span>
                    ) : (
                      <span className="hidden sm:inline text-[11px] text-slate-400">Doar titlu</span>
                    )}
                    <ChevronRight size={16} className="text-slate-300 group-hover:text-slate-500" />
                  </Link>
                )
              })}
            </div>
          </div>
        ))}
      </div>

      {id === 'c5' ? (
        <div className="mt-4 bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="p-5 border-b border-slate-50">
            <h3 className="font-bold text-slate-900">Proiecte profesor</h3>
            <p className="text-sm text-slate-500 mt-0.5">
              Exemple gata, de deschis lângă lucrarea copilului. Nu sunt lecții.
            </p>
          </div>
          <div className="p-3 space-y-1">
            {[
              ['/proiecte-profesor/clubul-animalelor/index.html', 'Clubul animalelor', 'Site-ul din modulul 5'],
              ['/proiecte-profesor/vanatoare/index.html', 'Vânătoare de monștri', 'Modulul 6, lecția 1'],
              ['/proiecte-profesor/clicker/index.html', 'Clicker', 'Modulul 6, lecția 2'],
              ['/proiecte-profesor/simon/index.html', 'Simon spune', 'Modulul 6, lecția 3'],
              ['/proiecte-profesor/cuvantul-zilei/index.html', 'Cuvântul zilei', 'Modulul 6, lecțiile 4 și 5'],
              ['/proiecte-profesor/minge/index.html', 'Mingea care sare', 'Modulul 6, lecția 6'],
              ['/proiecte-profesor/dino/index.html', 'Dino în deșert', 'Modulul 6, lecțiile 7 și 8'],
              ['/proiecte-profesor/pasarica/index.html', 'Păsărica zburătoare', 'Modulul 6, lecția 9'],
            ].map(([href, titlu, nota]) => (
              <a
                key={href}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 hover:bg-slate-100 transition-colors"
              >
                <span className="text-sm font-medium text-slate-700 flex-1">{titlu}</span>
                <span className="hidden sm:inline text-[11px] text-slate-400">{nota}</span>
                <ChevronRight size={16} className="text-slate-300" />
              </a>
            ))}
          </div>
        </div>
      ) : null}

      {id === 'c1' ? (
        <div className="mt-4 bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="p-5 border-b border-slate-50">
            <h3 className="font-bold text-slate-900">Proiecte profesor</h3>
            <p className="text-sm text-slate-500 mt-0.5">
              Exemplu gata, de compilat lângă programul copilului. Nu este lecție.
            </p>
          </div>
          <div className="p-3">
            <a
              href="/proiecte-cpp/index.html"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 hover:bg-slate-100 transition-colors"
            >
              <span className="text-sm font-medium text-slate-700 flex-1">Bătălia spațială</span>
              <span className="hidden sm:inline text-[11px] text-slate-400">Modulul 5</span>
              <ChevronRight size={16} className="text-slate-300" />
            </a>
          </div>
        </div>
      ) : null}

      {id === 'c4' ? (
        <div className="mt-4 bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="p-5 border-b border-slate-50">
            <h3 className="font-bold text-slate-900">Proiecte profesor</h3>
            <p className="text-sm text-slate-500 mt-0.5">
              Exemplu gata, de rulat lângă programul copilului. Nu este lecție.
            </p>
          </div>
          <div className="p-3">
            <a
              href="/proiecte-python/index.html"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 hover:bg-slate-100 transition-colors"
            >
              <span className="text-sm font-medium text-slate-700 flex-1">Apărătorii galaxiei</span>
              <span className="hidden sm:inline text-[11px] text-slate-400">Modulul 4</span>
              <ChevronRight size={16} className="text-slate-300" />
            </a>
          </div>
        </div>
      ) : null}
    </div>
  )
}
