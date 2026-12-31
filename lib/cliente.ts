import type { Ajustes, Joya } from './datos'

// TODO lo propio de este cliente en cuanto a datos. Para otro cliente se cambia este archivo,
// las fotos de public/img, el logo (components/Logo.tsx, app/icon.svg) y el diseño (páginas y app/globals.css).
// No se tocan: lib/datos.ts, lib/tienda.tsx, lib/supabase.ts, components/Panel.tsx ni supabase/.
export const cliente = {
  id: 'vs', // separa lo guardado en el navegador de otros sitios del mismo dominio (github.io)
  nombre: 'Valentin Stefan Joyas',
  marca: 'VALENTIN STEFAN',
  rubro: 'JOYAS',
  descripcion: 'Joyas en Villa de Merlo, San Luis: dijes, aros, anillos, alianzas y piezas a medida.',
  saludo: 'Hola Valentín,',
  direccion: 'Av. del Sol 415, Villa de Merlo, San Luis',
  referencia: 'Frente al Hotel Clima 3',
  instagram: 'https://www.instagram.com/joyasvalentinstefan/',
}

export const TIPOS = ['Anillos', 'Alianzas', 'Aros', 'Collares', 'Pulseras', 'Dijes'] as const

export const ajustesIniciales: Ajustes = {
  whatsapp: '',
  horarios: '',
  portadaTitulo: 'Collares con dijes',
  portadaImg: '/img/portada.jpg',
}

const j = (id: string, nombre: string, tipo: Joya['tipo'], material: string, img: string, extra: Partial<Joya> = {}): Joya => ({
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
  j('alianzas-clasicas', 'Alianzas clásicas', 'Alianzas', 'Plata u oro', 'alianzas', { pagina: '/alianzas/', destacada: true, ancha: '/img/alianzas-ancha.jpg' }),
]
