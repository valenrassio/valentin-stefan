import type { Ajustes, Joya, OpcionMedida } from './datos'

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

// Agrupan piezas que ya existen. Nombres y frases propuestos: los confirma el dueño.
const colecciones: Ajustes['colecciones'] = [
  { slug: 'naturaleza', nombre: 'Naturaleza', frase: 'Un elefante, una víbora, una rosa.', img: '/img/vibora.jpg', visible: true },
  { slug: 'pasiones', nombre: 'Pasiones', frase: 'La música, la bici, una buena mano de cartas.', img: '/img/clave-de-sol.jpg', visible: true },
  { slug: 'perlas', nombre: 'Perlas', frase: 'En fila o de a una.', img: '/img/aros-perla.jpg', visible: true },
]

const o = (id: string, nombre: string, img = '', color?: string): OpcionMedida => ({ id, nombre, img: img && `/img/${img}.jpg`, visible: true, ...(color && { color }) })

// OPCIONES DE EJEMPLO: el dueño las corrige en el panel, sección "A medida".
const medida: Ajustes['medida'] = {
  pieza: [o('anillo', 'Anillo', 'anillo-celeste'), o('alianzas', 'Alianzas', 'alianzas'), o('dije', 'Dije', 'rosa'), o('cadena', 'Cadena'), o('aros', 'Aros', 'aros-gota'), o('pulsera', 'Pulsera', 'pulsera-perlas'), o('otra', 'Otra cosa')],
  'estilo:anillo': [o('liso', 'Liso'), o('sello', 'Sello'), o('piedra', 'Con piedra', 'anillo-celeste'), o('trenzado', 'Trenzado'), o('figura', 'Con una figura')],
  'estilo:alianzas': [o('clasicas', 'Clásicas', 'alianzas'), o('planas', 'Planas'), o('con-piedra', 'Con piedra'), o('dos-metales', 'De dos metales')],
  'estilo:dije': [o('inicial', 'Inicial o nombre'), o('animal', 'Animal', 'elefante'), o('simbolo', 'Símbolo', 'clave-de-sol'), o('medalla', 'Medalla'), o('foto', 'Foto grabada')],
  'estilo:cadena': [o('fina', 'Fina'), o('gruesa', 'Gruesa'), o('grumet', 'Grumet'), o('rolo', 'Rolo')],
  'estilo:aros': [o('argolla', 'Argolla', 'argollas-trenzadas'), o('pasante', 'Pasante'), o('colgante', 'Colgante', 'aros-colgantes'), o('piedra', 'Con piedra', 'aros-largos')],
  'estilo:pulsera': [o('cadena', 'De cadena'), o('perlas', 'Con perlas', 'pulsera-perlas'), o('rigida', 'Rígida'), o('dijes', 'Con dijes')],
  metal: [o('plata', 'Plata'), o('oro', 'Oro'), o('plata-oro', 'Plata con oro')],
  terminacion: [o('brillante', 'Brillante'), o('mate', 'Mate'), o('martillado', 'Martillado'), o('oxidado', 'Oxidado')],
  piedra: [o('sin', 'Sin piedra'), o('circonia', 'Circonia', '', '#e9eef2'), o('perla', 'Perla', '', '#efe6d8'), o('turquesa', 'Turquesa', '', '#3fb8b0'), o('amatista', 'Amatista', '', '#8a5bb0'), o('granate', 'Granate', '', '#8c1c2c'), o('onix', 'Ónix', '', '#151515')],
}

// Qué más se pregunta según la pieza. Las que el dueño agregue preguntan solo el grabado.
export const piezasMedida: Record<string, { medida?: 'talle' | 'par' | 'largo'; grabado: boolean }> = {
  anillo: { medida: 'talle', grabado: true },
  alianzas: { medida: 'par', grabado: true },
  dije: { grabado: true },
  cadena: { medida: 'largo', grabado: false },
  aros: { grabado: false },
  pulsera: { medida: 'largo', grabado: true },
}

