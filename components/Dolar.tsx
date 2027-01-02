'use client'
import { useCallback, useEffect, useState } from 'react'
import { foto, type Ajustes, type Joya, type Metal } from '@/lib/datos'
import { dolarVivo, TIPOS_DOLAR, type DolarVivo, type TipoDolar } from '@/lib/dolar'
import { dolares, hacerCuenta, numero, pesos, type Cuenta } from '@/lib/precio'
import { useTienda } from '@/lib/tienda'

const TODOS = Object.keys(TIPOS_DOLAR) as TipoDolar[]
const fecha = (dia: string) => new Date(`${dia}T12:00:00-03:00`).toLocaleDateString('es-AR', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'America/Argentina/Buenos_Aires' })
const hora = (iso: string) => new Date(iso).toLocaleString('es-AR', { day: 'numeric', month: 'numeric', hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'America/Argentina/Buenos_Aires' })
const cantidad = (n: number) => n.toLocaleString('es-AR', { maximumFractionDigits: 2 })

export function CuentaTexto({ c }: { c: Cuenta }) {
  return (
    <span className="p-cuenta">
      {cantidad(c.gramos)} g de {c.metal.toLowerCase()} × {dolares(c.usdGramo)}{c.extra > 0 && ` + ${dolares(c.extra)}`} = {dolares(c.usd)}<br />
      {dolares(c.usd)} × {pesos(c.dolar)} = {pesos(c.exacto)}<br />
      <b>En la web: {pesos(c.total)}</b>
    </span>
  )
}

const cuentasDe = (x: Joya, a: Ajustes, hoy: Parameters<typeof hacerCuenta>[2]) =>
  ([x.metal, ...(x.metal === 'Plata' && numero(x.gramosOro) ? ['Oro'] : [])] as Metal[]).map((m) => hacerCuenta(x, a, hoy, m)).filter((c) => !!c)

