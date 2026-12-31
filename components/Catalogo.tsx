'use client'
import Link from 'next/link'
import { useState } from 'react'
import { cliente, TIPOS } from '@/lib/cliente'
import { tipoAUrl, type Tipo } from '@/lib/datos'
import { useTienda } from '@/lib/tienda'
import Tarjeta from './Tarjeta'

const limpio = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')

export default function Catalogo({ tipo }: { tipo?: Tipo }) {
  const { joyas, wa } = useTienda()
  const [q, setQ] = useState('')
  const busca = limpio(q.trim())
  const lista = joyas.filter((x) => x.visible && (!tipo || x.tipo === tipo) && limpio(`${x.nombre} ${x.tipo} ${x.material}`).includes(busca))
  const mezclado = !tipo && !busca
  let grandes = 0
  return (
    <>
      <div className="catalogo-cabeza" data-ap>
        <h1>{tipo ?? 'Joyas'}</h1>
        <label>Buscar<input type="search" value={q} onChange={(e) => setQ(e.target.value)} /></label>
      </div>
      <nav className="filtros" aria-label="Tipo de joya" data-ap style={{ '--i': 1 } as React.CSSProperties}>
        <Link href="/joyas/" aria-current={tipo ? undefined : 'page'}>Todo</Link>
        {TIPOS.map((t) => <Link key={t} href={`/joyas/${tipoAUrl(t)}/`} aria-current={t === tipo ? 'page' : undefined}>{t}</Link>)}
      </nav>
      {!lista.length && <p className="vacio">No hay piezas {busca ? 'con esa búsqueda' : 'cargadas en este tipo'}. <a href={wa(`${cliente.saludo} estoy buscando una pieza: ${q || tipo}`)} target="_blank" rel="noopener">Escribinos</a> y te decimos si está en el local.</p>}
      <div className="grilla">
        {lista.map((x, i) => {
          const ancha = mezclado && !!x.destacada && !!x.ancha
          const grande = mezclado && !!x.destacada && !ancha
          const clase = ancha ? 'ancha' : grande ? (grandes++ % 2 ? 'grande derecha' : 'grande') : ''
          return <Tarjeta key={x.id} joya={x} orden={i % 4} clase={clase} ancha={ancha} />
        })}
      </div>
    </>
  )
}
