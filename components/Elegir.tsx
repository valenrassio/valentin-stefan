'use client'
import { foto, type OpcionMedida } from '@/lib/datos'

// Si alguna opción tiene foto van en grilla; si ninguna tiene, son botones de texto.
// Tocar de nuevo la elegida la saca.
export default function Elegir({ titulo, opciones, valor, elegir }: { titulo: string; opciones: OpcionMedida[]; valor: string; elegir: (id: string) => void }) {
  const conFotos = opciones.some((o) => o.img)
  return (
    <div className={conFotos ? 'elegir' : 'opciones'} role="group" aria-label={titulo}>
      {opciones.map((o) => (
        <button key={o.id} type="button" aria-pressed={o.id === valor} onClick={() => elegir(o.id === valor ? '' : o.id)}>
          {conFotos
            ? o.img ? <><img src={foto(o.img)} alt="" loading="lazy" /><span>{o.nombre}</span></>
              : <span className="sin-foto">{o.color && <i className="punto" style={{ background: o.color }} />}{o.nombre}</span>
            : <>{o.color && <i className="punto" style={{ background: o.color }} />}{o.nombre}</>}
        </button>
      ))}
    </div>
  )
}
