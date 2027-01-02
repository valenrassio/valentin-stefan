'use client'
import Link from 'next/link'
import { Lista } from '@/components/Colecciones'
import { Fila } from '@/components/Tarjeta'
import { ajustesIniciales } from '@/lib/cliente'
import { foto, urlJoya } from '@/lib/datos'
import { useTienda } from '@/lib/tienda'

// El encuadre vale para la foto original; las que se suben en el panel van centradas.
const TIPOS_PORTADA = [
  ['Aros', '/joyas/aros/', '50% 52%'],
  ['Dijes', '/joyas/dijes/', '50% 30%'],
  ['Anillos', '/joyas/anillos/', '50% 85%'],
  ['Pulseras', '/joyas/pulseras/', '50% 62%'],
]

export default function Inicio() {
  const { joyas, ajustes } = useTienda()
  const franja = joyas.find((x) => x.id === ajustes.franjaJoya && x.visible)
  const deTipo = (t: string) => joyas.filter((x) => x.visible && x.tipo === t)
  return (
    <>
      <section className="portada">
        <div className="portada-foto"><img src={foto(ajustes.portadaImg)} alt="" fetchPriority="high" /></div>
        <div className="portada-texto">
          <h1 data-ap>{ajustes.portadaTitulo}</h1>
          <Link href="/joyas/dijes/" className="subrayado" data-ap style={{ '--i': 2 } as React.CSSProperties}>Ver la colección</Link>
        </div>
      </section>
      <section className="tipos" aria-label="Tipos de joya">
        {TIPOS_PORTADA.map(([t, h, pos], i) => {
          const original = ajustesIniciales.tiposImg[t]
          const img = ajustes.tiposImg[t] || original
          return (
          <Link key={t} href={h} data-ap="foto" style={{ '--i': i % 2 } as React.CSSProperties}>
            <div className="recorte"><img src={foto(img)} alt="" loading="lazy" style={img === original ? { objectPosition: pos } : undefined} /></div><span>{t}</span>
          </Link>
          )
        })}
      </section>
      <section className="bloque"><div className="fila-cabeza" data-ap><h2>Colecciones</h2><Link href="/colecciones/">Ver todas</Link></div><Lista /></section>
      <Fila titulo="Dijes" joyas={deTipo('Dijes')} href="/joyas/dijes/" />
      {franja && <Link href={urlJoya(franja)} className="banda" data-ap="foto">
        <div className="recorte"><img src={foto(ajustes.franjaImg)} alt="" loading="lazy" style={ajustes.franjaImg === ajustesIniciales.franjaImg ? { objectPosition: '50% 100%' } : undefined} /></div>
        <span>{ajustes.franjaTitulo}</span>
      </Link>}
      <section className="partida">
        <div className="recorte" data-ap="foto"><img src={foto(ajustes.joyeroImg)} alt="" loading="lazy" /></div>
        <div className="partida-texto"><p data-ap>El joyero</p><h2 data-ap>{ajustes.joyeroTitulo}</h2><p data-ap>{ajustes.joyeroTexto.split('\n')[0]}</p><Link href="/joyero/" className="subrayado" data-ap>Conocerlo</Link></div>
      </section>
      <Fila titulo="Aros" joyas={deTipo('Aros')} href="/joyas/aros/" />
      <Link href="/alianzas/" className="banda oscura" data-ap="foto">
        <div className="recorte"><img src={foto(ajustes.alianzasImg)} alt="" loading="lazy" style={{ objectPosition: '50% 60%' }} /></div>
        <span>{ajustes.alianzasTitulo}</span>
      </Link>
      <section className="llamado regalo">
        <h2 data-ap>Para regalar</h2>
        <p data-ap>Todas las piezas, ordenadas por precio.</p>
        <Link href="/regalos/" className="boton linea" data-ap>Ver regalos</Link>
      </section>
      <section className="llamado">
        <h2 data-ap>Joyas a medida</h2>
        <p data-ap style={{ '--i': 1 } as React.CSSProperties}>Mandanos una foto o un dibujo y te pasamos presupuesto.</p>
        <Link href="/a-medida/" className="boton" data-ap style={{ '--i': 2 } as React.CSSProperties}>Empezar</Link>
      </section>
    </>
  )
}
