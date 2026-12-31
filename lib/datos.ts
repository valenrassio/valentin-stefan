import { joyasIniciales, TIPOS } from './cliente'

export type Tipo = (typeof TIPOS)[number]

export type Joya = {
  id: string
  nombre: string
  tipo: Tipo
  material: string
  img: string
  visible: boolean
  precio: string // solo números; vacío = "Consultar precio"
  detalle?: string
  destacada?: boolean // ocupa doble lugar en el catálogo
  ancha?: string // foto apaisada, para la franja de todo el ancho
  galeria?: string[]
  partes?: string[]
  pagina?: string // si tiene una página especial en vez de la ficha
}

export type Ajustes = {
  whatsapp: string
  horarios: string
  portadaTitulo: string
  portadaImg: string
}

export const tipoAUrl = (t: Tipo) => t.toLowerCase()
export const urlATipo = (u: string) => TIPOS.find((t) => tipoAUrl(t) === u)

const inicial = new Set(joyasIniciales.map((x) => x.id))
// Las piezas creadas en el panel no tienen página propia hasta volver a publicar.
export const urlJoya = (x: Joya) =>
  x.pagina ?? (inicial.has(x.id) ? `/joya/${x.id}/` : `/joya/ver/?id=${encodeURIComponent(x.id)}`)

const base = process.env.NEXT_PUBLIC_BASE_PATH || ''
export const foto = (src: string) => (src.startsWith('/') ? base + src : src)

export const precioTexto = (p: string) => (p ? '$ ' + Number(p).toLocaleString('es-AR') : 'Consultar precio')
