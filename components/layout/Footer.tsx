import Link from 'next/link'
import Logo from '../ui/Logo'
import { mainNavigation } from '@/data/navigation'
import { services } from '@/data/services'
import { contactInfo } from '@/data/contact'

const contactDetails = contactInfo.filter((item) => item.id !== 'primera-consulta')

export default function Footer() {
  return (
    <footer className="foot border-t border-(--line)">
      <div className="foot-in mx-auto grid w-[calc(100%-(var(--gutter)*2))] max-w-(--max) grid-cols-[1.5fr_1fr_1fr_1.2fr] gap-8.5 px-[calc(var(--pad)+1px)] pt-12.5 pb-7.5">
        <div>
          <Logo />
          <p className="mt-4 max-w-[25em] text-[14.5px] leading-[1.6] text-(--muted)">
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
              <li key={item.href} className="text-[14.5px] text-(--muted)">
                <Link
                  className="inline-flex min-h-8 items-center transition-colors hover:text-(--fg)"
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
              <li key={service.id} className="text-[14.5px] text-(--muted)">
                <Link
                  className="inline-flex min-h-8 items-center transition-colors hover:text-(--fg)"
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
                <li key={item.id} className="text-[14.5px] text-(--muted)">
                  {item.href ? (
                    <a
                      className="inline-flex min-h-8 items-center gap-2.25 transition-colors hover:text-(--fg)"
                      href={item.href}
                      target={item.id === 'whatsapp' ? '_blank' : undefined}
                      rel="noreferrer"
                    >
                      <Icon aria-hidden="true" className="ic h-3.75 w-3.75 text-(--muted-2)" />
                      {item.value}
                    </a>
                  ) : (
                    <span className="inline-flex min-h-8 items-center gap-2.25">
                      <Icon aria-hidden="true" className="ic h-3.75 w-3.75 text-(--muted-2)" />
                      {item.value}
                    </span>
                  )}
                </li>
              )
            })}
          </ul>
        </div>
      </div>
      <div className="mx-auto flex w-[calc(100%-(var(--gutter)*2))] max-w-(--max) flex-wrap justify-between gap-x-5 gap-y-2 border-t border-dashed border-(--line-2) px-[calc(var(--pad)+1px)] pt-5 pb-8 text-[13.5px] text-(--muted-2)">
        <span>© 2026 Volkanext. Todos los derechos reservados.</span>
        <span>Hecho con código propio en Arequipa</span>
      </div>
    </footer>
  )
}
