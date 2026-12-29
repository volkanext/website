import type { Metadata } from 'next'
import { Inter, Space_Grotesk } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import PagePager from '@/components/layout/PagePager'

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
    <html lang="es" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body className="min-w-0 overflow-x-hidden bg-bg font-sans text-fg antialiased">
        <a className="skip" href="#main">
          Saltar al contenido
        </a>
        <Navbar />
        <main
          className="relative mx-auto w-[calc(100%-(var(--gutter)*2))] max-w-(--max) border-x border-dashed border-(--line) px-(--pad)"
          id="main"
          tabIndex={-1}
        >
          {children}
          <PagePager />
        </main>
        <Footer />
      </body>
    </html>
  )
}
