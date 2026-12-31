'use client'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { cliente, TIPOS } from '@/lib/cliente'
import { foto, type Joya, type Metal, type Tipo } from '@/lib/datos'
import { conSupabase, entrar, esAdmin, salir } from '@/lib/supabase'
import { hacerCuenta } from '@/lib/precio'
import { useTienda } from '@/lib/tienda'
import Dolar, { CuentaTexto } from './Dolar'
import Logo from './Logo'

// Achica la foto antes de guardarla: una del celular pesa varios megas.
async function achicar(archivo: File, lado: number): Promise<string> {
  const img = await createImageBitmap(archivo)
  const k = Math.min(1, lado / Math.max(img.width, img.height))
  const c = document.createElement('canvas')
  c.width = Math.round(img.width * k)
  c.height = Math.round(img.height * k)
  c.getContext('2d')!.drawImage(img, 0, 0, c.width, c.height)
  return c.toDataURL('image/jpeg', 0.82)
}

const decimal = (s: string) => s.replace(/[^\d.,]/g, '')
const NO_GUARDO = conSupabase
  ? 'No se pudo guardar. Revisá la conexión, o salí y volvé a entrar.'
  : 'No se pudo guardar: este navegador no tiene más lugar. Probá con menos fotos.'

function BotonFoto({ lado, alElegir }: { lado: number; alElegir: (src: string) => void }) {
  const [error, setError] = useState('')
  return (
    <span>
      <label className="p-foto">Cambiar foto
        <input type="file" accept="image/*" onChange={async (e) => {
          const f = e.target.files?.[0]
          e.target.value = ''
          if (!f) return
          try { alElegir(await achicar(f, lado)); setError('') } catch { setError('No pudimos leer esa foto. Probá con un JPG o PNG.') }
        }} />
      </label>
      {error && <span role="alert" className="p-error">{error}</span>}
    </span>
  )
}

