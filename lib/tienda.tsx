'use client'
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { ajustesIniciales, joyasIniciales, type Ajustes, type Joya } from './datos'

// Versión de muestra: lo que se cambia en /admin queda en este navegador.
// Para pasar a Supabase se cambian solamente leer() y guardar().
const CLAVE = { joyas: 'vs-joyas', ajustes: 'vs-ajustes', seleccion: 'vs-seleccion' }

function leer<T>(clave: string, porDefecto: T): T {
  try {
    const v = localStorage.getItem(clave)
    return v ? (JSON.parse(v) as T) : porDefecto
  } catch {
    return porDefecto
  }
}
function guardar(clave: string, valor: unknown): boolean {
  try {
    localStorage.setItem(clave, JSON.stringify(valor))
    return true
  } catch {
    return false // sin lugar o navegación privada
  }
}

type Tienda = {
  joyas: Joya[]
  ajustes: Ajustes
  seleccion: string[]
  guardarJoyas: (j: Joya[]) => boolean
  guardarAjustes: (a: Ajustes) => boolean
  volverAlInicio: () => void
  alternar: (id: string) => void
  wa: (texto: string) => string
}
const Contexto = createContext<Tienda | null>(null)

export function ProveedorTienda({ children }: { children: React.ReactNode }) {
  const [joyas, setJoyas] = useState(joyasIniciales)
  const [ajustes, setAjustes] = useState(ajustesIniciales)
  const [seleccion, setSeleccion] = useState<string[]>([])

  useEffect(() => {
    const cargar = () => {
      setJoyas(leer(CLAVE.joyas, joyasIniciales))
      setAjustes({ ...ajustesIniciales, ...leer(CLAVE.ajustes, {}) })
      setSeleccion(leer(CLAVE.seleccion, []))
    }
    cargar()
    window.addEventListener('storage', cargar) // panel y sitio abiertos en dos pestañas
    return () => window.removeEventListener('storage', cargar)
  }, [])

  const guardarJoyas = useCallback((n: Joya[]) => {
    const ok = guardar(CLAVE.joyas, n)
    if (ok) setJoyas(n)
    return ok
  }, [])
  const guardarAjustes = useCallback((n: Ajustes) => {
    const ok = guardar(CLAVE.ajustes, n)
    if (ok) setAjustes(n)
    return ok
  }, [])
  const volverAlInicio = useCallback(() => {
    try {
      localStorage.removeItem(CLAVE.joyas)
      localStorage.removeItem(CLAVE.ajustes)
    } catch { /* nada guardado */ }
    setJoyas(joyasIniciales)
    setAjustes(ajustesIniciales)
  }, [])
  const alternar = useCallback((id: string) => {
    setSeleccion((s) => {
      const n = s.includes(id) ? s.filter((x) => x !== id) : [...s, id]
      guardar(CLAVE.seleccion, n)
      return n
    })
  }, [])

  const valor = useMemo<Tienda>(() => ({
    joyas, ajustes, seleccion, guardarJoyas, guardarAjustes, volverAlInicio, alternar,
    wa: (t) => `https://wa.me/${ajustes.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(t)}`,
  }), [joyas, ajustes, seleccion, guardarJoyas, guardarAjustes, volverAlInicio, alternar])

  return <Contexto.Provider value={valor}>{children}</Contexto.Provider>
}

export function useTienda() {
  const t = useContext(Contexto)
  if (!t) throw new Error('Falta ProveedorTienda')
  return t
}
