// Después de "next build": en Windows, Next escribe los archivos de precarga en carpetas
// (__next.joyas/__PAGE__.txt) pero el sitio los pide con puntos (__next.joyas.__PAGE__.txt).
import { readdirSync, renameSync, rmSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

function aplanar(carpeta, prefijo, destino) {
  for (const e of readdirSync(carpeta, { withFileTypes: true })) {
    const ruta = join(carpeta, e.name)
    const nombre = `${prefijo}.${e.name}`
    if (e.isDirectory()) aplanar(ruta, nombre, destino)
    else renameSync(ruta, join(destino, nombre))
  }
}
function recorrer(carpeta) {
  for (const e of readdirSync(carpeta, { withFileTypes: true })) {
    if (!e.isDirectory() || e.name === '_next') continue
    const ruta = join(carpeta, e.name)
    if (e.name.startsWith('__next.')) {
      aplanar(ruta, e.name, carpeta)
      rmSync(ruta, { recursive: true })
    } else recorrer(ruta)
  }
}
recorrer('out')
writeFileSync('out/.nojekyll', '') // GitHub Pages ignora las carpetas con "_" sin esto
