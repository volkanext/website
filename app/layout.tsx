import type { Metadata } from 'next'
import { Inter, Space_Grotesk } from 'next/font/google'
import './globals.css'
import Navbar, { ThemeScript } from '@/components/layout/Navbar'
import Footer, { PagePager } from '@/components/layout/Footer'

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin']
})

const spaceGrotesk = Space_Grotesk({
  variable: '--font-display',
  subsets: ['latin']
})

export const metadata: Metadata = {
  title: 'Volkanext — Software y diseño web a medida en Arequipa',
  description:
    'Estudio de software a medida en Arequipa, Perú: aplicaciones web, tiendas online, gestores de inventario y landing pages con React, Next.js y Node.js.'
}

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang="es"
      data-theme="dark"
      suppressHydrationWarning
      className={`${inter.variable} ${spaceGrotesk.variable}`}
    >
      <head>
        <ThemeScript />
      </head>
      <body>
        <a className="skip" href="#main">
          Saltar al contenido
        </a>
        <Navbar />
        <main className="frame" id="main" tabIndex={-1}>
          {children}
          <PagePager />
        </main>
        <Footer />
      </body>
    </html>
  )
}
