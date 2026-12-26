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
    <nav className="pager" aria-label="Página anterior y siguiente">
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
      <div className="pager-mid">
        <span className="count">
          {currentIndex + 1} / {mainNavigation.length}
        </span>
        <span className="dots">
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
    <footer className="foot">
      <div className="foot-in">
        <div>
          <Logo />
          <p className="foot-about">
            Estudio de desarrollo de software en Arequipa, Perú. Productos digitales rápidos, a
            medida y hechos para crecer.
          </p>
        </div>

        <div>
          <h2>Navegación</h2>
          <ul>
            {mainNavigation.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2>Servicios</h2>
          <ul>
            {services.map((service) => (
              <li key={service.id}>
                <Link href={`/servicios#serv-${service.id}`}>{service.title}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2>Contacto</h2>
          <ul>
            {contactDetails.map((item) => {
              const Icon = item.icon
              return (
                <li key={item.id}>
                  {item.href ? (
                    <a
                      href={item.href}
                      target={item.id === 'whatsapp' ? '_blank' : undefined}
                      rel="noreferrer"
                    >
                      <Icon aria-hidden="true" className="ic" />
                      {item.value}
                    </a>
                  ) : (
                    <span>
                      <Icon aria-hidden="true" className="ic" />
                      {item.value}
                    </span>
                  )}
                </li>
              )
            })}
          </ul>
        </div>
      </div>
      <div className="foot-bot">
        <span>© 2026 Volkanext. Todos los derechos reservados.</span>
        <span>Hecho con código propio en Arequipa</span>
      </div>
    </footer>
  )
}
