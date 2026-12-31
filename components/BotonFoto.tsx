'use client'
import { useState } from 'react'
import { conSupabase } from '@/lib/supabase'

// Achica la foto antes de guardarla: una del celular pesa varios megas.
async function achicar(archivo: File, lado: number): Promise<string> {
  const img = await createImageBitmap(archivo)
  const k = Math.min(1, lado / Math.max(img.width, img.height))
  const c = document.createElement('canvas')
  c.width = Math.round(img.width * k)
  c.height = Math.round(img.height * k)
  c.getContext('2d')!.drawImage(img, 0, 0, c.width, c.height)
  return c.toDataURL('image/jpeg', 0.82)
}

export const NO_GUARDO = conSupabase
  ? 'No se pudo guardar. Revisá la conexión, o salí y volvé a entrar.'
  : 'No se pudo guardar: este navegador no tiene más lugar. Probá con menos fotos.'

export default function BotonFoto({ lado, texto = 'Cambiar foto', alElegir }: { lado: number; texto?: string; alElegir: (src: string) => void }) {
  const [error, setError] = useState('')
  return (
    <span>
      <label className="p-foto">{texto}
        <input type="file" accept="image/*" onChange={async (e) => {
          const f = e.target.files?.[0]
          e.target.value = ''
          if (!f) return
          try { alElegir(await achicar(f, lado)); setError('') } catch { setError('No pudimos leer esa foto. Probá con un JPG o PNG.') }
        }} />
      </label>
      {error && <span role="alert" className="p-error">{error}</span>}
    </span>
  )
}
