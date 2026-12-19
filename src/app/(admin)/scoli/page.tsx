import { redirect } from 'next/navigation'
import ScoliPanel from '@/components/ScoliPanel'
import { getAuthSessionAction } from '@/app/actions/auth'
import { isSupabaseConfigured } from '@/lib/supabase/env'

export default async function ScoliPage() {
  if (isSupabaseConfigured()) {
    const auth = await getAuthSessionAction()
    if (auth?.rol === 'scoala') redirect(`/scoli/${auth.scoala_id}`)
  }
  return <ScoliPanel />
}
