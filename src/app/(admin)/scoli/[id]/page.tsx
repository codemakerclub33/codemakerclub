import ScoalaDetaliu from '@/components/ScoalaDetaliu'

export default async function ScoalaPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  return <ScoalaDetaliu scoalaId={id} />
}
