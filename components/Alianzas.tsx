'use client'
import { useState } from 'react'
import { cliente } from '@/lib/cliente'
import { foto, type Metal } from '@/lib/datos'
import { useTienda } from '@/lib/tienda'
import Opciones from './Opciones'

export default function Alianzas() {
  const { wa, joyas, precio } = useTienda()
  const [metal, setMetal] = useState<Metal>('Plata')
  const [sabe, setSabe] = useState('No la sé')
  const [a, setA] = useState('')
  const [b, setB] = useState('')
  const [grabado, setGrabado] = useState('')
  const joya = joyas.find((x) => x.pagina === '/alianzas/' && x.visible)
  const valor = joya ? precio(joya, metal) : ''
  const medidas = [a, b].map((x) => x.trim()).filter(Boolean).join(' y ')
  const texto = `${cliente.saludo} quiero consultar por alianzas clásicas de ${metal.toLowerCase()}. ` +
    (sabe === 'La sé' && medidas ? `Medidas: ${medidas}.` : 'Todavía no sé la medida.') +
    (grabado.trim() ? ` Grabado: ${grabado.trim()}.` : '')
  return (
    <div className="alianzas">
      <h1 data-ap>Alianzas</h1>
      <div className="recorte alianzas-foto" data-ap="foto"><img src={foto('/img/alianzas-ancha.jpg')} alt="Par de alianzas clásicas en una caja de madera" /></div>
      <section>
        <div className="alianzas-pasos">
          <div data-ap><h2>Metal</h2><Opciones titulo="Metal" valores={['Plata', 'Oro']} valor={metal} elegir={(v) => setMetal(v as Metal)} /></div>
          <div data-ap style={{ '--i': 1 } as React.CSSProperties}><h2>Medida</h2><Opciones titulo="Medida" valores={['No la sé', 'La sé']} valor={sabe} elegir={setSabe} />
            {sabe === 'La sé' && <div className="dos"><label>Una<input inputMode="numeric" value={a} onChange={(e) => setA(e.target.value)} /></label><label>La otra<input inputMode="numeric" value={b} onChange={(e) => setB(e.target.value)} /></label></div>}
          </div>
          <div data-ap style={{ '--i': 2 } as React.CSSProperties}><h2><label htmlFor="grabado">Grabado</label></h2><input id="grabado" placeholder="Nombre o fecha, si querés" value={grabado} onChange={(e) => setGrabado(e.target.value)} /></div>
        </div>
        <div className="mensaje" data-ap><div><p className="precio-par">{valor ? <>El par en {metal.toLowerCase()}: <b>{valor}</b></> : 'Consultar precio'}</p>{valor && joya?.modo === 'dolar' && <p className="gris">Precio de hoy. Se actualiza todos los días a las 8.</p>}<p>{texto}</p></div><a className="boton" href={wa(texto)} target="_blank" rel="noopener">Consultar por WhatsApp</a></div>
      </section>
    </div>
  )
}