export const ajustesIniciales: Ajustes = {
  whatsapp: '',
  horarios: '',
  portadaTitulo: 'Collares con dijes',
  portadaImg: '/img/portada.jpg',
  alianzasTitulo: 'Alianzas',
  alianzasImg: '/img/alianzas-ancha.jpg',
  joyeroTitulo: 'Valentín Stefan',
  joyeroTexto: 'Diseña y fabrica joyas en Villa de Merlo, San Luis.\n\nTrabaja en plata y en oro, y hace piezas a medida a partir de una foto, un dibujo o una idea.',
  joyeroImg: '/img/rosa.jpg', // hasta tener una foto de él trabajando
  dolarTipo: 'blue',
  usdPlata: '6', // PRECIOS FICTICIOS: faltan los reales
  usdOro: '160',
  redondeo: '100',
  tiposImg: { Aros: '/img/argollas-trenzadas.jpg', Dijes: '/img/vibora.jpg', Anillos: '/img/anillo-celeste.jpg', Pulseras: '/img/pulsera-perlas.jpg' },
  franjaJoya: 'negro-y-plateado',
  franjaImg: '/img/negro-plateado-ancha.jpg',
  franjaTitulo: 'Negro y plateado',
  medidaImg: '/img/portada.jpg', // hasta tener una foto de Valentín trabajando
  medidaTitulo: 'Diseño y fabricación\nde joyas a medida',
  cuidadosIntro: 'Sacate las joyas para bañarte, nadar, dormir o usar productos de limpieza. Con eso ya duran mucho más.',
  cuidados: [
    { titulo: 'Plata', texto: 'Es normal que se oscurezca con el tiempo: no está dañada. Se limpia con un paño suave para plata. Guardala seca, en una bolsita cerrada y separada de otras piezas.' },
    { titulo: 'Oro', texto: 'Lavala con agua tibia, jabón neutro y un cepillo muy suave. Enjuagá y secá bien. Guardala aparte, porque se puede rayar con otras joyas.' },
    { titulo: 'Perlas', texto: 'Ponételas al final, después del perfume y las cremas. Al sacártelas, pasales un paño suave. No las dejes en remojo.' },
    { titulo: 'Piedras', texto: 'Evitá los golpes y los cambios bruscos de temperatura. Si notás que una piedra se mueve, no la uses hasta que la revise un joyero.' },
    { titulo: 'Terminación oxidada', texto: 'El tono oscuro es parte del diseño. No uses líquidos para limpiar plata, porque lo borran.' },
  ],
  medidas: [
    { titulo: 'Anillo', texto: 'Rodeá la base del dedo con un hilo o una tira de papel, sin apretar. Marcá dónde se juntan las puntas y medí el largo en milímetros. Tiene que pasar cómodo por el nudillo.' },
    { titulo: 'Pulsera', texto: 'Medí el contorno de la muñeca y sumale uno o dos centímetros, según cuán suelta te guste.' },
    { titulo: 'Cadena', texto: 'Medí una que ya te quede bien, abierta y estirada, de punta a punta.' },
  ],
  medida,
  colecciones,
}

const j = (id: string, nombre: string, tipo: Joya['tipo'], material: string, img: string, extra: Partial<Joya> = {}): Joya => ({
  id, nombre, tipo, material, img: `/img/${img}.jpg`, visible: true, modo: 'dolar', precio: '', metal: 'Plata', gramos: '', ...extra,
})

// Los gramos y los extras en dólares también son ficticios, igual que el metal de las que no dicen "Plata".
export const joyasIniciales: Joya[] = [
  j('elefante', 'Elefante', 'Dijes', '', 'elefante', { coleccion: 'naturaleza', gramos: '28', destacada: true }),
  j('argollas-trenzadas', 'Argollas trenzadas', 'Aros', 'Plata', 'argollas-trenzadas', { gramos: '7' }),
  j('anillo-piedra-celeste', 'Anillo piedra celeste', 'Anillos', '', 'anillo-celeste', { gramos: '3,5', extraUsd: '25' }),
  j('aros-largos-con-piedra', 'Aros largos con piedra', 'Aros', 'Plata', 'aros-largos', { gramos: '5', extraUsd: '18' }),
  j('pulsera-de-perlas', 'Pulsera de perlas', 'Pulseras', '', 'pulsera-perlas', { coleccion: 'perlas', gramos: '4', extraUsd: '20' }),
  j('vibora', 'Víbora', 'Dijes', '', 'vibora', { coleccion: 'naturaleza', gramos: '6', extraUsd: '22', destacada: true }),
  j('aros-gota', 'Aros gota', 'Aros', 'Plata', 'aros-gota', { gramos: '8' }),
  j('clave-de-sol', 'Clave de sol', 'Dijes', 'Plata', 'clave-de-sol', { coleccion: 'pasiones', gramos: '4', extraUsd: '12' }),
  j('rosa', 'Rosa', 'Dijes', '', 'rosa', { coleccion: 'naturaleza', gramos: '14' }),
  j('aros-de-perla', 'Aros de perla', 'Aros', 'Plata', 'aros-perla', { coleccion: 'perlas', gramos: '6', extraUsd: '15' }),
  j('negro-y-plateado', 'Conjunto negro y plateado', 'Collares', 'Collar y aros', 'negro-plateado', {
    gramos: '22', extraUsd: '15',
    destacada: true,
    galeria: ['/img/negro-plateado-aro.jpg', '/img/negro-plateado-detalle.jpg'],
    partes: ['Conjunto', 'Solo collar', 'Solo aros'],
    detalle: 'Dije rectangular con relieve plateado sobre fondo negro. Los aros repiten el mismo diseño en chico.',
  }),
  j('bicicleta', 'Bicicleta', 'Dijes', 'Plata', 'bicicleta', { coleccion: 'pasiones', gramos: '5', extraUsd: '14' }),
  j('aros-corazon-con-piedra', 'Aros corazón con piedra', 'Aros', 'Plata', 'aros-corazon', { gramos: '4', extraUsd: '16' }),
  j('escalera-real', 'Escalera real', 'Dijes', '', 'escalera-real', { coleccion: 'pasiones', gramos: '18', extraUsd: '30' }),
  j('aros-colgantes-corazon', 'Aros colgantes corazón', 'Aros', '', 'aros-colgantes', { gramos: '3,5', extraUsd: '10' }),
  j('alianzas-clasicas', 'Alianzas clásicas', 'Alianzas', 'Plata u oro', 'alianzas', { gramos: '8', gramosOro: '12', pagina: '/alianzas/', destacada: true, ancha: '/img/alianzas-ancha.jpg' }),
]
