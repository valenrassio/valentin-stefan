'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { useTienda } from '@/lib/tienda'
import Logo from './Logo'

const MENU = [['/joyas/', 'Joyas'], ['/alianzas/', 'Alianzas'], ['/a-medida/', 'A medida']]
const MAPA = 'https://www.google.com/maps/search/?api=1&query=Av.%20del%20Sol%20415%20Villa%20de%20Merlo%20San%20Luis'
const HOLA = 'Hola Valentín, te escribo desde la web.'

export const Corazon = ({ lleno }: { lleno?: boolean }) => (
  <svg width="20" height="18" viewBox="0 0 20 18" fill={lleno ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
    <path d="M10 17C4 12.2 1 9.3 1 5.7A4.6 4.6 0 0 1 10 4a4.6 4.6 0 0 1 9 1.7C19 9.3 16 12.2 10 17Z" />
  </svg>
)

export default function Marco({ children }: { children: React.ReactNode }) {
  const ruta = usePathname()
  const { joyas, ajustes, seleccion, wa } = useTienda()
  const [menu, setMenu] = useState(false)
  useEffect(() => setMenu(false), [ruta])
  if (ruta.startsWith('/admin')) return <>{children}</>

  const elegidas = joyas.filter((x) => x.visible && seleccion.includes(x.id))
  const nombres = elegidas.map((x) => x.nombre).join(', ')
  const enlaceSeleccion = wa(elegidas.length ? `Hola Valentín, quiero consultar por: ${nombres}` : HOLA)

  return (
    <>
      <header className="cabeza">
        <div>
          <nav className="menu" aria-label="Principal">{MENU.map(([h, t]) => <Link key={h} href={h}>{t}</Link>)}</nav>
          <button className="menu-boton" onClick={() => setMenu(!menu)} aria-expanded={menu} aria-label={menu ? 'Cerrar menú' : 'Abrir menú'}>
            <svg width="22" height="16" viewBox="0 0 22 16" aria-hidden="true"><path d={menu ? 'M3 0L19 16M19 0L3 16' : 'M0 1h22M0 8h22M0 15h22'} stroke="currentColor" strokeWidth="1.5" /></svg>
          </button>
        </div>
        <Link href="/" className="marca" aria-label="Valentin Stefan Joyas, inicio"><Logo alto={47} /><span>VALENTIN STEFAN</span></Link>
        <a className="mi-seleccion" href={enlaceSeleccion} target="_blank" rel="noopener" aria-label={`Mi selección, ${elegidas.length} piezas, consultar por WhatsApp`}>
          <span className="solo-ancho">Mi selección</span><Corazon lleno={elegidas.length > 0} /><span>{elegidas.length}</span>
        </a>
        {menu && <nav className="menu-celu" aria-label="Menú">{MENU.map(([h, t]) => <Link key={h} href={h}>{t}</Link>)}</nav>}
      </header>
      <main>{children}</main>
      <footer className="pie">
        <div className="pie-marca" data-ap><Logo alto={74} /><span>VALENTIN STEFAN<br />JOYAS</span></div>
        <div data-ap>
          <a href={MAPA} target="_blank" rel="noopener">Av. del Sol 415, Villa de Merlo, San Luis</a>
          <span>Frente al Hotel Clima 3</span>
          {ajustes.horarios && <span className="renglones">{ajustes.horarios}</span>}
        </div>
        <div data-ap>
          <a href={wa(HOLA)} target="_blank" rel="noopener">WhatsApp {ajustes.whatsapp}</a>
          <a href="https://www.instagram.com/joyasvalentinstefan/" target="_blank" rel="noopener">Instagram</a>
        </div>
      </footer>
      {elegidas.length > 0 && (
        <div className="barra" role="status">
          <span>{elegidas.length === 1 ? '1 pieza' : `${elegidas.length} piezas`}: {nombres}</span>
          <a className="boton" href={enlaceSeleccion} target="_blank" rel="noopener">Consultar por WhatsApp</a>
        </div>
      )}
    </>
  )
}
