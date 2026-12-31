'use client'
import { useState } from 'react'
import { cliente } from '@/lib/cliente'
import { foto } from '@/lib/datos'
import { useTienda } from '@/lib/tienda'
import Opciones from './Opciones'

export default function AMedida() {
  const { wa } = useTienda()
  const [pieza, setPieza] = useState('Anillo')
  const [metal, setMetal] = useState('No sé todavía')
  const [idea, setIdea] = useState('')
  const texto = `${cliente.saludo} quiero hacer a medida: ${pieza.toLowerCase()}. Metal: ${metal.toLowerCase()}.${idea.trim() ? ` La idea: ${idea.trim()}` : ''}`
  return (
    <div className="medida">
      <h1 data-ap>Diseño y fabricación<br />de joyas a medida</h1>
      {/* Lugar para la foto de Valentín trabajando, en blanco y negro, cuando la tengamos. */}
      <div className="recorte medida-foto" data-ap="foto"><img src={foto('/img/portada.jpg')} alt="Dije de elefante con cadena gruesa" /></div>
      <section>
        <div data-ap><h2>Qué querés hacer</h2><Opciones titulo="Qué querés hacer" valores={['Anillo', 'Alianzas', 'Dije', 'Aros', 'Pulsera', 'Otra cosa']} valor={pieza} elegir={setPieza} /></div>
        <div data-ap><h2>Metal</h2><Opciones titulo="Metal" valores={['Plata', 'Oro', 'No sé todavía']} valor={metal} elegir={setMetal} /></div>
        <div data-ap><h2><label htmlFor="idea">Tu idea</label></h2><textarea id="idea" rows={4} value={idea} onChange={(e) => setIdea(e.target.value)} placeholder="Ej: un anillo con la inicial de mi hija" /></div>
        <div data-ap><a className="boton" href={wa(texto)} target="_blank" rel="noopener">Enviar por WhatsApp</a><p className="gris">Si tenés una foto o un dibujo, adjuntalo en el chat.</p></div>
      </section>
    </div>
  )
}
