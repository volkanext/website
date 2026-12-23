import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import Logo from '../ui/Logo'
import { mainNavigation } from '@/data/navigation'
import { services } from '@/data/services'

const contactMail = 'hola@volkanext.com'

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#0a0a0c]/70">
      <div className="mx-auto w-full max-w-7xl px-6 py-14 lg:px-8 lg:py-16">
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-4 sm:gap-6 lg:gap-8">
          <div>
            <Logo />
            <p className="mt-5 max-w-sm text-sm leading-6 text-zinc-400">
              Desarrollo web y de software de alto impacto visual y técnico. Construimos productos
              digitales que impulsan negocios.
            </p>

            <Link
              href="/contacto"
              className="mt-8 inline-flex items-center gap-2 rounded-xl border border-orange-400/30 bg-linear-to-r from-orange-500 to-orange-600 px-5 py-3 text-sm font-semibold text-white shadow-[0_8px_24px_rgba(249,115,22,0.3)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(249,115,22,0.42)]"
            >
              Cotizar un proyecto
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
          </div>

          <div>
            <h2 className="text-xs font-semibold tracking-[0.18em] text-zinc-200 uppercase">
              Navegación
            </h2>
            <ul className="mt-5 space-y-3">
              {mainNavigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-zinc-400 transition-colors hover:text-orange-400"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-semibold tracking-[0.18em] text-zinc-200 uppercase">
              Servicios
            </h2>
            <ul className="mt-5 space-y-3">
              {services.map((service) => (
                <li key={service.id}>
                  <Link
                    href="/servicios"
                    className="text-sm text-zinc-400 transition-colors hover:text-orange-400"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-semibold tracking-[0.18em] text-zinc-200 uppercase">
              Contacto
            </h2>
            <ul className="mt-5 space-y-3">
              <li>
                <a
                  href={`mailto:${contactMail}`}
                  className="text-sm text-zinc-400 transition-colors hover:text-orange-400"
                >
                  {contactMail}
                </a>
              </li>
              <li>
                <Link
                  href="/contacto"
                  className="inline-flex items-center gap-1.5 text-sm text-zinc-400 transition-colors hover:text-orange-400"
                >
                  Agendar una conversación
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </Link>
              </li>
            </ul>

            <p className="mt-8 text-sm leading-6 text-zinc-500">
              ¿Tienes una idea en mente? Cuéntanos tu proyecto y te proponemos la mejor solución.
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-zinc-500">Volkanext. Todos los derechos reservados.</p>
          <p className="text-sm text-zinc-500">
            Hecho con enfoque en calidad, desde <span className="text-zinc-300">Arequipa</span>.
          </p>
        </div>
      </div>
    </footer>
  )
}
