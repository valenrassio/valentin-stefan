import type { Metadata } from 'next'
import Ficha from '@/components/Ficha'
import { joyasIniciales } from '@/lib/cliente'

type Props = { params: Promise<{ slug: string }> }
export const dynamicParams = false
export const generateStaticParams = () => joyasIniciales.map((x) => ({ slug: x.id }))
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  return { title: joyasIniciales.find((x) => x.id === slug)?.nombre }
}
export default async function Pagina({ params }: Props) { return <Ficha id={(await params).slug} /> }
