'use client'
export default function Opciones({ titulo, valores, valor, elegir }: { titulo: string; valores: string[]; valor: string; elegir: (v: string) => void }) {
  return (
    <div className="opciones" role="group" aria-label={titulo}>
      {valores.map((v) => <button key={v} type="button" aria-pressed={v === valor} onClick={() => elegir(v)}>{v}</button>)}
    </div>
  )
}
