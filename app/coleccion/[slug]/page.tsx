import type { Metadata } from 'next'
import Coleccion from '@/components/Colecciones'
import { COLECCIONES } from '@/lib/cliente'

type Props = { params: Promise<{ slug: string }> }
export const dynamicParams = false
export const generateStaticParams = () => COLECCIONES.map(({ slug }) => ({ slug }))
export async function generateMetadata({ params }: Props): Promise<Metadata> { const { slug } = await params; return { title: COLECCIONES.find((c) => c.slug === slug)?.nombre } }
export default async function Pagina({ params }: Props) { return <Coleccion slug={(await params).slug} /> }
