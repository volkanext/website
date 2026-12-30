import Link from 'next/link'
import { cacheLife } from 'next/cache'
import Logo from '../ui/Logo'
import { mainNavigation } from '@/data/navigation'
import { services } from '@/data/services'
import { contactInfo } from '@/data/contact'

const contactDetails = contactInfo.filter((item) => item.id !== 'primera-consulta')

async function getCurrentYear() {
  'use cache'
  cacheLife('max')
  return new Date().getFullYear()
}

export default async function Footer() {
  const year = await getCurrentYear()

  return (
    <footer className="border-t border-(--line)">
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-8 px-6 py-12 sm:grid-cols-2 sm:px-8 md:grid-cols-12 md:gap-6 lg:gap-8 lg:px-10">
        {/* Columna 1: Marca (4 de 12 cols desde md) */}
        <div className="sm:col-span-2 md:col-span-4">
          <Logo />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-(--muted)">
            Estudio de desarrollo de software en Arequipa, Perú. Productos digitales rápidos, a
            medida y hechos para crecer.
          </p>
        </div>

        {/* Columna 2: Navegación (2 de 12 cols desde md) */}
        <div className="md:col-span-2">
          <h2 className="font-sans text-sm font-semibold text-(--fg)">Navegación</h2>
          <ul className="mt-3 space-y-1">
            {mainNavigation.map((item) => (
              <li key={item.href}>
                <Link
                  className="inline-flex min-h-8 items-center text-sm text-(--muted) transition-colors hover:text-(--fg)"
                  href={item.href}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Columna 3: Servicios (3 de 12 cols desde md) */}
        <div className="md:col-span-3">
          <h2 className="font-sans text-sm font-semibold text-(--fg)">Servicios</h2>
          <ul className="mt-3 space-y-1">
            {services.map((service) => (
              <li key={service.id}>
                <Link
                  className="inline-flex min-h-8 items-center text-sm text-(--muted) transition-colors hover:text-(--fg)"
                  href={`/servicios#serv-${service.id}`}
                >
                  {service.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Columna 4: Contacto (3 de 12 cols desde md) */}
        <div className="md:col-span-3">
          <h2 className="font-sans text-sm font-semibold text-(--fg)">Contacto</h2>
          <ul className="mt-3 space-y-1">
            {contactDetails.map((item) => {
              const Icon = item.icon
              return (
                <li key={item.id}>
                  {item.href ? (
                    <a
                      className="inline-flex min-h-8 items-center gap-2 text-sm text-(--muted) transition-colors hover:text-(--fg)"
                      href={item.href}
                      target={item.id === 'whatsapp' ? '_blank' : undefined}
                      rel={item.id === 'whatsapp' ? 'noreferrer' : undefined}
                    >
                      <Icon aria-hidden="true" className="size-4 shrink-0 text-(--muted-2)" />
                      <span className="break-all sm:break-normal">{item.value}</span>
                    </a>
                  ) : (
                    <span className="inline-flex min-h-8 items-center gap-2 text-sm text-(--muted)">
                      <Icon aria-hidden="true" className="size-4 shrink-0 text-(--muted-2)" />
                      <span>{item.value}</span>
                    </span>
                  )}
                </li>
              )
            })}
          </ul>
        </div>
      </div>

      {/* Barra inferior */}
      <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-3 border-t border-dashed border-(--line-2) px-6 py-6 text-xs text-(--muted-2) sm:flex-row sm:px-8 lg:px-10">
        <span>© {year} Volkanext. Todos los derechos reservados.</span>
        <span>Hecho con código propio en Arequipa</span>
      </div>
    </footer>
  )
}
