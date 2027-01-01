'use client'
import { useState } from 'react'
import { cliente } from '@/lib/cliente'
import { foto, type Metal } from '@/lib/datos'
import { useTienda } from '@/lib/tienda'
import Elegir from './Elegir'
import Opciones from './Opciones'

export default function Alianzas() {
  const { wa, joyas, precio, ajustes } = useTienda()
  const [tocado, setMetal] = useState<Metal>('Plata')
  const [modelo, setModelo] = useState('')
  const [sabe, setSabe] = useState('No la sé')
  const [a, setA] = useState('')
  const [b, setB] = useState('')
  const [grabado, setGrabado] = useState('')
  const joya = joyas.find((x) => x.pagina === '/alianzas/' && x.visible)
  // Si sigue al dólar, se ofrecen solo los metales que tienen gramos cargados.
  const metales: Metal[] = joya?.modo !== 'dolar' ? ['Plata', 'Oro'] : joya.metal === 'Oro' ? ['Oro'] : joya.gramosOro ? ['Plata', 'Oro'] : ['Plata']
  const metal = metales.includes(tocado) ? tocado : metales[0]
  const modelos = (ajustes.medida['estilo:alianzas'] ?? []).filter((o) => o.visible)
  const elegido = modelos.find((o) => o.id === modelo)
  // El precio cargado es el de las clásicas: por otro modelo se consulta.
  const valor = joya && (!elegido || elegido.id === 'clasicas') ? precio(joya, metal) : ''
  const medidas = [a, b].map((x) => x.trim()).filter(Boolean).join(' y ')
  const texto = `${cliente.saludo} quiero consultar por alianzas de ${metal.toLowerCase()}${elegido ? `, modelo ${elegido.nombre.toLowerCase()}` : ''}. ` +
    (sabe === 'La sé' && medidas ? `Medidas: ${medidas}.` : 'Todavía no sé la medida.') +
    (grabado.trim() ? ` Grabado: ${grabado.trim()}.` : '')
  return (
    <div className="alianzas">
      <h1 data-ap>{ajustes.alianzasTitulo}</h1>
      <div className="recorte alianzas-foto" data-ap="foto"><img src={foto(ajustes.alianzasImg)} alt="Par de alianzas" /></div>
      <section>
        {modelos.length > 0 && <div data-ap className="alianzas-modelos"><h2>Modelo</h2><Elegir titulo="Modelo" opciones={modelos} valor={modelo} elegir={setModelo} /></div>}
        <div className="alianzas-pasos">
          <div data-ap><h2>Metal</h2><Opciones titulo="Metal" valores={metales} valor={metal} elegir={(v) => setMetal(v as Metal)} /></div>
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
