'use client'

import RequireAuth from '@/components/RequireAuth'

export default function ScoliLayout({ children }: { children: React.ReactNode }) {
  return (
    <RequireAuth roles={['admin', 'scoala']} fallback="/admin">
      {children}
    </RequireAuth>
  )
}
