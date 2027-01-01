import type { Metadata } from 'next'
import Joyero from '@/components/Joyero'
export const metadata: Metadata = { title: 'El joyero' }
export default function Pagina() { return <Joyero /> }
