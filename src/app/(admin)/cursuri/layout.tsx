'use client'

import RequireAuth from '@/components/RequireAuth'

/** Programa și lecțiile sunt pentru admin și profesori. Contul de școală rămâne pe administrare. */
export default function CursuriLayout({ children }: { children: React.ReactNode }) {
  return (
    <RequireAuth roles={['admin', 'profesor']} fallback="/admin">
      {children}
    </RequireAuth>
  )
}
