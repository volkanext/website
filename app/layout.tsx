import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin']
})

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin']
})

export const metadata: Metadata = {
  title: 'Volkanext',
  description: ''
}

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} h-full overflow-x-clip bg-[#08080a] antialiased`}
    >
      <body className="site-grid flex min-h-svh flex-col bg-[#08080a] text-zinc-100">
        <Navbar />
        <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col px-8 max-[640px]:px-5">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
