'use client'
import { useState } from 'react'
import { cliente, piezasMedida } from '@/lib/cliente'
import { foto } from '@/lib/datos'
import { useTienda } from '@/lib/tienda'
import Elegir from './Elegir'
import Grabado, { LETRAS } from './Grabado'
import Opciones from './Opciones'

const VACIO = { estilo: '', metal: '', terminacion: '', piedra: '', sabe: 'No lo sé', a: '', b: '', grabado: '', letra: LETRAS[0].id, para: '', gasto: '', fecha: '', idea: '' }

export default function AMedida() {
  const { wa, ajustes } = useTienda()
  const [pieza, setPieza] = useState('')
  const [d, setD] = useState(VACIO)
  const poner = (c: Partial<typeof VACIO>) => setD((x) => ({ ...x, ...c }))

  const lista = (k: string) => (ajustes.medida[k] ?? []).filter((o) => o.visible)
  const nombre = (k: string, id: string) => lista(k).find((o) => o.id === id)?.nombre ?? ''
  const elegida = nombre('pieza', pieza)
  const pide = piezasMedida[pieza] ?? { grabado: true }
  const talle = pide.medida === 'talle' || pide.medida === 'par'
  const metal = nombre('metal', d.metal)

  const unidad = talle ? (d.sabe === 'Medirme ahora' ? ' mm de contorno' : '') : ' cm'
  const medidas = [d.a, pide.medida === 'par' ? d.b : ''].map((x) => x.trim()).filter(Boolean).map((x) => x + unidad).join(' y ')
  const renglones = ([
    ['Pieza', elegida],
    ['Estilo', nombre(`estilo:${pieza}`, d.estilo)],
    ['Metal', metal],
    ['Terminación', nombre('terminacion', d.terminacion)],
    ['Piedra', nombre('piedra', d.piedra)],
    [talle ? 'Talle' : 'Largo', !pide.medida ? '' : d.sabe !== 'No lo sé' && medidas ? medidas : 'No lo sé todavía'],
    ['Grabado', pide.grabado && d.grabado.trim() ? `"${d.grabado.trim()}", letra ${d.letra.toLowerCase()}` : ''],
    ['Para quién', d.para],
    ['Presupuesto', d.gasto.trim()],
    ['Para cuándo', d.fecha.split('-').reverse().join('/')],
    ['La idea', d.idea.trim()],
  ] as const).filter(([, v]) => v)
  const texto = `${cliente.saludo} quiero hacer una joya a medida.\n${renglones.map(([k, v]) => `${k}: ${v}`).join('\n')}`

  const paso = (k: string, titulo: string, campo: 'estilo' | 'metal' | 'terminacion' | 'piedra') => {
    const opciones = lista(k)
    return opciones.length > 0 && <div data-ap key={k}><h2>{titulo}</h2><Elegir titulo={titulo} opciones={opciones} valor={d[campo]} elegir={(v) => poner({ [campo]: v })} /></div>
  }
  return (
    <div className="medida">
      <h1 data-ap>Diseño y fabricación<br />de joyas a medida</h1>
      {/* Lugar para la foto de Valentín trabajando, en blanco y negro, cuando la tengamos. */}
      <div className="recorte medida-foto" data-ap="foto"><img src={foto('/img/portada.jpg')} alt="Dije de elefante con cadena gruesa" /></div>
      <section>
        <div data-ap><h2>Qué querés hacer</h2>
          <Elegir titulo="Qué querés hacer" opciones={lista('pieza')} valor={pieza} elegir={(v) => { setPieza(v); poner({ estilo: '', sabe: 'No lo sé', a: '', b: '' }) }} />
          {!elegida && <p className="gris">Elegí una pieza para empezar.</p>}</div>
        {elegida && <>
          <p data-ap>Contestá lo que ya tengas pensado. Lo demás lo vemos juntos.</p>
          {paso(`estilo:${pieza}`, 'Estilo', 'estilo')}
          {paso('metal', 'Metal', 'metal')}
          {paso('terminacion', 'Terminación', 'terminacion')}
          {paso('piedra', 'Piedra', 'piedra')}
          {pide.medida && <div data-ap><h2>{talle ? 'Talle' : 'Largo'}</h2>
            <Opciones titulo={talle ? 'Talle' : 'Largo'} valores={['No lo sé', 'Lo sé', ...(talle ? ['Medirme ahora'] : [])]} valor={d.sabe} elegir={(sabe) => poner({ sabe, a: '', b: '' })} />
            {d.sabe === 'Medirme ahora' && <ol className="guia"><li>Rodeá la base del dedo con un hilo o una tira de papel, sin apretar.</li><li>Marcá dónde se juntan las puntas.</li><li>Estiralo sobre una regla y anotá los milímetros.</li></ol>}
            {!talle && d.sabe === 'Lo sé' && <p>Medí una que ya te quede bien, abierta y estirada, de punta a punta.</p>}
            {d.sabe !== 'No lo sé' && <div className="dos">
              <label>{pide.medida === 'par' ? 'Una' : talle ? 'Tu medida' : 'Largo'}{unidad && `, en ${talle ? 'milímetros' : 'centímetros'}`}<input inputMode="decimal" maxLength={8} value={d.a} onChange={(e) => poner({ a: e.target.value })} /></label>
              {pide.medida === 'par' && <label>La otra{unidad && ', en milímetros'}<input inputMode="decimal" maxLength={8} value={d.b} onChange={(e) => poner({ b: e.target.value })} /></label>}
            </div>}
          </div>}
          {pide.grabado && <div data-ap><h2><label htmlFor="grabado">Grabado</label></h2>
            <Grabado texto={d.grabado.trim()} letra={d.letra} dorado={d.metal === 'oro'} redondo={pieza === 'dije'} />
            <input id="grabado" maxLength={30} value={d.grabado} onChange={(e) => poner({ grabado: e.target.value })} placeholder="Un nombre, una fecha, una inicial" />
            <div className="opciones" role="group" aria-label="Letra del grabado">{LETRAS.map((l) => <button key={l.id} type="button" aria-pressed={l.id === d.letra} style={{ fontFamily: l.fuente, fontSize: 18 }} onClick={() => poner({ letra: l.id })}>{l.id}</button>)}</div>
            <p className="gris">Es una muestra: la letra final se define con el joyero.</p>
          </div>}
          <div data-ap><h2>Para quién y para cuándo</h2>
            <Opciones titulo="Para quién" valores={['Para mí', 'Es un regalo']} valor={d.para} elegir={(v) => poner({ para: v === d.para ? '' : v })} />
            <div className="dos">
              <label>Cuánto pensás gastar<input maxLength={40} value={d.gasto} onChange={(e) => poner({ gasto: e.target.value })} placeholder="Aproximado" /></label>
              <label>Para qué fecha<input type="date" value={d.fecha} onChange={(e) => poner({ fecha: e.target.value })} /></label>
            </div></div>
          <div data-ap><h2><label htmlFor="idea">Tu idea</label></h2><textarea id="idea" rows={4} maxLength={600} value={d.idea} onChange={(e) => poner({ idea: e.target.value })} placeholder="Ej: un anillo con la inicial de mi hija" /></div>
          <div className="resumen" data-ap><h2>Tu pedido</h2>
            <dl>{renglones.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
            <a className="boton" href={wa(texto)} target="_blank" rel="noopener">Enviar por WhatsApp</a>
            <p className="gris">Si tenés una foto o un dibujo, adjuntalo en el chat.</p></div>
        </>}
      </section>
    </div>
  )
}
