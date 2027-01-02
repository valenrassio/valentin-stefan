'use client'
import { useState } from 'react'
import { ajustesIniciales } from '@/lib/cliente'
import { foto, type Ajustes, type Consejo } from '@/lib/datos'
import { useTienda } from '@/lib/tienda'
import BotonFoto, { NO_GUARDO } from './BotonFoto'

type Que = 'portada' | 'joyero' | 'contacto' | 'cuidados' | 'medida'
const TITULO: Record<Que, string> = { portada: 'Portada', joyero: 'El joyero', contacto: 'Horarios y contacto', cuidados: 'Cuidados y medidas', medida: 'A medida' }

function Consejos({ titulo, lista, cambiar }: { titulo: string; lista: Consejo[]; cambiar: (l: Consejo[]) => void }) {
  const poner = (i: number, c: Partial<Consejo>) => cambiar(lista.map((x, k) => (k === i ? { ...x, ...c } : x)))
  return (
    <fieldset className="p-grupo"><legend>{titulo}</legend>
      {lista.map((c, i) => (
        <div key={i} className="p-consejo">
          <label>Título<input required maxLength={40} value={c.titulo} onChange={(e) => poner(i, { titulo: e.target.value })} /></label>
          <label>Texto<textarea required rows={4} value={c.texto} onChange={(e) => poner(i, { texto: e.target.value })} /></label>
          <button type="button" className="p-texto" aria-label={`Quitar ${c.titulo || 'este punto'}`} onClick={() => cambiar(lista.filter((_, k) => k !== i))}>Quitar</button>
        </div>
      ))}
      <button type="button" className="boton linea" onClick={() => cambiar([...lista, { titulo: '', texto: '' }])}>Agregar a esta lista</button>
    </fieldset>
  )
}

export default function PanelAjustes({ que }: { que: Que }) {
  const { ajustes, joyas, guardarAjustes } = useTienda()
  // Solo los cambios: si otra parte de la pantalla guarda algo, no se pierde lo que falta guardar acá.
  const [cambios, setCambios] = useState<Partial<Ajustes>>({})
  const [nota, setNota] = useState('')
  const b = { ...ajustes, ...cambios }
  const cambiar = (c: Partial<Ajustes>) => { setCambios((x) => ({ ...x, ...c })); setNota('') }
  return (
    <>
      <div className="p-titulo"><h1>{TITULO[que]}</h1></div>
      <form className="p-form p-solo" onSubmit={async (e) => {
        e.preventDefault()
        setNota('Guardando…')
        const ok = await guardarAjustes(b)
        if (ok) setCambios({})
        setNota(ok ? 'Cambios guardados.' : NO_GUARDO)
      }}>
        {que === 'portada' && <>
          <img className="p-portada" src={foto(b.portadaImg)} alt="" />
          <BotonFoto lado={1800} alElegir={(portadaImg) => cambiar({ portadaImg })} />
          <label>Título<input required value={b.portadaTitulo} onChange={(e) => cambiar({ portadaTitulo: e.target.value })} /></label>
          <fieldset className="p-grupo"><legend>Fotos de cada tipo de joya</legend>
            <div className="p-tipos">{Object.keys(ajustesIniciales.tiposImg).map((t) => (
              <div key={t}><b>{t}</b><img src={foto(b.tiposImg[t] || ajustesIniciales.tiposImg[t])} alt="" />
                <BotonFoto lado={1200} texto={`Cambiar ${t.toLowerCase()}`} alElegir={(img) => setCambios((x) => ({ ...x, tiposImg: { ...(x.tiposImg ?? ajustes.tiposImg), [t]: img } }))} /></div>
            ))}</div>
          </fieldset>
          <fieldset className="p-grupo"><legend>Franja con una joya destacada</legend>
            <label>Joya que se abre al tocarla<select value={b.franjaJoya} onChange={(e) => cambiar({ franjaJoya: e.target.value })}><option value="">No mostrar la franja</option>{joyas.map((x) => <option key={x.id} value={x.id}>{x.nombre}{x.visible ? '' : ' (oculta: la franja no se ve)'}</option>)}</select></label>
            {b.franjaJoya && <>
              <img className="p-portada" src={foto(b.franjaImg)} alt="" />
              <BotonFoto lado={1800} texto="Cambiar foto de la franja" alElegir={(franjaImg) => cambiar({ franjaImg })} />
              <label>Texto de la franja<input required maxLength={40} value={b.franjaTitulo} onChange={(e) => cambiar({ franjaTitulo: e.target.value })} /></label>
            </>}
          </fieldset>
        </>}
        {que === 'joyero' && <>
          <img className="p-portada" src={foto(b.joyeroImg)} alt="" />
          <BotonFoto lado={1400} alElegir={(joyeroImg) => cambiar({ joyeroImg })} />
          <label>Nombre<input required value={b.joyeroTitulo} onChange={(e) => cambiar({ joyeroTitulo: e.target.value })} /></label>
          <label>Su historia<textarea rows={9} value={b.joyeroTexto} onChange={(e) => cambiar({ joyeroTexto: e.target.value })} /></label>
        </>}
        {que === 'medida' && <>
          <img className="p-portada" src={foto(b.medidaImg)} alt="" />
          <BotonFoto lado={1800} alElegir={(medidaImg) => cambiar({ medidaImg })} />
          <label>Título<textarea required rows={2} value={b.medidaTitulo} onChange={(e) => cambiar({ medidaTitulo: e.target.value })} /></label>
        </>}
        {que === 'cuidados' && <>
          <label>Texto de arriba<textarea rows={3} value={b.cuidadosIntro} onChange={(e) => cambiar({ cuidadosIntro: e.target.value })} /></label>
          <Consejos titulo="Cuidados" lista={b.cuidados} cambiar={(cuidados) => cambiar({ cuidados })} />
          <Consejos titulo="Cómo tomar la medida" lista={b.medidas} cambiar={(medidas) => cambiar({ medidas })} />
        </>}
        {que === 'contacto' && <>
          <label>WhatsApp, con código de país<input inputMode="tel" value={b.whatsapp} onChange={(e) => cambiar({ whatsapp: e.target.value })} placeholder="Ej: +54 9 2656 000000" /></label>
          <label>Días y horarios<textarea rows={3} value={b.horarios} onChange={(e) => cambiar({ horarios: e.target.value })} /></label>
        </>}
        <button className="boton">Guardar cambios</button>
        <p role="status">{nota}</p>
      </form>
    </>
  )
}
