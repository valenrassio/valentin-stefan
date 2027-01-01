'use client'
import { useEffect, useRef, useState } from 'react'
import { foto, type OpcionMedida } from '@/lib/datos'
import { useTienda } from '@/lib/tienda'
import BotonFoto, { NO_GUARDO } from './BotonFoto'

// Las opciones de la página "A medida": agregar, ocultar, cambiar nombre y foto.
// Con "solo" muestra una única lista, para usarla dentro de otra sección.
export default function PanelMedida({ solo, titulo = 'A medida' }: { solo?: string; titulo?: string }) {
  const { ajustes, guardarAjustes } = useTienda()
  const { medida } = ajustes
  const [lista, setLista] = useState(solo ?? 'pieza')
  const [borrador, setBorrador] = useState<OpcionMedida | null>(null)
  const [nota, setNota] = useState('')
  const [yendo, setYendo] = useState(false)
  const form = useRef<HTMLFormElement>(null)
  const id = borrador?.id
  useEffect(() => { if (id) form.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' }) }, [id])

  const opciones = medida[lista] ?? []
  const existe = opciones.some((o) => o.id === id)
  const listas = [
    ['pieza', 'Qué se puede hacer'],
    ...(medida.pieza ?? []).map((p) => [`estilo:${p.id}`, `Estilos de: ${p.nombre}`]),
    ['metal', 'Metal'], ['terminacion', 'Terminación'], ['piedra', 'Piedra'],
  ]
  const abrir = (o: OpcionMedida | null) => { setBorrador(o); setNota('') }
  const cambiar = (c: Partial<OpcionMedida>) => { setBorrador((b) => b && { ...b, ...c }); setNota('') }
  const escribir = async (n: OpcionMedida[]) => {
    setYendo(true)
    const ok = await guardarAjustes({ ...ajustes, medida: { ...medida, [lista]: n } })
    setYendo(false)
    return ok
  }
  const guardar = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!borrador) return
    const b = { ...borrador, nombre: borrador.nombre.trim() }
    if (!b.nombre) { setNota('Falta el nombre.'); return }
    if (opciones.some((o) => o.id !== b.id && o.nombre.toLowerCase() === b.nombre.toLowerCase())) { setNota('Ya hay una opción con ese nombre.'); return }
    // "Otra cosa" queda siempre última.
    const corte = opciones.at(-1)?.id === 'otra' ? opciones.length - 1 : opciones.length
    setNota('Guardando…')
    const ok = await escribir(existe ? opciones.map((o) => (o.id === b.id ? b : o)) : [...opciones.slice(0, corte), b, ...opciones.slice(corte)])
    setNota(ok ? 'Cambios guardados.' : NO_GUARDO)
  }
  return (
    <>
      <div className="p-titulo">{solo ? <h2>{titulo}</h2> : <h1>{titulo}</h1>}
        <button className="boton" onClick={() => abrir({ id: `op-${Date.now()}`, nombre: '', img: '', visible: true })}>Agregar opción</button></div>
      {!solo && <label className="p-cual">Qué lista querés cambiar
        <select value={lista} disabled={yendo} onChange={(e) => { setLista(e.target.value); abrir(null) }}>{listas.map(([v, t]) => <option key={v} value={v}>{t}</option>)}</select></label>}
      <div className="p-cuerpo">
        {opciones.length ? <ul className="p-lista">
          {opciones.map((o) => (
            <li key={o.id} data-activa={o.id === id || undefined}>
              <button className="p-pieza" onClick={() => abrir(o)}>
                {o.img ? <img src={foto(o.img)} alt="" loading="lazy" /> : <i className="p-sin" style={o.color ? { background: o.color } : undefined} />}
                <span><b>{o.nombre}</b><small>{o.img ? 'Con foto' : 'Sin foto'}</small></span></button>
              <button className="p-llave" role="switch" aria-checked={o.visible} aria-label={`Mostrar ${o.nombre} en la web`} disabled={yendo}
                onClick={async () => {
                  if (!(await escribir(opciones.map((x) => (x.id === o.id ? { ...x, visible: !x.visible } : x))))) { alert(NO_GUARDO); return }
                  if (id === o.id) cambiar({ visible: !o.visible })
                }}><i />{o.visible ? 'Visible' : 'Oculta'}</button>
            </li>
          ))}
        </ul> : <p className="p-ayuda">Esta lista está vacía, así que esa pregunta no aparece en la web.</p>}
        {borrador ? (
          <form ref={form} className="p-form" onSubmit={guardar}>
            <h2>{existe ? 'Editar opción' : 'Opción nueva'}</h2>
            <div className="p-form-foto">{borrador.img ? <img src={foto(borrador.img)} alt="" /> : <div>Sin foto</div>}
              <BotonFoto lado={800} texto={borrador.img ? 'Cambiar foto' : 'Subir foto'} alElegir={(img) => cambiar({ img })} /></div>
            {borrador.img && <button type="button" className="p-texto" onClick={() => cambiar({ img: '' })}>Sacar la foto</button>}
            <label>Nombre<input required maxLength={40} value={borrador.nombre} onChange={(e) => cambiar({ nombre: e.target.value })} /></label>
            {lista === 'piedra' && <label>Color, mientras no haya foto<input type="color" value={borrador.color ?? '#dddddd'} onChange={(e) => cambiar({ color: e.target.value })} /></label>}
            <button className="boton" disabled={yendo}>Guardar cambios</button>
            {existe && <button type="button" className="p-texto" disabled={yendo} onClick={async () => {
              if (!confirm(`¿Borrar "${borrador.nombre}"? Si solo querés que no se vea, podés ocultarla.`)) return
              if (await escribir(opciones.filter((o) => o.id !== id))) abrir(null); else setNota(NO_GUARDO)
            }}>Borrar esta opción</button>}
            <p role="status">{nota}</p>
          </form>
        ) : <p className="p-form p-ayuda">Tocá una opción para cambiarle el nombre o la foto.</p>}
      </div>
    </>
  )
}
