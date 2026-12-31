// Guarda el dólar del día en el archivo que recibe. Lo corre GitHub todos los días (.github/workflows/dolar.yml).
import { existsSync, readFileSync, writeFileSync } from 'node:fs'

const archivo = process.argv[2]
const dias = existsSync(archivo) ? JSON.parse(readFileSync(archivo, 'utf8')) : []
const hoy = new Date(Date.now() - 3 * 3600_000).toISOString().slice(0, 10) // Argentina, UTC-3
if (dias[0]?.dia === hoy) {
  console.log('El dólar de hoy ya está.')
  process.exit()
}
const r = await fetch('https://dolarapi.com/v1/dolares', { signal: AbortSignal.timeout(20_000) })
if (!r.ok) throw new Error(`dolarapi respondió ${r.status}`)
const lista = await r.json()
const nuevo = { dia: hoy }
for (const casa of ['blue', 'oficial', 'bolsa']) {
  const venta = lista.find((x) => x.casa === casa)?.venta
  if (!(venta > 0)) throw new Error(`Falta el dólar ${casa}`)
  // Un salto así casi seguro es un error de la fuente: mejor seguir con el último y que GitHub avise.
  const antes = dias[0]?.[casa]
  if (antes && Math.abs(venta / antes - 1) > 0.5) throw new Error(`Salto raro en ${casa}: ${antes} a ${venta}`)
  nuevo[casa] = venta
}
writeFileSync(archivo, JSON.stringify([nuevo, ...dias].slice(0, 60)) + '\n')
console.log(nuevo)
