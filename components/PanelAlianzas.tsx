'use client'
import { useState } from 'react'
import { foto, type Ajustes, type Joya } from '@/lib/datos'
import { hacerCuenta } from '@/lib/precio'
import { useTienda } from '@/lib/tienda'
import BotonFoto, { NO_GUARDO } from './BotonFoto'
import { CuentaTexto } from './Dolar'
import PanelMedida from './PanelMedida'

const decimal = (s: string) => s.replace(/[^\d.,]/g, '')

// Todo lo de la página Alianzas junto: foto y título (ajustes), precio (la joya con esa página) y modelos.
export default function PanelAlianzas() {
  const { ajustes, joyas, dias, guardarAjustes, guardarJoya } = useTienda()
  const joya = joyas.find((x) => x.pagina === '/alianzas/')
  // Se guardan aparte solo los cambios, así tocar un modelo no borra lo que falta guardar acá.
  const [cambiosA, setCambiosA] = useState<Partial<Ajustes>>({})
  const [cambiosJ, setCambiosJ] = useState<Partial<Joya>>({})
  const a = { ...ajustes, ...cambiosA }
  const j = joya && { ...joya, ...cambiosJ }
  const [nota, setNota] = useState('')
  const ponerA = (c: Partial<Ajustes>) => { setCambiosA((x) => ({ ...x, ...c })); setNota('') }
  const ponerJ = (c: Partial<Joya>) => { setCambiosJ((x) => ({ ...x, ...c })); setNota('') }
  const plata = j && hacerCuenta({ ...j, modo: 'dolar' }, ajustes, dias[0], 'Plata')
  const oro = j && hacerCuenta({ ...j, modo: 'dolar' }, ajustes, dias[0], 'Oro')
  return (
    <>
      <div className="p-titulo"><h1>Alianzas</h1></div>
      <form className="p-form p-solo" onSubmit={async (e) => {
        e.preventDefault()
        setNota('Guardando…')
        const ok = (!j || (await guardarJoya(j))) && (await guardarAjustes(a))
        if (ok) { setCambiosA({}); setCambiosJ({}) }
        setNota(ok ? 'Cambios guardados.' : NO_GUARDO)
      }}>
        <img className="p-portada" src={foto(a.alianzasImg)} alt="" />
        <BotonFoto lado={1800} alElegir={(alianzasImg) => ponerA({ alianzasImg })} />
        <p className="p-ayuda">Esta foto sale en la página Alianzas, en el inicio y en el catálogo.</p>
        <label>Título<input required maxLength={30} value={a.alianzasTitulo} onChange={(e) => ponerA({ alianzasTitulo: e.target.value })} /></label>
        {j && <>
          <label>Precio del par<select value={j.modo} onChange={(e) => ponerJ({ modo: e.target.value as typeof j.modo })}><option value="dolar">Sigue al dólar</option><option value="fijo">Fijo en pesos</option><option value="consultar">Consultar precio</option></select></label>
          {j.modo === 'fijo' && <label>Precio en pesos<input inputMode="numeric" required value={j.precio} onChange={(e) => ponerJ({ precio: e.target.value.replace(/\D/g, '') })} /></label>}
          {j.modo === 'dolar' && <>
            <label>Gramos del par en {j.metal.toLowerCase()}<input inputMode="decimal" required value={j.gramos} onChange={(e) => ponerJ({ gramos: decimal(e.target.value) })} /></label>
            {j.metal === 'Plata' && <label>Gramos del par en oro<input inputMode="decimal" value={j.gramosOro ?? ''} onChange={(e) => ponerJ({ gramosOro: decimal(e.target.value) })} placeholder="Vacío = no se hacen en oro" /></label>}
            <label>Mano de obra y extras, en dólares (opcional)<input inputMode="decimal" value={j.extraUsd ?? ''} onChange={(e) => ponerJ({ extraUsd: decimal(e.target.value) })} /></label>
            {j.metal === 'Plata' && plata && <CuentaTexto c={plata} />}
            {oro && <CuentaTexto c={oro} />}
          </>}
        </>}
        <button className="boton">Guardar cambios</button>
        <p role="status">{nota}</p>
      </form>
      <div className="p-aparte"><PanelMedida solo="estilo:alianzas" titulo="Modelos" /></div>
    </>
  )
}
