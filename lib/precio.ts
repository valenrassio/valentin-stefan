import type { Ajustes, Joya, Metal } from './datos'
import type { DolarDia } from './dolar'

/** Lee lo que se escribe en el panel: "3,5" o "3.5". */
export const numero = (s?: string) => {
  const n = Number((s ?? '').trim().replace(',', '.'))
  return Number.isFinite(n) && n > 0 ? n : 0
}
export const pesos = (n: number) => '$\u00a0' + Math.round(n).toLocaleString('es-AR')
export const dolares = (n: number) => 'US$\u00a0' + n.toLocaleString('es-AR', { maximumFractionDigits: 2 })

export type Cuenta = { metal: Metal; gramos: number; usdGramo: number; extra: number; usd: number; dolar: number; exacto: number; total: number }

/** (gramos × US$ por gramo + extra) × dólar del día, redondeado para arriba. */
export function hacerCuenta(x: Joya, a: Ajustes, hoy: DolarDia | undefined, metal: Metal = x.metal): Cuenta | null {
  const gramos = numero(metal === x.metal ? x.gramos : x.gramosOro)
  const usdGramo = numero(metal === 'Oro' ? a.usdOro : a.usdPlata)
  const dolar = hoy?.[a.dolarTipo] ?? 0
  if (!gramos || !usdGramo || !dolar) return null
  const extra = numero(x.extraUsd)
  const usd = gramos * usdGramo + extra
  const exacto = usd * dolar
  const paso = numero(a.redondeo) || 1
  // Se limpia el ruido de los decimales antes de redondear, para no saltar un escalón de más.
  return { metal, gramos, usdGramo, extra, usd, dolar, exacto, total: Math.ceil(Number((exacto / paso).toFixed(6))) * paso }
}

export function precioDe(x: Joya, a: Ajustes, hoy: DolarDia | undefined, metal?: Metal): number | null {
  if (x.modo === 'fijo') return numero(x.precio) || null
  if (x.modo === 'dolar') return hacerCuenta(x, a, hoy, metal)?.total ?? null
  return null
}
