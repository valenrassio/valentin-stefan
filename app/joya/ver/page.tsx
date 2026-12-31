'use client'
import { useSearchParams } from 'next/navigation'
import { Suspense } from 'react'
import Ficha from '@/components/Ficha'

function Ver() { return <Ficha id={useSearchParams().get('id') ?? ''} /> }
export default function Pagina() { return <Suspense><Ver /></Suspense> }