function Joyas() {
  const { joyas, ajustes, dias, precio, guardarJoya } = useTienda()
  const [borrador, setBorrador] = useState<Joya | null>(null)
  const [nota, setNota] = useState('')
  const form = useRef<HTMLFormElement>(null)
  const idBorrador = borrador?.id
  useEffect(() => { if (idBorrador) form.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' }) }, [idBorrador])

  const cuenta = borrador && hacerCuenta(borrador, ajustes, dias[0])
  const editar = (x: Joya) => { setBorrador(x); setNota('') }
  const cambiar = (c: Partial<Joya>) => { setBorrador((b) => b && { ...b, ...c }); setNota('') }
  const guardar = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!borrador) return
    if (!borrador.img) { setNota('Falta la foto.'); return }
    setNota('Guardando…')
    setNota((await guardarJoya(borrador)) ? 'Cambios guardados.' : NO_GUARDO)
  }
  return (
    <>
      <div className="p-titulo"><h1>Joyas</h1>
        <button className="boton" onClick={() => editar({ id: `pieza-${Date.now()}`, nombre: '', tipo: 'Anillos', material: '', img: '', visible: true, modo: 'dolar', precio: '', metal: 'Plata', gramos: '' })}>Agregar joya</button></div>
      <div className="p-cuerpo">
        <ul className="p-lista">
          {joyas.map((x) => (
            <li key={x.id} data-activa={x.id === idBorrador || undefined}>
              <button className="p-pieza" onClick={() => editar(x)}><img src={foto(x.img)} alt="" loading="lazy" /><span><b>{x.nombre}</b><small>{x.tipo} · {precio(x) || 'Consultar precio'}</small></span></button>
              <button className="p-llave" role="switch" aria-checked={x.visible} aria-label={`Mostrar ${x.nombre} en la web`}
                onClick={async () => {
                  if (!(await guardarJoya({ ...x, visible: !x.visible }))) { alert(NO_GUARDO); return }
                  if (idBorrador === x.id) cambiar({ visible: !x.visible })
                }}><i />{x.visible ? 'Visible' : 'Oculta'}</button>
            </li>
          ))}
        </ul>
        {borrador ? (
          <form ref={form} className="p-form" onSubmit={guardar}>
            <h2>{joyas.some((x) => x.id === idBorrador) ? 'Editar pieza' : 'Pieza nueva'}</h2>
            <div className="p-form-foto">{borrador.img ? <img src={foto(borrador.img)} alt="" /> : <div>Sin foto</div>}<BotonFoto lado={1000} alElegir={(img) => cambiar({ img })} /></div>
            <label>Nombre<input required value={borrador.nombre} onChange={(e) => cambiar({ nombre: e.target.value })} /></label>
            <label>Tipo<select value={borrador.tipo} onChange={(e) => cambiar({ tipo: e.target.value as Tipo })}>{TIPOS.map((t) => <option key={t}>{t}</option>)}</select></label>
            <label>Material<input value={borrador.material} onChange={(e) => cambiar({ material: e.target.value })} placeholder="Ej: Plata" /></label>
            <label>Precio<select value={borrador.modo} onChange={(e) => cambiar({ modo: e.target.value as Joya['modo'] })}><option value="dolar">Sigue al dólar</option><option value="fijo">Fijo en pesos</option><option value="consultar">Consultar precio</option></select></label>
            {borrador.modo === 'fijo' && <label>Precio en pesos<input inputMode="numeric" required value={borrador.precio} onChange={(e) => cambiar({ precio: e.target.value.replace(/\D/g, '') })} /></label>}
            {borrador.modo === 'dolar' && <>
              <label>Metal<select value={borrador.metal} onChange={(e) => cambiar({ metal: e.target.value as Metal })}><option>Plata</option><option>Oro</option></select></label>
              <label>Gramos<input inputMode="decimal" required value={borrador.gramos} onChange={(e) => cambiar({ gramos: decimal(e.target.value) })} placeholder="Ej: 4,5" /></label>
              {borrador.metal === 'Plata' && <label>Gramos si es de oro (opcional)<input inputMode="decimal" value={borrador.gramosOro ?? ''} onChange={(e) => cambiar({ gramosOro: decimal(e.target.value) })} placeholder="Vacío = no se hace en oro" /></label>}
              <label>Piedras y mano de obra, en dólares (opcional)<input inputMode="decimal" value={borrador.extraUsd ?? ''} onChange={(e) => cambiar({ extraUsd: decimal(e.target.value) })} /></label>
              {cuenta && <CuentaTexto c={cuenta} />}
            </>}
            <label>Detalle<textarea rows={3} value={borrador.detalle ?? ''} onChange={(e) => cambiar({ detalle: e.target.value })} /></label>
            <button className="boton">Guardar cambios</button>
            <p role="status">{nota}</p>
          </form>
        ) : <p className="p-form p-ayuda">Tocá una pieza para cambiarle la foto, el nombre o el precio.</p>}
      </div>
    </>
  )
}

function AjustesForm({ que }: { que: 'portada' | 'contacto' }) {
  const { ajustes, guardarAjustes } = useTienda()
  const [b, setB] = useState(ajustes)
  const [nota, setNota] = useState('')
  useEffect(() => setB(ajustes), [ajustes])
  const cambiar = (c: Partial<typeof b>) => { setB({ ...b, ...c }); setNota('') }
  return (
    <>
      <div className="p-titulo"><h1>{que === 'portada' ? 'Portada' : 'Horarios y contacto'}</h1></div>
      <form className="p-form p-solo" onSubmit={async (e) => { e.preventDefault(); setNota('Guardando…'); setNota((await guardarAjustes(b)) ? 'Cambios guardados.' : NO_GUARDO) }}>
        {que === 'portada' ? <>
          <img className="p-portada" src={foto(b.portadaImg)} alt="" />
          <BotonFoto lado={1800} alElegir={(portadaImg) => cambiar({ portadaImg })} />
          <label>Título<input required value={b.portadaTitulo} onChange={(e) => cambiar({ portadaTitulo: e.target.value })} /></label>
        </> : <>
          <label>WhatsApp, con código de país<input inputMode="tel" value={b.whatsapp} onChange={(e) => cambiar({ whatsapp: e.target.value })} placeholder="Ej: +54 9 2656 000000" /></label>
          <label>Días y horarios<textarea rows={3} value={b.horarios} onChange={(e) => cambiar({ horarios: e.target.value })} /></label>
        </>}
        <button className="boton">Guardar cambios</button>
        <p role="status">{nota}</p>
      </form>
    </>
  )
}

