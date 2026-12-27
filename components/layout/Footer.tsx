'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import Logo from '../ui/Logo'
import { mainNavigation } from '@/data/navigation'
import { services } from '@/data/services'
import { contactInfo } from '@/data/contact'

function Chevron({ direction }: { direction: 'left' | 'right' }) {
  return (
    <svg className="ic" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor">
      <path
        d={direction === 'left' ? 'm15 18-6-6 6-6' : 'm9 18 6-6-6-6'}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function PagePager() {
  const pathname = usePathname()
  const index = mainNavigation.findIndex((item) => item.href === pathname)
  const currentIndex = index >= 0 ? index : 0
  const prev = mainNavigation[currentIndex - 1]
  const next = mainNavigation[currentIndex + 1]

  return (
    <nav
      className="pager mt-11 flex items-center justify-between gap-4 border-t border-dashed border-[var(--line-2)] px-0.5 pt-7 pb-3"
      aria-label="Página anterior y siguiente"
    >
      {prev ? (
        <Link className="pager-link prev" href={prev.href}>
          <span className="circle">
            <Chevron direction="left" />
          </span>
          <span>
            <small>Anterior</small>
            <b>{prev.label}</b>
          </span>
        </Link>
      ) : (
        <span />
      )}
      <div className="pager-mid flex flex-col items-center gap-2.5">
        <span className="count text-[12.5px] tracking-[0.04em] text-[var(--muted)] tabular-nums">
          {currentIndex + 1} / {mainNavigation.length}
        </span>
        <span className="dots flex">
          {mainNavigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              data-route={item.href}
              aria-label={item.label}
              aria-current={item.href === pathname ? 'page' : undefined}
            />
          ))}
        </span>
      </div>
      {next ? (
        <Link className="pager-link next" href={next.href}>
          <span>
            <small>Siguiente</small>
            <b>{next.label}</b>
          </span>
          <span className="circle">
            <Chevron direction="right" />
          </span>
        </Link>
      ) : (
        <span />
      )}
    </nav>
  )
}

const contactDetails = contactInfo.filter((item) => item.id !== 'primera-consulta')

export default function Footer() {
  return (
    <footer className="foot border-t border-[var(--line)]">
      <div className="foot-in mx-auto grid w-[calc(100%-(var(--gutter)*2))] max-w-[var(--max)] grid-cols-[1.5fr_1fr_1fr_1.2fr] gap-[34px] px-[calc(var(--pad)+1px)] pt-[50px] pb-[30px]">
        <div>
          <Logo />
          <p className="foot-about mt-4 max-w-[25em] text-[14.5px] leading-[1.6] text-[var(--muted)]">
            Estudio de desarrollo de software en Arequipa, Perú. Productos digitales rápidos, a
            medida y hechos para crecer.
          </p>
        </div>

        <div>
          <h2 className="[font-family:var(--font-inter),sans-serif] text-[14.5px] font-semibold tracking-normal">
            Navegación
          </h2>
          <ul className="mt-2.5 grid">
            {mainNavigation.map((item) => (
              <li key={item.href} className="text-[14.5px] text-[var(--muted)]">
                <Link
                  className="inline-flex min-h-8 items-center transition-colors hover:text-[var(--fg)]"
                  href={item.href}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="[font-family:var(--font-inter),sans-serif] text-[14.5px] font-semibold tracking-normal">
            Servicios
          </h2>
          <ul className="mt-2.5 grid">
            {services.map((service) => (
              <li key={service.id} className="text-[14.5px] text-[var(--muted)]">
                <Link
                  className="inline-flex min-h-8 items-center transition-colors hover:text-[var(--fg)]"
                  href={`/servicios#serv-${service.id}`}
                >
                  {service.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="[font-family:var(--font-inter),sans-serif] text-[14.5px] font-semibold tracking-normal">
            Contacto
          </h2>
          <ul className="mt-2.5 grid">
            {contactDetails.map((item) => {
              const Icon = item.icon
              return (
                <li key={item.id} className="text-[14.5px] text-[var(--muted)]">
                  {item.href ? (
                    <a
                      className="inline-flex min-h-8 items-center gap-[9px] transition-colors hover:text-[var(--fg)]"
                      href={item.href}
                      target={item.id === 'whatsapp' ? '_blank' : undefined}
                      rel="noreferrer"
                    >
                      <Icon
                        aria-hidden="true"
                        className="ic h-[15px] w-[15px] text-[var(--muted-2)]"
                      />
                      {item.value}
                    </a>
                  ) : (
                    <span className="inline-flex min-h-8 items-center gap-[9px]">
                      <Icon
                        aria-hidden="true"
                        className="ic h-[15px] w-[15px] text-[var(--muted-2)]"
                      />
                      {item.value}
                    </span>
                  )}
                </li>
              )
            })}
          </ul>
        </div>
      </div>
      <div className="foot-bot mx-auto flex w-[calc(100%-(var(--gutter)*2))] max-w-[var(--max)] flex-wrap justify-between gap-x-5 gap-y-2 border-t border-dashed border-[var(--line-2)] px-[calc(var(--pad)+1px)] pt-5 pb-8 text-[13.5px] text-[var(--muted-2)]">
        <span>© 2026 Volkanext. Todos los derechos reservados.</span>
        <span>Hecho con código propio en Arequipa</span>
      </div>
    </footer>
  )
}
