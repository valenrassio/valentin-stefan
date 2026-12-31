'use client'
import { useEffect, useRef, useState } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import { FORMAS } from './Logo'

// Al ir a otra página o categoría: sube una cortina negra, el logo se pinta de a poco
// y la cortina se va para arriba con la página nueva ya abajo.
const SUBE = 450
const PINTA = 1500 // desde que arranca hasta que el logo queda terminado (ver .telon en globals.css)
const SALE = 600
const base = process.env.NEXT_PUBLIC_BASE_PATH || ''

export default function Telon() {
  const [fase, setFase] = useState<'' | 'cubre' | 'sale'>('')
  const ocupado = useRef(false)
  const llegada = useRef<(() => void) | null>(null)
  const router = useRouter()
  const ruta = usePathname()

  useEffect(() => { llegada.current?.() }, [ruta])

  useEffect(() => {
    const quieto = matchMedia('(prefers-reduced-motion: reduce)')
    const espera = (ms: number) => new Promise<void>((r) => setTimeout(r, ms))
    const html = document.documentElement

    const alTocar = async (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      const a = (e.target as Element).closest?.('a[href]') as HTMLAnchorElement | null
      if (!a || a.target || a.origin !== location.origin || !a.pathname.startsWith(base + '/')) return
      if (a.pathname.startsWith(base + '/admin') || location.pathname.startsWith(base + '/admin')) return
      if (quieto.matches) return
      e.preventDefault() // así el <Link> no navega por su cuenta
      if (ocupado.current) return
      if (a.pathname === location.pathname && a.search === location.search) {
        scrollTo({ top: 0, behavior: 'smooth' })
        return
      }
      ocupado.current = true
      const mismaRuta = a.pathname === location.pathname
      const destino = a.pathname.slice(base.length) + a.search
      const pintado = espera(PINTA)
      setFase('cubre')
      html.dataset.telon = 'cubre'
      await espera(SUBE)
      const llego = new Promise<void>((r) => { llegada.current = r })
      router.push(destino)
      await Promise.all([pintado, mismaRuta ? null : Promise.race([llego, espera(5000)])])
      llegada.current = null
      setFase('sale')
      delete html.dataset.telon
      await espera(SALE)
      setFase('')
      ocupado.current = false
    }
    document.addEventListener('click', alTocar, true)
    return () => document.removeEventListener('click', alTocar, true)
  }, [router])

  if (!fase) return null
  return (
    <div className={`telon ${fase}`} aria-hidden="true">
      <svg viewBox="260 110 440 740">
        <defs>{FORMAS.map((f, i) => <clipPath key={i} id={`forma-${i}`}><path d={f.d} /></clipPath>)}</defs>
        {FORMAS.map((f, i) => (
          <g key={i} clipPath={`url(#forma-${i})`}>
            <path className="pincel" d={f.pincel} strokeWidth={f.ancho} pathLength={1} style={{ '--i': i } as React.CSSProperties} />
          </g>
        ))}
      </svg>
    </div>
  )
}
