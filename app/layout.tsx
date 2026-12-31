import type { Metadata, Viewport } from 'next'
import '@/assets/styles/globals.css'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import PagePager from '@/components/layout/PagePager'
import { inter, spaceGrotesk } from '@/lib/fonts'
import { SITE_NAME, SITE_URL, pageMetadata } from '@/lib/seo'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_NAME,
  ...pageMetadata({
    title: 'Volkanext — Software y diseño web a medida en Arequipa',
    description:
      'Estudio de software a medida en Arequipa, Perú: aplicaciones web, tiendas online, gestores de inventario y landing pages con React, Next.js y Node.js.',
    path: '/'
  })
}

export const viewport: Viewport = {
  themeColor: '#09090b'
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ProfessionalService',
      '@id': `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: SITE_URL,
      email: 'volkanext@hotmail.com',
      image: `${SITE_URL}/opengraph-image`,
      address: { '@type': 'PostalAddress', addressLocality: 'Arequipa', addressCountry: 'PE' },
      areaServed: { '@type': 'Country', name: 'Perú' }
    },
    {
      '@type': 'WebSite',
      name: SITE_NAME,
      url: SITE_URL,
      inLanguage: 'es-PE',
      publisher: { '@id': `${SITE_URL}/#organization` }
    }
  ]
}

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="es" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body className="min-w-0 overflow-x-hidden bg-bg font-sans text-fg antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
        />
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
