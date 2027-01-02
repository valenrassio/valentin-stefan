import { cliente } from './cliente'

// El dólar que usa la web es uno por día: lo guarda .github/workflows/dolar.yml antes de las 8
// y empieza a valer a las 8:00 de Argentina, igual para todos los que entran.
export const TIPOS_DOLAR = { blue: 'Blue', oficial: 'Oficial', bolsa: 'MEP' } as const
export type TipoDolar = keyof typeof TIPOS_DOLAR
export type DolarDia = { dia: string } & Record<TipoDolar, number>
export type DolarVivo = Record<TipoDolar, { compra: number; venta: number; hora: string }>

const CLAVE = `${cliente.id}-dolar`
const HORA = 3600_000
const desde = (d: DolarDia) => Date.parse(`${d.dia}T08:00:00-03:00`)
const bueno = (d: DolarDia) => !!d && !Number.isNaN(desde(d)) && Object.keys(TIPOS_DOLAR).every((t) => d[t as TipoDolar] > 0)

/** Los días que ya entraron en vigencia, el más nuevo primero. */
export const vigentes = (dias: DolarDia[], ahora = Date.now()) =>
  dias.filter((d) => bueno(d) && desde(d) <= ahora).sort((a, b) => desde(b) - desde(a))

/** Cotización de este momento, para mostrar en el panel. */
export async function dolarVivo(): Promise<DolarVivo | null> {
  try {
    const r = await fetch('https://dolarapi.com/v1/dolares', { signal: AbortSignal.timeout(8000) })
    if (!r.ok) return null
    const lista = (await r.json()) as { casa: string; compra: number; venta: number; fechaActualizacion: string }[]
    const uno = (casa: string) => {
      const d = lista.find((x) => x.casa === casa)
      if (!d || !(d.venta > 0)) throw new Error(casa)
      return { compra: d.compra, venta: d.venta, hora: d.fechaActualizacion }
    }
    return { blue: uno('blue'), oficial: uno('oficial'), bolsa: uno('bolsa') }
  } catch {
    return null
  }
}

export function dolarGuardado(): DolarDia[] {
  try { return vigentes(JSON.parse(localStorage.getItem(CLAVE) || '[]')) } catch { return [] }
}

export async function leerDolar(): Promise<DolarDia[]> {
  const guardado = dolarGuardado()
  let dias = guardado
  try {
    const r = await fetch(cliente.dolarUrl, { signal: AbortSignal.timeout(8000) })
    if (r.ok) {
      const nuevos = vigentes(await r.json())
      if (nuevos.length) dias = nuevos
    }
  } catch { /* sin conexión: queda el último guardado */ }
  // Si pasaron las 8 y el registro de hoy no llegó, se usa la cotización del momento.
  const falta = () => !dias.length || Date.now() - desde(dias[0]) >= 24 * HORA
  // La que ya se buscó hoy en este navegador se mantiene, para que el precio no cambie durante el día.
  if (falta() && guardado.length) dias = [guardado[0], ...dias.filter((d) => d.dia !== guardado[0].dia)]
  if (falta()) {
    const v = await dolarVivo()
    if (v) {
      const dia = new Date(Date.now() - 11 * HORA).toISOString().slice(0, 10) // el día argentino, contado desde las 8
      dias = [{ dia, blue: v.blue.venta, oficial: v.oficial.venta, bolsa: v.bolsa.venta }, ...dias.filter((d) => d.dia !== dia)]
    }
  }
  try { localStorage.setItem(CLAVE, JSON.stringify(dias)) } catch { /* sin lugar */ }
  return dias
}
