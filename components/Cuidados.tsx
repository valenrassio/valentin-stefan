'use client'
import Link from 'next/link'
import type { Consejo } from '@/lib/datos'
import { useTienda } from '@/lib/tienda'

const Tabla = ({ filas }: { filas: Consejo[] }) => <dl className="guia-lista">{filas.map((c, i) => <div key={i} data-ap><dt>{c.titulo}</dt><dd className="renglones">{c.texto}</dd></div>)}</dl>

export default function Cuidados() {
  const { ajustes } = useTienda()
  return (
    <section className="bloque">
      <h1 data-ap>Cuidados y medidas</h1>
      {ajustes.cuidadosIntro && <p data-ap className="renglones">{ajustes.cuidadosIntro}</p>}
      {ajustes.cuidados.length > 0 && <Tabla filas={ajustes.cuidados} />}
      {ajustes.medidas.length > 0 && <><h2 data-ap>Cómo tomar la medida</h2><Tabla filas={ajustes.medidas} /></>}
      <p data-ap><Link href="/a-medida/" className="subrayado">Pedir una pieza a medida</Link></p>
    </section>
  )
}
