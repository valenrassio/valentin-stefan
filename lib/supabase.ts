import type { SupabaseClient } from '@supabase/supabase-js'
import type { Ajustes, Joya } from './datos'

// Cada cliente tiene SU proyecto de Supabase. Estas dos variables son públicas por diseño:
// lo que protege los datos son los permisos de supabase/esquema.sql.
// La clave secreta (service_role / sb_secret) no va nunca en este proyecto.
const url = process.env.NEXT_PUBLIC_SUPABASE_URL
const clave = process.env.NEXT_PUBLIC_SUPABASE_KEY
export const conSupabase = !!(url && clave)

let sb: Promise<SupabaseClient> | null = null
const base = () => (sb ??= import('@supabase/supabase-js').then((m) => m.createClient(url!, clave!)))

type Fila = { id: string; nombre: string; tipo: string; material: string; img: string; visible: boolean; precio: number | null; detalle: string | null; extra: Partial<Joya> }

export async function leerTodo(): Promise<{ joyas: Joya[]; ajustes: Partial<Ajustes> } | null> {
  try {
    const b = await base()
    const [j, a] = await Promise.all([
      b.from('joyas').select('id,nombre,tipo,material,img,visible,precio,detalle,extra').order('orden').order('creada', { ascending: false }),
      b.from('ajustes').select('datos').maybeSingle(),
    ])
    if (j.error || a.error) return null
    return {
      joyas: (j.data as Fila[]).map(({ extra, precio, detalle, ...f }) => ({ ...extra, ...f, precio: precio === null ? '' : String(precio), detalle: detalle ?? '' }) as Joya),
      ajustes: a.data?.datos ?? {},
    }
  } catch {
    return null
  }
}

// Las fotos nuevas llegan como data: desde el panel; se suben y se guarda la dirección.
async function subirFoto(b: SupabaseClient, img: string): Promise<string> {
  if (!img.startsWith('data:image/')) return img
  const archivo = await (await fetch(img)).blob()
  const nombre = `${crypto.randomUUID()}.jpg`
  const { error } = await b.storage.from('fotos').upload(nombre, archivo, { contentType: 'image/jpeg', cacheControl: '31536000' })
  if (error) throw error
  return b.storage.from('fotos').getPublicUrl(nombre).data.publicUrl
}

// Sube las fotos nuevas que haya en cualquier parte de los ajustes.
async function subirFotos<T>(b: SupabaseClient, v: T): Promise<T> {
  if (typeof v === 'string') return (await subirFoto(b, v)) as T
  if (Array.isArray(v)) return (await Promise.all(v.map((x) => subirFotos(b, x)))) as T
  if (v && typeof v === 'object') return Object.fromEntries(await Promise.all(Object.entries(v).map(async ([k, x]) => [k, await subirFotos(b, x)]))) as T
  return v
}

export async function escribirJoya(x: Joya): Promise<boolean> {
  try {
    const b = await base()
    const { id, nombre, tipo, material, visible, precio, detalle, img, ...extra } = x
    const fila = { id, nombre, tipo, material, visible, precio: precio ? Number(precio) : null, detalle: detalle || null, img: await subirFoto(b, img), extra }
    // select(): si los permisos no dejan escribir, vuelve vacío en vez de parecer guardado.
    const { data, error } = await b.from('joyas').upsert(fila).select('id')
    return !error && data.length === 1
  } catch {
    return false
  }
}

export async function escribirAjustes(a: Ajustes): Promise<boolean> {
  try {
    const b = await base()
    const datos = await subirFotos(b, a)
    const { data, error } = await b.from('ajustes').upsert({ id: 1, datos }).select('id')
    return !error && data.length === 1
  } catch {
    return false
  }
}

export async function esAdmin(): Promise<boolean> {
  try {
    const b = await base()
    if (!(await b.auth.getSession()).data.session) return false
    return (await b.rpc('es_admin')).data === true
  } catch {
    return false
  }
}

/** Devuelve el problema para mostrar, o '' si entró. */
export async function entrar(email: string, password: string): Promise<string> {
  try {
    const b = await base()
    const { error } = await b.auth.signInWithPassword({ email, password })
    if (error) return error.status === 400 ? 'El mail o la contraseña no coinciden.' : 'No pudimos conectar. Probá de nuevo en un rato.'
    if (await esAdmin()) return ''
    await b.auth.signOut()
    return 'Ese usuario no tiene permiso para el panel.'
  } catch {
    return 'No pudimos conectar. Probá de nuevo en un rato.'
  }
}
export async function salir() { await (await base()).auth.signOut() }
