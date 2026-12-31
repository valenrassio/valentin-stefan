// Datos de arranque. El panel los pisa (lib/tienda.tsx); con Supabase, van a venir de ahí.
export const TIPOS = ['Anillos', 'Alianzas', 'Aros', 'Collares', 'Pulseras', 'Dijes'] as const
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
}

export type Ajustes = {
  whatsapp: string
  horarios: string
  portadaTitulo: string
  portadaImg: string
}

export const ajustesIniciales: Ajustes = {
  whatsapp: '',
  horarios: '',
  portadaTitulo: 'Collares con dijes',
  portadaImg: '/img/portada.jpg',
}

const j = (id: string, nombre: string, tipo: Tipo, material: string, img: string, extra: Partial<Joya> = {}): Joya => ({
  id, nombre, tipo, material, img: `/img/${img}.jpg`, visible: true, precio: '', ...extra,
})

export const joyasIniciales: Joya[] = [
  j('elefante', 'Elefante', 'Dijes', '', 'elefante', { destacada: true }),
  j('argollas-trenzadas', 'Argollas trenzadas', 'Aros', 'Plata', 'argollas-trenzadas'),
  j('anillo-piedra-celeste', 'Anillo piedra celeste', 'Anillos', '', 'anillo-celeste'),
  j('aros-largos-con-piedra', 'Aros largos con piedra', 'Aros', 'Plata', 'aros-largos'),
  j('pulsera-de-perlas', 'Pulsera de perlas', 'Pulseras', '', 'pulsera-perlas'),
  j('vibora', 'Víbora', 'Dijes', '', 'vibora', { destacada: true }),
  j('aros-gota', 'Aros gota', 'Aros', 'Plata', 'aros-gota'),
  j('clave-de-sol', 'Clave de sol', 'Dijes', 'Plata', 'clave-de-sol'),
  j('rosa', 'Rosa', 'Dijes', '', 'rosa'),
  j('aros-de-perla', 'Aros de perla', 'Aros', 'Plata', 'aros-perla'),
  j('negro-y-plateado', 'Conjunto negro y plateado', 'Collares', 'Collar y aros', 'negro-plateado', {
    destacada: true,
    galeria: ['/img/negro-plateado-aro.jpg', '/img/negro-plateado-detalle.jpg'],
    partes: ['Conjunto', 'Solo collar', 'Solo aros'],
    detalle: 'Dije rectangular con relieve plateado sobre fondo negro. Los aros repiten el mismo diseño en chico.',
  }),
  j('bicicleta', 'Bicicleta', 'Dijes', 'Plata', 'bicicleta'),
  j('aros-corazon-con-piedra', 'Aros corazón con piedra', 'Aros', 'Plata', 'aros-corazon'),
  j('escalera-real', 'Escalera real', 'Dijes', '', 'escalera-real'),
  j('aros-colgantes-corazon', 'Aros colgantes corazón', 'Aros', '', 'aros-colgantes'),
  j('alianzas-clasicas', 'Alianzas clásicas', 'Alianzas', 'Plata u oro', 'alianzas', { destacada: true, ancha: '/img/alianzas-ancha.jpg' }),
]

export const tipoAUrl = (t: Tipo) => t.toLowerCase()
export const urlATipo = (u: string) => TIPOS.find((t) => tipoAUrl(t) === u)

const inicial = new Set(joyasIniciales.map((x) => x.id))
// Las piezas creadas en el panel no tienen página propia hasta volver a publicar.
export const urlJoya = (x: Joya) =>
  x.id === 'alianzas-clasicas' ? '/alianzas/' : inicial.has(x.id) ? `/joya/${x.id}/` : `/joya/ver/?id=${encodeURIComponent(x.id)}`

const base = process.env.NEXT_PUBLIC_BASE_PATH || ''
export const foto = (src: string) => (src.startsWith('/') ? base + src : src)

export const precioTexto = (p: string) => (p ? '$ ' + Number(p).toLocaleString('es-AR') : 'Consultar precio')
