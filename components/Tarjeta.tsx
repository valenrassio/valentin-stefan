'use client'
import Link from 'next/link'
import { foto, urlJoya, type Joya } from '@/lib/datos'
import { useTienda } from '@/lib/tienda'
import { Corazon } from './Marco'

export default function Tarjeta({ joya, clase = '', orden = 0, ancha }: { joya: Joya; clase?: string; orden?: number; ancha?: boolean }) {
  const { seleccion, alternar, precio, ajustes } = useTienda()
  const valor = precio(joya)
  const elegida = seleccion.includes(joya.id)
  return (
    <article className={`tarjeta ${clase}`} data-ap style={{ '--i': orden } as React.CSSProperties}>
      <div className="tarjeta-foto">
        <Link href={urlJoya(joya)} tabIndex={-1} aria-hidden="true"><img src={foto((ancha && (joya.pagina === '/alianzas/' ? ajustes.alianzasImg : joya.ancha)) || joya.img)} alt="" loading="lazy" /></Link>
        <button onClick={() => alternar(joya.id)} aria-pressed={elegida} aria-label={`${elegida ? 'Quitar de' : 'Sumar a'} mi selección: ${joya.nombre}`}><Corazon lleno={elegida} /></button>
      </div>
      <div className="tarjeta-datos"><Link href={urlJoya(joya)}>{joya.nombre}</Link><span>{valor ? <b>{joya.gramosOro ? 'Desde ' : ''}{valor}</b> : joya.material}</span></div>
    </article>
  )
}

export function Fila({ titulo, joyas, href }: { titulo: string; joyas: Joya[]; href: string }) {
  if (!joyas.length) return null
  return (
    <section className="fila">
      <div className="fila-cabeza" data-ap><h2>{titulo}</h2><Link href={href}>Ver todo</Link></div>
      <div className="fila-piezas">{joyas.map((x, i) => <Tarjeta key={x.id} joya={x} orden={Math.min(i, 4)} />)}</div>
    </section>
  )
}
