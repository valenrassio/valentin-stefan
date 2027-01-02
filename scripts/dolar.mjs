// Guarda el dólar del día en el archivo que recibe. Lo corre GitHub todos los días (.github/workflows/dolar.yml).
import { existsSync, readFileSync, writeFileSync } from 'node:fs'

const archivo = process.argv[2]
const dias = existsSync(archivo) ? JSON.parse(readFileSync(archivo, 'utf8')) : []
// La fecha UTC cambia a las 21:00 de Argentina: desde esa hora se prepara el dólar del día siguiente.
const ahora = new Date()
const hoy = ahora.toISOString().slice(0, 10)
// Antes de las 8:00 (11 UTC) todavía no lo usa nadie, así que se puede actualizar. Después queda fijo.
if (dias[0]?.dia === hoy && ahora.getUTCHours() >= 11) {
  console.log('El dólar de hoy ya está.')
  process.exit()
}
const r = await fetch('https://dolarapi.com/v1/dolares', { signal: AbortSignal.timeout(20_000) })
if (!r.ok) throw new Error(`dolarapi respondió ${r.status}`)
const lista = await r.json()
const anteriores = dias.filter((d) => d.dia !== hoy)
const nuevo = { dia: hoy }
for (const casa of ['blue', 'oficial', 'bolsa']) {
  const venta = lista.find((x) => x.casa === casa)?.venta
  if (!(venta > 0)) throw new Error(`Falta el dólar ${casa}`)
  // Un salto así casi seguro es un error de la fuente: mejor seguir con el último y que GitHub avise.
  const antes = anteriores[0]?.[casa]
  if (antes && Math.abs(venta / antes - 1) > 0.5) throw new Error(`Salto raro en ${casa}: ${antes} a ${venta}`)
  nuevo[casa] = venta
}
writeFileSync(archivo, JSON.stringify([nuevo, ...anteriores].slice(0, 60)) + '\n')
console.log(nuevo)
