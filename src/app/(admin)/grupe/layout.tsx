'use client'

import RequireAuth from '@/components/RequireAuth'

export default function GrupeLayout({ children }: { children: React.ReactNode }) {
  return (
    <RequireAuth roles={['profesor', 'scoala']} fallback="/admin">
      {children}
    </RequireAuth>
  )
}
