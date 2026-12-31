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
  // El dólar de cada día, que guarda .github/workflows/dolar.yml en la rama "datos" de este repo.
  dolarUrl: 'https://raw.githubusercontent.com/valenrassio/valentin-stefan/datos/dolar.json',
}

export const TIPOS = ['Anillos', 'Alianzas', 'Aros', 'Collares', 'Pulseras', 'Dijes'] as const

export const ajustesIniciales: Ajustes = {
  whatsapp: '',
  horarios: '',
  portadaTitulo: 'Collares con dijes',
  portadaImg: '/img/portada.jpg',
  dolarTipo: 'blue',
  usdPlata: '6', // PRECIOS FICTICIOS: faltan los reales
  usdOro: '160',
  redondeo: '100',
}

const j = (id: string, nombre: string, tipo: Joya['tipo'], material: string, img: string, extra: Partial<Joya> = {}): Joya => ({
  id, nombre, tipo, material, img: `/img/${img}.jpg`, visible: true, modo: 'dolar', precio: '', metal: 'Plata', gramos: '', ...extra,
})

// Los gramos y los extras en dólares también son ficticios, igual que el metal de las que no dicen "Plata".
export const joyasIniciales: Joya[] = [
  j('elefante', 'Elefante', 'Dijes', '', 'elefante', { gramos: '28', destacada: true }),
  j('argollas-trenzadas', 'Argollas trenzadas', 'Aros', 'Plata', 'argollas-trenzadas', { gramos: '7' }),
  j('anillo-piedra-celeste', 'Anillo piedra celeste', 'Anillos', '', 'anillo-celeste', { gramos: '3,5', extraUsd: '25' }),
  j('aros-largos-con-piedra', 'Aros largos con piedra', 'Aros', 'Plata', 'aros-largos', { gramos: '5', extraUsd: '18' }),
  j('pulsera-de-perlas', 'Pulsera de perlas', 'Pulseras', '', 'pulsera-perlas', { gramos: '4', extraUsd: '20' }),
  j('vibora', 'Víbora', 'Dijes', '', 'vibora', { gramos: '6', extraUsd: '22', destacada: true }),
  j('aros-gota', 'Aros gota', 'Aros', 'Plata', 'aros-gota', { gramos: '8' }),
  j('clave-de-sol', 'Clave de sol', 'Dijes', 'Plata', 'clave-de-sol', { gramos: '4', extraUsd: '12' }),
  j('rosa', 'Rosa', 'Dijes', '', 'rosa', { gramos: '14' }),
  j('aros-de-perla', 'Aros de perla', 'Aros', 'Plata', 'aros-perla', { gramos: '6', extraUsd: '15' }),
  j('negro-y-plateado', 'Conjunto negro y plateado', 'Collares', 'Collar y aros', 'negro-plateado', {
    gramos: '22', extraUsd: '15',
    destacada: true,
    galeria: ['/img/negro-plateado-aro.jpg', '/img/negro-plateado-detalle.jpg'],
    partes: ['Conjunto', 'Solo collar', 'Solo aros'],
    detalle: 'Dije rectangular con relieve plateado sobre fondo negro. Los aros repiten el mismo diseño en chico.',
  }),
  j('bicicleta', 'Bicicleta', 'Dijes', 'Plata', 'bicicleta', { gramos: '5', extraUsd: '14' }),
  j('aros-corazon-con-piedra', 'Aros corazón con piedra', 'Aros', 'Plata', 'aros-corazon', { gramos: '4', extraUsd: '16' }),
  j('escalera-real', 'Escalera real', 'Dijes', '', 'escalera-real', { gramos: '18', extraUsd: '30' }),
  j('aros-colgantes-corazon', 'Aros colgantes corazón', 'Aros', '', 'aros-colgantes', { gramos: '3,5', extraUsd: '10' }),
  j('alianzas-clasicas', 'Alianzas clásicas', 'Alianzas', 'Plata u oro', 'alianzas', { gramos: '8', gramosOro: '12', pagina: '/alianzas/', destacada: true, ancha: '/img/alianzas-ancha.jpg' }),
]
