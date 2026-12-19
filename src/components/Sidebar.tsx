'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import {
  Users,
  BookOpen,
  LayoutDashboard,
  CreditCard,
  ChevronRight,
  LogOut,
  GraduationCap,
  School,
  Layers,
  Inbox,
  MessageSquareHeart,
  Rocket,
} from 'lucide-react'
import { getSession, logoutClient } from '@/lib/auth'
import { useEffect, useState } from 'react'
import BrandLogo from '@/components/BrandLogo'
import { usePermisiuni } from '@/hooks/usePermisiuni'

const navItems: {
  href: string
  label: string
  icon: typeof LayoutDashboard
  roles?: Array<'admin' | 'profesor' | 'scoala'>
  /** Vizibil doar dacă profesorul are permisiunea (adminul o are mereu). */
  permisiune?: 'vede_autodidact'
}[] = [
  { href: '/admin', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/cursanti', label: 'Cursanți', icon: Users },
  { href: '/grupe', label: 'Grupe', icon: Layers, roles: ['profesor', 'scoala'] },
  { href: '/cursuri', label: 'Lecții', icon: BookOpen, roles: ['admin', 'profesor'] },
  { href: '/scoli', label: 'Școala', icon: School, roles: ['scoala'] },
  { href: '/autodidact', label: 'Autodidact', icon: Rocket, permisiune: 'vede_autodidact', roles: ['admin', 'profesor'] },
  { href: '/abonamente', label: 'Abonamente & Plăți', icon: CreditCard },
  { href: '/cereri', label: 'Cereri', icon: Inbox, roles: ['admin'] },
  { href: '/feedback', label: 'Feedback', icon: MessageSquareHeart, roles: ['admin'] },
  { href: '/profesori', label: 'Profesori', icon: GraduationCap, roles: ['admin'] },
  { href: '/scoli', label: 'Școli', icon: School, roles: ['admin'] },
]

export default function Sidebar() {
  const pathname = usePathname()
  const router = useRouter()
  const [adminName, setAdminName] = useState('')
  const [rolLabel, setRolLabel] = useState('Admin')
  const [rol, setRol] = useState<'admin' | 'profesor' | 'scoala' | null>(null)
  const [scoalaId, setScoalaId] = useState('')

  useEffect(() => {
    const s = getSession()
    if (s?.rol === 'admin' || s?.rol === 'profesor' || s?.rol === 'scoala') {
      setAdminName(s.nume)
      setRol(s.rol)
      setRolLabel(s.rol === 'profesor' ? 'Profesor' : s.rol === 'scoala' ? s.nume || 'Școală' : 'Admin')
      if (s.rol === 'scoala' && s.scoala_id) setScoalaId(s.scoala_id)
    }
  }, [])

  const perm = usePermisiuni()
  const visibleNav = navItems.filter(
    item =>
      (!item.roles || (rol != null && item.roles.includes(rol))) &&
      (!item.permisiune || perm?.[item.permisiune] === true),
  )

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-slate-900 text-white flex flex-col shadow-xl z-50">
      <div className="p-6 border-b border-slate-700">
        <div className="flex items-center gap-3">
          <BrandLogo size="sm" href="/admin" />
          <div>
            <h1 className="font-bold text-lg leading-tight">Code Maker Club</h1>
            <p className="text-slate-400 text-xs">
              {rol === 'profesor' ? 'Profesor' : rol === 'scoala' ? adminName || 'Școală' : adminName || rolLabel}
            </p>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-1">
        {visibleNav.map(({ href, label, icon: Icon }) => {
          const destinatie = href === '/scoli' && rol === 'scoala' && scoalaId ? `/scoli/${scoalaId}` : href
          const active =
            href === '/admin'
              ? pathname === '/admin'
              : pathname === href || pathname.startsWith(href)
          return (
            <Link
              key={href}
              href={destinatie}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all group ${
                active
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30'
                  : 'text-slate-400 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <Icon size={18} />
              <span className="font-medium">{label}</span>
              {active && <ChevronRight size={14} className="ml-auto" />}
            </Link>
          )
        })}
      </nav>

      <div className="p-4 border-t border-slate-700 space-y-2">
        <button
          type="button"
          onClick={() => {
            void logoutClient().then(() => router.replace('/login'))
          }}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:bg-slate-800 hover:text-white transition-all"
        >
          <LogOut size={18} />
          <span className="font-medium">Ieșire</span>
        </button>
        <p className="text-slate-500 text-xs text-center">© 2026 Code Maker Club</p>
      </div>
    </aside>
  )
}
