import type { Metadata } from 'next'
import { Josefin_Sans, Marcellus, Montserrat } from 'next/font/google'
import Aparecer from '@/components/Aparecer'
import Marco from '@/components/Marco'
import Telon from '@/components/Telon'
import { ProveedorTienda } from '@/lib/tienda'
import './globals.css'

const titulos = Josefin_Sans({ subsets: ['latin'], weight: ['300', '400', '600'], variable: '--f-titulos' })
const marca = Marcellus({ subsets: ['latin'], weight: '400', variable: '--f-marca' })
const texto = Montserrat({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--f-texto' })

export const metadata: Metadata = {
  title: { default: 'Valentin Stefan Joyas', template: '%s | Valentin Stefan Joyas' },
  description: 'Joyas en Villa de Merlo, San Luis: dijes, aros, anillos, alianzas y piezas a medida.',
  robots: { index: false, follow: false }, // propuesta: sacar al publicar la definitiva
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-AR" className={`${titulos.variable} ${marca.variable} ${texto.variable}`} suppressHydrationWarning>
      <body>
        {/* Sin JavaScript no se esconde nada: las apariciones solo valen con este atributo. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.setAttribute('data-js','')" }} />
        <ProveedorTienda><Marco>{children}</Marco></ProveedorTienda>
        <Aparecer />
        <Telon />
      </body>
    </html>
  )
}
