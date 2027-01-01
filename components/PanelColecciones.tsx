'use client'
import { useEffect, useRef, useState } from 'react'
import { foto, type Coleccion } from '@/lib/datos'
import { useTienda } from '@/lib/tienda'
import BotonFoto, { NO_GUARDO } from './BotonFoto'

export default function PanelColecciones() {
  const { ajustes, joyas, guardarAjustes, guardarJoya } = useTienda()
  const lista = ajustes.colecciones
  const [borrador, setBorrador] = useState<Coleccion | null>(null)
  const [piezas, setPiezas] = useState<string[]>([])
  const [nota, setNota] = useState('')
  const [yendo, setYendo] = useState(false)
  const form = useRef<HTMLFormElement>(null)
  const slug = borrador?.slug
  useEffect(() => { if (slug) form.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' }) }, [slug])

  const existe = lista.some((c) => c.slug === slug)
  const de = (s: string) => joyas.filter((x) => x.coleccion === s).map((x) => x.id)
  const abrir = (c: Coleccion | null) => { setBorrador(c); setPiezas(c ? de(c.slug) : []); setNota('') }
  const cambiar = (c: Partial<Coleccion>) => { setBorrador((b) => b && { ...b, ...c }); setNota('') }
  const escribir = (colecciones: Coleccion[]) => guardarAjustes({ ...ajustes, colecciones })

  const guardar = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!borrador) return
    if (!borrador.img) { setNota('Falta la foto.'); return }
    setYendo(true); setNota('Guardando…')
    let ok = await escribir(existe ? lista.map((c) => (c.slug === slug ? borrador : c)) : [...lista, borrador])
    for (const x of joyas) {
      const va = piezas.includes(x.id)
      if (ok && va !== (x.coleccion === slug)) ok = await guardarJoya({ ...x, coleccion: va ? slug : '' })
    }
    setYendo(false)
    setNota(ok ? 'Cambios guardados.' : NO_GUARDO)
  }
  return (
    <>
      <div className="p-titulo"><h1>Colecciones</h1>
        <button className="boton" onClick={() => abrir({ slug: `col-${Date.now()}`, nombre: '', frase: '', img: '', visible: true })}>Agregar colección</button></div>
      <div className="p-cuerpo">
        {lista.length ? <ul className="p-lista">
          {lista.map((c) => {
            const n = de(c.slug).length
            return (
              <li key={c.slug} data-activa={c.slug === slug || undefined}>
                <button className="p-pieza" disabled={yendo} onClick={() => abrir(c)}><img src={foto(c.img)} alt="" loading="lazy" /><span><b>{c.nombre}</b><small>{n === 0 ? 'Sin piezas: no se ve en la web' : n === 1 ? '1 pieza' : `${n} piezas`}</small></span></button>
                <button className="p-llave" role="switch" aria-checked={c.visible} aria-label={`Mostrar ${c.nombre} en la web`} disabled={yendo}
                  onClick={async () => {
                    setYendo(true)
                    const ok = await escribir(lista.map((x) => (x.slug === c.slug ? { ...x, visible: !x.visible } : x)))
                    setYendo(false)
                    if (!ok) alert(NO_GUARDO); else if (slug === c.slug) cambiar({ visible: !c.visible })
                  }}><i />{c.visible ? 'Visible' : 'Oculta'}</button>
              </li>
            )
          })}
        </ul> : <p className="p-ayuda">Todavía no hay colecciones.</p>}
        {borrador ? (
          <form ref={form} className="p-form" onSubmit={guardar}>
            <h2>{existe ? 'Editar colección' : 'Colección nueva'}</h2>
            <div className="p-form-foto">{borrador.img ? <img src={foto(borrador.img)} alt="" /> : <div>Sin foto</div>}
              <BotonFoto lado={1400} texto={borrador.img ? 'Cambiar foto' : 'Subir foto'} alElegir={(img) => cambiar({ img })} /></div>
            <label>Nombre<input required maxLength={30} value={borrador.nombre} onChange={(e) => cambiar({ nombre: e.target.value })} /></label>
            <label>Frase corta<input maxLength={90} value={borrador.frase} onChange={(e) => cambiar({ frase: e.target.value })} /></label>
            <fieldset className="p-tildes"><legend>Joyas de esta colección</legend>
              {joyas.map((x) => {
                const otra = x.coleccion !== slug && lista.find((c) => c.slug === x.coleccion)
                return <label key={x.id}><input type="checkbox" checked={piezas.includes(x.id)} onChange={(e) => { setPiezas(e.target.checked ? [...piezas, x.id] : piezas.filter((i) => i !== x.id)); setNota('') }} /><img src={foto(x.img)} alt="" loading="lazy" /><span>{x.nombre}{otra && <small>Ahora en {otra.nombre}</small>}</span></label>
              })}
            </fieldset>
            <button className="boton" disabled={yendo}>Guardar cambios</button>
            {existe && <button type="button" className="p-texto" disabled={yendo} onClick={async () => {
              if (!confirm(`¿Borrar la colección "${borrador.nombre}"? Las joyas no se borran.`)) return
              setYendo(true)
              const ok = await escribir(lista.filter((c) => c.slug !== slug))
              setYendo(false)
              if (ok) abrir(null); else setNota(NO_GUARDO)
            }}>Borrar esta colección</button>}
            <p role="status">{nota}</p>
          </form>
        ) : <p className="p-form p-ayuda">Tocá una colección para cambiarle la foto, el nombre o las joyas.</p>}
      </div>
    </>
  )
}
