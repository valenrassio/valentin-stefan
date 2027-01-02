import { ajustesIniciales, joyasIniciales, TIPOS } from './cliente'
import type { TipoDolar } from './dolar'

export type Tipo = (typeof TIPOS)[number]

export type Metal = 'Plata' | 'Oro'

export type Joya = {
  id: string
  nombre: string
  tipo: Tipo
  material: string
  img: string
  visible: boolean
  modo: 'dolar' | 'fijo' | 'consultar' // cómo se arma el precio (lib/precio.ts)
  precio: string // en pesos, solo para el modo fijo
  metal: Metal // para la cuenta; lo que lee el cliente es "material"
  gramos: string
  gramosOro?: string // si la pieza de plata también se hace en oro
  extraUsd?: string // piedras, mano de obra
  detalle?: string
  coleccion?: string // slug de la colección; '' = ninguna
  destacada?: boolean // ocupa doble lugar en el catálogo
  ancha?: string // foto apaisada, para la franja de todo el ancho
  galeria?: string[]
  partes?: string[]
  pagina?: string // si tiene una página especial en vez de la ficha
}

// Una opción de la página "A medida". Las listas van por clave: pieza, metal, terminacion, piedra y estilo:<id de la pieza>.
export type OpcionMedida = { id: string; nombre: string; img: string; visible: boolean; color?: string }

export type Coleccion = { slug: string; nombre: string; frase: string; img: string; visible: boolean }

export type Consejo = { titulo: string; texto: string }

export type Ajustes = {
  tiposImg: Record<string, string> // las fotos de cada tipo en el inicio
  franjaJoya: string // id de la joya; '' = sin franja
  franjaImg: string
  franjaTitulo: string
  medidaImg: string
  medidaTitulo: string
  cuidadosIntro: string
  cuidados: Consejo[]
  medidas: Consejo[]
  colecciones: Coleccion[]
  whatsapp: string
  horarios: string
  portadaTitulo: string
  portadaImg: string
  alianzasTitulo: string
  alianzasImg: string
  joyeroTitulo: string
  joyeroTexto: string
  joyeroImg: string
  dolarTipo: TipoDolar
  usdPlata: string // US$ por gramo
  usdOro: string
  redondeo: string // en pesos
  medida: Record<string, OpcionMedida[]>
}

export const tipoAUrl = (t: Tipo) => t.toLowerCase()
export const urlATipo = (u: string) => TIPOS.find((t) => tipoAUrl(t) === u)

const inicial = new Set(joyasIniciales.map((x) => x.id))
// Las piezas creadas en el panel no tienen página propia hasta volver a publicar.
export const urlJoya = (x: Joya) =>
  x.pagina ?? (inicial.has(x.id) ? `/joya/${x.id}/` : `/joya/ver/?id=${encodeURIComponent(x.id)}`)

const conPagina = new Set(ajustesIniciales.colecciones.map((c) => c.slug))
export const urlColeccion = (slug: string) => (conPagina.has(slug) ? `/coleccion/${slug}/` : `/coleccion/ver/?id=${encodeURIComponent(slug)}`)

const base = process.env.NEXT_PUBLIC_BASE_PATH || ''
export const foto = (src: string) => (src.startsWith('/') ? base + src : src)
