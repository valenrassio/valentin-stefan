'use client'
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { ajustesIniciales, cliente, joyasIniciales } from './cliente'
import type { Ajustes, Joya, Metal } from './datos'
import { dolarGuardado, leerDolar, type DolarDia } from './dolar'
import { pesos, precioDe } from './precio'
import { conSupabase, escribirAjustes, escribirJoya, leerTodo } from './supabase'

// Sin Supabase (muestra): lo que se cambia en /admin queda en este navegador.
// Con Supabase: manda la base, y el navegador guarda la última copia buena por si la base no responde.
const modo = conSupabase ? 'copia-' : ''
const CLAVE = { joyas: `${cliente.id}-${modo}joyas`, ajustes: `${cliente.id}-${modo}ajustes`, seleccion: `${cliente.id}-seleccion` }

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

// Lo guardado antes de los precios en dólares no trae esos campos: se completan.
const inicial = new Map(joyasIniciales.map((x) => [x.id, x]))
const completar = (j: Joya): Joya => {
  const i = inicial.get(j.id)
  const x = { ...j, coleccion: j.coleccion ?? i?.coleccion }
  if (x.modo) return x
  return { ...x, modo: x.precio ? 'fijo' : (i?.modo ?? 'consultar'), metal: i?.metal ?? 'Plata', gramos: i?.gramos ?? '', gramosOro: i?.gramosOro, extraUsd: i?.extraUsd }
}

type Tienda = {
  dias: DolarDia[] // el dólar de cada día; el primero es el que vale hoy
  precio: (x: Joya, metal?: Metal) => string // '' = a consultar
  joyas: Joya[]
  ajustes: Ajustes
  seleccion: string[]
  guardarJoya: (j: Joya) => Promise<boolean>
  guardarAjustes: (a: Ajustes) => Promise<boolean>
  recargar: () => Promise<void>
  volverAlInicio: () => void
  alternar: (id: string) => void
  wa: (texto: string) => string
}
const Contexto = createContext<Tienda | null>(null)

export function ProveedorTienda({ children }: { children: React.ReactNode }) {
  const [joyas, setJoyas] = useState(joyasIniciales)
  const [ajustes, setAjustes] = useState(ajustesIniciales)
  const [dias, setDias] = useState<DolarDia[]>([])
  const [seleccion, setSeleccion] = useState<string[]>([])

  const recargar = useCallback(async () => {
    if (!conSupabase) return
    const d = await leerTodo()
    if (!d) return // la base no respondió: queda lo que ya se ve
    const a = { ...ajustesIniciales, ...d.ajustes }
    setJoyas(d.joyas.map(completar))
    setAjustes(a)
    // Solo lo visible: el dueño, adentro del panel, también lee las piezas ocultas.
    guardar(CLAVE.joyas, d.joyas.filter((x) => x.visible))
    guardar(CLAVE.ajustes, a)
  }, [])

  useEffect(() => {
    const cargar = () => {
      setJoyas(leer(CLAVE.joyas, joyasIniciales).map(completar))
      setAjustes({ ...ajustesIniciales, ...leer(CLAVE.ajustes, {}) })
      setSeleccion(leer(CLAVE.seleccion, []))
    }
    cargar()
    if (conSupabase) { recargar(); return }
    window.addEventListener('storage', cargar) // panel y sitio abiertos en dos pestañas
    return () => window.removeEventListener('storage', cargar)
  }, [recargar])

  useEffect(() => {
    setDias(dolarGuardado())
    const mirar = () => { if (!document.hidden) leerDolar().then(setDias) }
    mirar()
    // Si la página queda abierta, a las 8 cambia sola.
    const t = setInterval(mirar, 5 * 60_000)
    document.addEventListener('visibilitychange', mirar)
    return () => { clearInterval(t); document.removeEventListener('visibilitychange', mirar) }
  }, [])

  const guardarJoya = useCallback(async (x: Joya) => {
    if (conSupabase) {
      const ok = await escribirJoya(x)
      if (ok) await recargar()
      return ok
    }
    const van = leer(CLAVE.joyas, joyas).map(completar) // lo último guardado: puede venir otra justo antes
    const n = van.some((y) => y.id === x.id) ? van.map((y) => (y.id === x.id ? x : y)) : [x, ...van]
    const ok = guardar(CLAVE.joyas, n)
    if (ok) setJoyas(n)
    return ok
  }, [joyas, recargar])
  const guardarAjustes = useCallback(async (n: Ajustes) => {
    if (conSupabase) {
      const ok = await escribirAjustes(n)
      if (ok) await recargar()
      return ok
    }
    const ok = guardar(CLAVE.ajustes, n)
    if (ok) setAjustes(n)
    return ok
  }, [recargar])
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
    dias,
    precio: (x, metal) => { const p = precioDe(x, ajustes, dias[0], metal); return p ? pesos(p) : '' },
    joyas, ajustes, seleccion, guardarJoya, guardarAjustes, recargar, volverAlInicio, alternar,
    wa: (t) => `https://wa.me/${ajustes.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(t)}`,
  }), [dias, joyas, ajustes, seleccion, guardarJoya, guardarAjustes, recargar, volverAlInicio, alternar])

  return <Contexto.Provider value={valor}>{children}</Contexto.Provider>
}

export function useTienda() {
  const t = useContext(Contexto)
  if (!t) throw new Error('Falta ProveedorTienda')
  return t
}
