'use client'
import Link from 'next/link'
import { useState } from 'react'
import { cliente } from '@/lib/cliente'
import { foto } from '@/lib/datos'
import { useTienda } from '@/lib/tienda'
import Opciones from './Opciones'
import { Fila } from './Tarjeta'

export default function Ficha({ id }: { id: string }) {
  const { joyas, seleccion, alternar, wa, precio } = useTienda()
  const [parte, setParte] = useState('')
  const joya = joyas.find((x) => x.id === id && x.visible)
  if (!joya) return <p className="vacio">Esta pieza no está disponible. <Link href="/joyas/">Ver todas las joyas</Link></p>

  const elegida = parte || joya.partes?.[0] || ''
  // El precio cargado es el de la pieza completa: por una parte sola se consulta.
  const valor = elegida === (joya.partes?.[0] ?? '') ? precio(joya) : ''
  const texto = `${cliente.saludo} quiero consultar por: ${joya.nombre}${joya.partes ? ` (${elegida.toLowerCase()})` : ''}.`
  const otras = joyas.filter((x) => x.visible && x.id !== id)
  const parecidas = [...otras.filter((x) => x.tipo === joya.tipo), ...otras.filter((x) => x.tipo !== joya.tipo)].slice(0, 6)
  const enLista = seleccion.includes(id)
  return (
    <>
      <div className="ficha">
        <div className="ficha-fotos">
          <div className="recorte principal" data-ap="foto"><img src={foto(joya.img)} alt={joya.nombre} /></div>
          {joya.galeria?.map((g, i) => <div key={g} className="recorte" data-ap="foto" style={{ '--i': i + 1 } as React.CSSProperties}><img src={foto(g)} alt={`${joya.nombre}, otra vista`} /></div>)}
        </div>
        <div className="ficha-datos">
          <div data-ap><h1>{joya.nombre}</h1>{joya.material && <p className="gris">{joya.material}</p>}<p className="precio">{valor || 'Consultar precio'}</p>{valor && joya.modo === 'dolar' && <p className="gris">Precio de hoy. Se actualiza todos los días a las 8.</p>}</div>
          {joya.partes && <div data-ap><h2 className="chico">Qué querés llevar</h2><Opciones titulo="Qué querés llevar" valores={joya.partes} valor={elegida} elegir={setParte} /></div>}
          <div className="ficha-botones" data-ap style={{ '--i': 1 } as React.CSSProperties}>
            <a className="boton" href={wa(texto)} target="_blank" rel="noopener">Consultar por WhatsApp</a>
            <button className="boton linea" aria-pressed={enLista} onClick={() => alternar(id)}>{enLista ? 'Quitar de mi selección' : 'Sumar a mi selección'}</button>
          </div>
          <div className="pliegues" data-ap style={{ '--i': 2 } as React.CSSProperties}>
            {joya.detalle && <details open><summary>Detalle</summary><p>{joya.detalle}</p></details>}
            <details><summary>Cuidados y medidas</summary><p>Cómo limpiarla, guardarla y tomar la medida, en <Link href="/cuidados/">esta guía</Link>.</p></details>
            <details><summary>Pedir algo parecido</summary><p>Si te gusta la idea pero querés otra forma o medida, lo podemos hacer <Link href="/a-medida/">a medida</Link>.</p></details>
          </div>
        </div>
      </div>
      <Fila titulo="Otras piezas" joyas={parecidas} href="/joyas/" />
    </>
  )
}
