import type { Metadata } from 'next'
import Link from 'next/link'
export const metadata: Metadata = { title: 'Cuidados y medidas' }

const CUIDADOS = [
  ['Plata', 'Es normal que se oscurezca con el tiempo: no está dañada. Se limpia con un paño suave para plata. Guardala seca, en una bolsita cerrada y separada de otras piezas.'],
  ['Oro', 'Lavala con agua tibia, jabón neutro y un cepillo muy suave. Enjuagá y secá bien. Guardala aparte, porque se puede rayar con otras joyas.'],
  ['Perlas', 'Ponételas al final, después del perfume y las cremas. Al sacártelas, pasales un paño suave. No las dejes en remojo.'],
  ['Piedras', 'Evitá los golpes y los cambios bruscos de temperatura. Si notás que una piedra se mueve, no la uses hasta que la revise un joyero.'],
  ['Terminación oxidada', 'El tono oscuro es parte del diseño. No uses líquidos para limpiar plata, porque lo borran.'],
]
const MEDIDAS = [
  ['Anillo', 'Rodeá la base del dedo con un hilo o una tira de papel, sin apretar. Marcá dónde se juntan las puntas y medí el largo en milímetros. Tiene que pasar cómodo por el nudillo.'],
  ['Pulsera', 'Medí el contorno de la muñeca y sumale uno o dos centímetros, según cuán suelta te guste.'],
  ['Cadena', 'Medí una que ya te quede bien, abierta y estirada, de punta a punta.'],
]
const Tabla = ({ filas }: { filas: string[][] }) => <dl className="guia-lista">{filas.map(([t, d]) => <div key={t} data-ap><dt>{t}</dt><dd>{d}</dd></div>)}</dl>

export default function Pagina() {
  return (
    <section className="bloque">
      <h1 data-ap>Cuidados y medidas</h1>
      <p data-ap>Sacate las joyas para bañarte, nadar, dormir o usar productos de limpieza. Con eso ya duran mucho más.</p>
      <Tabla filas={CUIDADOS} />
      <h2 data-ap>Cómo tomar la medida</h2>
      <Tabla filas={MEDIDAS} />
      <p data-ap><Link href="/a-medida/" className="subrayado">Pedir una pieza a medida</Link></p>
    </section>
  )
}
