import type { Metadata } from 'next'
import { Great_Vibes } from 'next/font/google'
import AMedida from '@/components/AMedida'

const cursiva = Great_Vibes({ subsets: ['latin'], weight: '400', variable: '--f-cursiva' }) // solo para el grabado

export const metadata: Metadata = { title: 'A medida' }
export default function Pagina() { return <div className={cursiva.variable}><AMedida /></div> }