export default function Dolar({ noGuardo }: { noGuardo: string }) {
  const { joyas, ajustes, dias, guardarAjustes } = useTienda()
  const [b, setB] = useState(ajustes)
  const [nota, setNota] = useState('')
  const [vivo, setVivo] = useState<DolarVivo | null | undefined>()
  useEffect(() => setB(ajustes), [ajustes])
  const mirar = useCallback(() => { dolarVivo().then(setVivo) }, [])
  useEffect(() => {
    mirar()
    const t = setInterval(mirar, 5 * 60_000)
    return () => clearInterval(t)
  }, [mirar])

  const cambiar = (c: Partial<Ajustes>) => { setB({ ...b, ...c }); setNota('') }
  const [hoy, ayer] = dias
  const valor = hoy?.[b.dolarTipo]
  const cambio = hoy && ayer ? (valor / ayer[b.dolarTipo] - 1) * 100 : null
  const conDolar = joyas.filter((x) => x.modo === 'dolar')
  return (
    <>
      <div className="p-titulo"><h1>Dólar y precios</h1></div>
      <section className="p-dolar">
        <div className="p-hoy">
          <h2>El dólar que usa la web hoy</h2>
          {hoy ? <>
            <strong>{pesos(valor)}</strong>
            <p>{TIPOS_DOLAR[b.dolarTipo]}, venta. Vale desde las 8:00 del {fecha(hoy.dia)}.</p>
            {cambio !== null && <p>{Math.abs(cambio) < 0.005 ? 'Igual que el valor anterior.' : `${cambio > 0 ? 'Subió' : 'Bajó'} ${Math.abs(cambio).toLocaleString('es-AR', { maximumFractionDigits: 2 })} % (antes ${pesos(ayer[b.dolarTipo])}).`}</p>}
          </> : <p>Todavía no pudimos leer el dólar. Revisá la conexión; mientras tanto la web muestra “Consultar precio”.</p>}
        </div>
        <div className="p-caja">
          <div className="p-caja-cabeza"><h2>Ahora mismo</h2><button onClick={mirar}>Actualizar</button></div>
          {vivo ? (
            <table><thead><tr><th scope="col">Dólar</th><th scope="col">Compra</th><th scope="col">Venta</th><th scope="col">Dato del</th></tr></thead>
              <tbody>{TODOS.map((t) => <tr key={t} data-activa={t === b.dolarTipo || undefined}><th scope="row">{TIPOS_DOLAR[t]}</th><td>{pesos(vivo[t].compra)}</td><td>{pesos(vivo[t].venta)}</td><td>{hora(vivo[t].hora)}</td></tr>)}</tbody></table>
          ) : <p>{vivo === null ? 'No pudimos consultar la cotización. Probá de nuevo en un rato.' : 'Consultando…'}</p>}
          <p className="gris">Es para mirar: los precios de la web cambian una vez por día, a las 8.</p>
        </div>
      </section>

      <form className="p-form p-valores" onSubmit={async (e) => { e.preventDefault(); setNota('Guardando…'); setNota((await guardarAjustes(b)) ? 'Cambios guardados.' : noGuardo) }}>
        <h2>Valores para la cuenta</h2>
        <label>Qué dólar usar<select value={b.dolarTipo} onChange={(e) => cambiar({ dolarTipo: e.target.value as TipoDolar })}>{TODOS.map((t) => <option key={t} value={t}>{TIPOS_DOLAR[t]}</option>)}</select></label>
        <label>Redondear el precio final<select value={b.redondeo} onChange={(e) => cambiar({ redondeo: e.target.value })}>{['1', '100', '500', '1000'].map((r) => <option key={r} value={r}>{r === '1' ? 'Sin redondear' : `De a ${pesos(Number(r))}`}</option>)}</select>
          <span className="p-cuenta">Es el precio en pesos que ve el cliente. Siempre sube, nunca baja. Ejemplo: {pesos(82320)} se muestra como <b>{pesos(Math.ceil(82320 / (numero(b.redondeo) || 1)) * (numero(b.redondeo) || 1))}</b>.</span></label>
        {([['usdPlata', 'plata'], ['usdOro', 'oro']] as const).map(([k, m]) => (
          <label key={k}>Gramo de {m}, en dólares<input inputMode="decimal" required value={b[k]} onChange={(e) => cambiar({ [k]: e.target.value.replace(/[^\d.,]/g, '') })} />
            <span className="p-cuenta">{valor && numero(b[k]) ? <>1 g = {dolares(numero(b[k]))} × {pesos(valor)} = <b>{pesos(numero(b[k]) * valor)}</b></> : 'Escribí un número, por ejemplo 6,50.'}</span></label>
        ))}
        <div><button className="boton">Guardar cambios</button><p role="status">{nota}</p></div>
      </form>

      <section className="p-caja">
        <h2>La cuenta de cada joya</h2>
        <ul className="p-lista">{conDolar.map((x) => {
          const cs = cuentasDe(x, b, hoy)
          return <li key={x.id} className="p-fila-cuenta"><img src={foto(x.img)} alt="" loading="lazy" /><div><b>{x.nombre}</b>{cs.length ? cs.map((c) => <CuentaTexto key={c.metal} c={c} />) : <span className="p-cuenta">Faltan los gramos o el dólar: en la web dice “Consultar precio”.</span>}</div></li>
        })}</ul>
      </section>

      {dias.length > 0 && <section className="p-caja">
        <h2>Últimos días</h2>
        <table><thead><tr><th scope="col">Día</th>{TODOS.map((t) => <th key={t} scope="col">{TIPOS_DOLAR[t]}</th>)}</tr></thead>
          <tbody>{dias.slice(0, 14).map((d) => <tr key={d.dia}><th scope="row">{d.dia.split('-').reverse().slice(0, 2).join('/')}</th>{TODOS.map((t) => <td key={t}>{pesos(d[t])}</td>)}</tr>)}</tbody></table>
      </section>}
    </>
  )
}
