'use client'
import { useSearchParams } from 'next/navigation'
import { Suspense } from 'react'
import Coleccion from '@/components/Colecciones'

// Las colecciones creadas en el panel no tienen página propia hasta volver a publicar.
function Ver() { return <Coleccion slug={useSearchParams().get('id') ?? ''} /> }
export default function Pagina() { return <Suspense><Ver /></Suspense> }
