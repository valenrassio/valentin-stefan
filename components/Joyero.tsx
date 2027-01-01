'use client'
import Link from 'next/link'
import { foto } from '@/lib/datos'
import { useTienda } from '@/lib/tienda'

const PASOS = [
  ['La idea', 'Empieza con una foto, un dibujo o algo que nos contás.'],
  ['El diseño', 'Definimos juntos la forma, el metal, la piedra, la medida y el presupuesto.'],
  ['La pieza', 'Se fabrica para vos, con el grabado que hayas elegido.'],
]

export default function Joyero() {
  const { ajustes } = useTienda()
  return (
    <>
      <div className="partida alta">
        <div className="recorte" data-ap="foto"><img src={foto(ajustes.joyeroImg)} alt="" /></div>
        <div className="partida-texto"><p data-ap>El joyero</p><h1 data-ap>{ajustes.joyeroTitulo}</h1><p data-ap className="renglones">{ajustes.joyeroTexto}</p></div>
      </div>
      <section className="bloque">
        <h2 data-ap>Cómo nace una joya</h2>
        <ol className="pasos">{PASOS.map(([t, p], i) => <li key={t} data-ap style={{ '--i': i } as React.CSSProperties}><h3>{t}</h3><p>{p}</p></li>)}</ol>
      </section>
      <section className="llamado">
        <h2 data-ap>Hagamos la tuya</h2>
        <Link href="/a-medida/" className="boton" data-ap>Empezar</Link>
      </section>
    </>
  )
}
