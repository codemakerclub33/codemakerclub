import AbonamenteLista from '@/components/AbonamenteLista'

export default async function AbonamentePage({
  searchParams,
}: {
  searchParams: Promise<{ sold?: string | string[] }>
}) {
  const { sold } = await searchParams
  const soldInitial = sold === 'scazut' ? 'scazut' : 'toti'
  return <AbonamenteLista soldInitial={soldInitial} />
}