const SECCIONES = [['joyas', 'Joyas'], ['dolar', 'Dólar y precios'], ['portada', 'Portada'], ['contacto', 'Horarios y contacto']] as const

function Ingreso({ alEntrar }: { alEntrar: () => void }) {
  const [error, setError] = useState('')
  const [yendo, setYendo] = useState(false)
  return (
    <form className="p-form p-ingreso" onSubmit={async (e) => {
      e.preventDefault()
      const f = new FormData(e.currentTarget)
      setYendo(true); setError('')
      const problema = await entrar(String(f.get('mail')), String(f.get('clave')))
      setYendo(false)
      if (problema) setError(problema); else alEntrar()
    }}>
      <div className="p-marca"><Logo alto={50} /><span>{cliente.marca}</span></div>
      <h1>Entrar al panel</h1>
      <label>Mail<input name="mail" type="email" autoComplete="username" required /></label>
      <label>Contraseña<input name="clave" type="password" autoComplete="current-password" required /></label>
      <button className="boton" disabled={yendo}>{yendo ? 'Entrando…' : 'Entrar'}</button>
      <p role="alert">{error}</p>
    </form>
  )
}

// Con Supabase conectado pide usuario; sin Supabase es la versión de muestra.
export default function Panel() {
  const { recargar } = useTienda()
  const [estado, setEstado] = useState<'mirando' | 'afuera' | 'adentro'>(conSupabase ? 'mirando' : 'adentro')
  useEffect(() => { if (conSupabase) esAdmin().then((si) => setEstado(si ? 'adentro' : 'afuera')) }, [])
  if (estado === 'mirando') return <p className="vacio">Cargando…</p>
  if (estado === 'afuera') return <Ingreso alEntrar={() => { recargar(); setEstado('adentro') }} />
  return <Adentro alSalir={async () => { await salir(); setEstado('afuera'); recargar() }} />
}

function Adentro({ alSalir }: { alSalir: () => void }) {
  const { volverAlInicio } = useTienda()
  const [seccion, setSeccion] = useState<(typeof SECCIONES)[number][0]>('joyas')
  return (
    <div className="panel">
      <aside>
        <div className="p-marca"><Logo alto={50} /><span>{cliente.marca}</span></div>
        <nav aria-label="Panel">{SECCIONES.map(([id, t]) => <button key={id} aria-current={id === seccion ? 'page' : undefined} onClick={() => setSeccion(id)}>{t}</button>)}</nav>
        <Link href="/" className="p-ver">Ver la página</Link>
      </aside>
      <main>
        {conSupabase ? <p className="p-muestra"><button onClick={alSalir}>Salir</button></p> : <p className="p-muestra">Panel de muestra: los cambios se ven solo en este dispositivo. <button onClick={() => { if (confirm('¿Volver todo a como estaba al principio?')) { volverAlInicio(); location.reload() } }}>Volver al inicio</button></p>}
        {seccion === 'joyas' ? <Joyas /> : seccion === 'dolar' ? <Dolar noGuardo={NO_GUARDO} /> : <AjustesForm key={seccion} que={seccion} />}
      </main>
    </div>
  )
}
