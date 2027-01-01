'use client'
import Link from 'next/link'
import { COLECCIONES } from '@/lib/cliente'
import { foto } from '@/lib/datos'
import { useTienda } from '@/lib/tienda'
import Tarjeta from './Tarjeta'

/** Las colecciones que tienen alguna pieza a la vista. */
export function Lista({ menos }: { menos?: string }) {
  const { joyas } = useTienda()
  const con = COLECCIONES.filter((c) => c.slug !== menos && joyas.some((x) => x.visible && x.coleccion === c.slug))
  return (
    <div className="colecciones">
      {con.map((c, i) => (
        <Link key={c.slug} href={`/coleccion/${c.slug}/`} data-ap="foto" style={{ '--i': i } as React.CSSProperties}>
          <div className="recorte"><img src={foto(c.img)} alt="" loading="lazy" /></div><h3>{c.nombre}</h3><p>{c.frase}</p>
        </Link>
      ))}
    </div>
  )
}

export default function Coleccion({ slug }: { slug: string }) {
  const { joyas } = useTienda()
  const c = COLECCIONES.find((x) => x.slug === slug)!
  const piezas = joyas.filter((x) => x.visible && x.coleccion === slug)
  return (
    <>
      <div className="partida">
        <div className="recorte" data-ap="foto"><img src={foto(c.img)} alt="" /></div>
        <div className="partida-texto"><p data-ap>Colección</p><h1 data-ap>{c.nombre}</h1><p data-ap>{c.frase}</p></div>
      </div>
      {piezas.length ? <div className="grilla tres">{piezas.map((x, i) => <Tarjeta key={x.id} joya={x} orden={i % 3} />)}</div>
        : <p className="vacio">Esta colección no tiene piezas por ahora. <Link href="/joyas/">Ver todas las joyas</Link></p>}
      <section className="bloque"><h2 data-ap>Otras colecciones</h2><Lista menos={slug} /></section>
    </>
  )
}
