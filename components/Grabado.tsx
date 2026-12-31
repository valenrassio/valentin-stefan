'use client'
import { useEffect, useRef } from 'react'

export const LETRAS = [
  { id: 'Imprenta', fuente: 'var(--f-titulos)' },
  { id: 'Clásica', fuente: 'var(--f-marca)' },
  { id: 'Cursiva', fuente: 'var(--f-cursiva)' },
]

// Dibujo de cómo queda el texto: medalla para los dijes, chapa para lo demás.
export default function Grabado({ texto, letra, dorado, redondo }: { texto: string; letra: string; dorado: boolean; redondo: boolean }) {
  const ref = useRef<SVGTextElement>(null)
  const ancho = redondo ? 150 : 330
  const maximo = redondo ? 80 : 50
  const fuente = LETRAS.find((l) => l.id === letra)!.fuente
  useEffect(() => {
    let sigue = true
    const ajustar = () => {
      const t = ref.current
      if (!sigue || !t) return
      t.style.fontSize = `${maximo}px`
      const largo = t.getComputedTextLength()
      if (largo > ancho) t.style.fontSize = `${(maximo * ancho) / largo}px`
    }
    ajustar()
    document.fonts.ready.then(ajustar) // la letra puede terminar de bajar después
    return () => { sigue = false }
  }, [texto, fuente, ancho, maximo])
  const [claro, medio, oscuro, tinta] = dorado ? ['#f6e3a8', '#d9b45a', '#b48a33', '#5a3f0c'] : ['#f7f7f7', '#cfcfcf', '#a3a3a3', '#333']
  return (
    <svg className="grabado" viewBox={redondo ? "0 0 400 210" : "0 50 400 112"} role="img" aria-label={texto ? `Así quedaría el grabado: ${texto}` : 'Muestra del grabado'}>
      <defs><linearGradient id="metal" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={claro} /><stop offset=".5" stopColor={medio} /><stop offset="1" stopColor={oscuro} /></linearGradient></defs>
      {redondo
        ? <><circle cx="200" cy="17" r="11" fill="none" stroke={oscuro} strokeWidth="5" /><circle cx="200" cy="115" r="88" fill="url(#metal)" /><circle cx="200" cy="115" r="81" fill="none" stroke={oscuro} /></>
        : <rect x="14" y="60" width="372" height="92" rx="46" fill="url(#metal)" stroke={oscuro} />}
      <text ref={ref} x="200" y={redondo ? 115 : 106} textAnchor="middle" dominantBaseline="central" fill={tinta} opacity={texto ? 1 : 0.45}
        style={{ fontFamily: fuente, fontSize: maximo, filter: `drop-shadow(0 1px 0 ${claro})` }}>{texto || 'Tu texto'}</text>
    </svg>
  )
}
