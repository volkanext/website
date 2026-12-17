import Link from 'next/link'

export default function Navbar() {
  return (
    <header className="sticky">
      <div className="border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.35)] backdrop-blur-2xl backdrop-saturate-150">
        <div className="mx-auto grid w-full max-w-5xl grid-cols-[1fr_auto] items-center px-6 py-3 lg:grid-cols-[1fr_auto_1fr]">
          <Link href="/" className="text-xl font-semibold" aria-label="Volkanext, ir al inicio">
            Volkanext
          </Link>

          <nav className="hidden items-center gap-1 rounded-full border border-white/8 bg-white/[0.04] p-1 lg:flex">
            <Link
              href="/"
              className="rounded-full px-3 py-2 text-sm transition-colors hover:bg-white/10"
            >
              Inicio
            </Link>
            <Link
              href="/#nosotros"
              className="rounded-full px-3 py-2 text-sm transition-colors hover:bg-white/10"
            >
              Nosotros
            </Link>
            <Link
              href="/#servicios"
              className="rounded-full px-3 py-2 text-sm transition-colors hover:bg-white/10"
            >
              Servicios
            </Link>
            <Link
              href="/#proyectos"
              className="rounded-full px-3 py-2 text-sm transition-colors hover:bg-white/10"
            >
              Proyectos
            </Link>
            <Link
              href="/#contacto"
              className="rounded-full px-3 py-2 text-sm transition-colors hover:bg-white/10"
            >
              Contacto
            </Link>
          </nav>

          <div className="flex justify-end">
            <Link
              href="/#contacto"
              className="rounded-full border border-white/15 bg-white px-4 py-2 text-sm font-semibold text-black shadow-[0_4px_18px_rgba(255,255,255,0.12)] transition-transform hover:-translate-y-0.5 active:translate-y-0"
            >
              Cotizar ahora
            </Link>
          </div>
        </div>
      </div>
    </header>
  )
}
