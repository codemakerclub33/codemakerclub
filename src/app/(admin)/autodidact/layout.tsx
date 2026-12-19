'use client'

import RequireAuth from '@/components/RequireAuth'

export default function AutodidactLayout({ children }: { children: React.ReactNode }) {
  return (
    <RequireAuth roles={['admin', 'profesor']} fallback="/admin">
      {children}
    </RequireAuth>
  )
}
