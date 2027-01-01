'use client'
import Link from 'next/link'
import { useState } from 'react'
import { precioDe, pesos } from '@/lib/precio'
import { useTienda } from '@/lib/tienda'
import Opciones from './Opciones'
import Tarjeta from './Tarjeta'

// Los cortes salen de los precios del día (un tercio de las piezas en cada uno): no quedan viejos con el dólar.
export default function Regalos() {
  const { joyas, ajustes, dias } = useTienda()
  const [elegido, setElegido] = useState(0)
  const visibles = joyas.filter((x) => x.visible).map((joya) => ({ joya, valor: precioDe(joya, ajustes, dias[0]) || 0 })).sort((a, b) => (a.valor || Infinity) - (b.valor || Infinity))
  const con = visibles.filter((x) => x.valor)
  const corte = (k: number) => Math.ceil(con[Math.ceil((con.length * k) / 3) - 1].valor / 10000) * 10000
  const topes = con.length >= 6 ? [...new Set([corte(1), corte(2)])] : []
  const nombres = ['Todos', ...topes.map((t) => `Hasta ${pesos(t)}`)]
  const tope = topes[elegido - 1]
  const lista = tope ? con.filter((x) => x.valor <= tope) : visibles
  return (
    <>
      <div className="catalogo-cabeza" data-ap><div><h1>Regalos</h1><p>De la más accesible a la más especial.</p></div></div>
      {topes.length > 0 && <div className="filtros"><Opciones titulo="Precio" valores={nombres} valor={nombres[elegido] ?? nombres[0]} elegir={(v) => setElegido(nombres.indexOf(v))} /></div>}
      <div className="grilla">{lista.map(({ joya }, i) => <Tarjeta key={joya.id} joya={joya} orden={i % 4} />)}</div>
      <section className="llamado">
        <h2 data-ap>Con su nombre</h2>
        <p data-ap>Una pieza a medida puede llevar grabado un nombre, una fecha o una inicial. Escribilo y mirá cómo queda.</p>
        <Link href="/a-medida/" className="boton" data-ap>Probar un grabado</Link>
      </section>
    </>
  )
}
