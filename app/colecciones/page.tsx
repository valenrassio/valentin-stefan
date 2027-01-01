import type { Metadata } from 'next'
import { Lista } from '@/components/Colecciones'
export const metadata: Metadata = { title: 'Colecciones' }
export default function Pagina() { return <section className="bloque"><h1 data-ap>Colecciones</h1><Lista /></section> }
