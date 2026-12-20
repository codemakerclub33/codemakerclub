'use client'

import RequireAuth from '@/components/RequireAuth'
import PauzaCursuriGate from '@/components/PauzaCursuriGate'

/** Programa și lecțiile sunt pentru admin și profesori. Contul de școală rămâne pe administrare. */
export default function CursuriLayout({ children }: { children: React.ReactNode }) {
  return (
    <RequireAuth roles={['admin', 'profesor']} fallback="/admin">
      <PauzaCursuriGate>{children}</PauzaCursuriGate>
    </RequireAuth>
  )
}
