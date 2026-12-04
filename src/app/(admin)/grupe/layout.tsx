'use client'

import RequireAuth from '@/components/RequireAuth'

export default function GrupeLayout({ children }: { children: React.ReactNode }) {
  return (
    <RequireAuth roles={['profesor']} fallback="/admin">
      {children}
    </RequireAuth>
  )
}
