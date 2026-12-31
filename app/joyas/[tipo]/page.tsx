import type { Metadata } from 'next'
import Catalogo from '@/components/Catalogo'
import { TIPOS } from '@/lib/cliente'
import { tipoAUrl, urlATipo } from '@/lib/datos'

type Props = { params: Promise<{ tipo: string }> }
export const dynamicParams = false
export const generateStaticParams = () => TIPOS.map((t) => ({ tipo: tipoAUrl(t) }))
export async function generateMetadata({ params }: Props): Promise<Metadata> { return { title: urlATipo((await params).tipo) } }
export default async function Pagina({ params }: Props) { return <Catalogo tipo={urlATipo((await params).tipo)} /> }
