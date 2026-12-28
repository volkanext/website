'use client'

import Link from 'next/link'
import { type KeyboardEvent, useEffect, useState } from 'react'
import { Shot, SiteIcon } from '@/components/widgets/InventoryPreview'
import { services } from '@/data/services'

const TAB_ICONS = ['window', 'cart', 'boxes', 'rocket', 'plug', 'wrench'] as const

function slugFromHash() {
  return window.location.hash.replace(/^#serv-/, '')
}

export default function ServiceCard() {
  const [active, setActive] = useState(services[0].id)

  useEffect(() => {
    function sync() {
      const slug = slugFromHash()
      if (services.some((service) => service.id === slug)) setActive(slug)
    }
    sync()
    window.addEventListener('hashchange', sync)
    return () => window.removeEventListener('hashchange', sync)
  }, [])

  function select(index: number) {
    setActive(services[index].id)
    window.history.replaceState(null, '', `#serv-${services[index].id}`)
  }

  function onTabKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const last = services.length - 1
    let next: number | null = null
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight')
      next = (index + 1) % services.length
    if (event.key === 'ArrowUp' || event.key === 'ArrowLeft')
      next = (index - 1 + services.length) % services.length
    if (event.key === 'Home') next = 0
    if (event.key === 'End') next = last
    if (next === null) return
    event.preventDefault()
    select(next)
    document.getElementById(`tab-${services[next].id}`)?.focus()
  }

  return (
    <div className="xp reveal grid grid-cols-1 items-start gap-6 lg:grid-cols-[264px_minmax(0,1fr)] lg:gap-0">
      <div className="xp-side flex min-w-0 flex-col gap-3.5 py-1 lg:gap-4.5 lg:py-2.5 lg:pr-4">
        <div
          className="xp-tabs flex scrollbar-none flex-row gap-1.5 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible lg:pb-0"
          role="tablist"
          aria-label="Servicios"
        >
          {services.map((service, index) => (
            <button
              key={service.id}
              id={`tab-${service.id}`}
              className="xp-tab shrink-0 whitespace-nowrap lg:shrink lg:whitespace-normal"
              type="button"
              role="tab"
              aria-controls={`serv-${service.id}`}
              aria-selected={active === service.id}
              tabIndex={active === service.id ? 0 : -1}
              onClick={() => select(index)}
              onKeyDown={(event) => onTabKeyDown(event, index)}
            >
              <SiteIcon name={TAB_ICONS[index] ?? 'window'} />
              {service.title}
            </button>
          ))}
        </div>
        <p className="xp-foot text-sm leading-[1.55] text-(--muted) lg:mt-1.5">
          ¿Tienes otra idea en mente?{' '}
          <Link
            className="font-semibold text-(--fg) underline decoration-(--line-2) decoration-dashed underline-offset-3"
            href="/contacto?tipo=Otro"
          >
            Cuéntanosla
          </Link>
        </p>
      </div>

      <div className="xp-panels min-w-0">
        {services.map((service) => (
          <article
            key={service.id}
            id={`serv-${service.id}`}
            className={active === service.id ? 'xp-panel on' : 'xp-panel'}
            role="tabpanel"
            aria-labelledby={`tab-${service.id}`}
          >
            <div className="min-w-0">
              <h3>{service.title}</h3>
              <p className="lead">{service.lead}</p>
              <ul className="checks">
                {service.features.map((feature) => (
                  <li key={feature}>
                    <SiteIcon name="check" />
                    {feature}
                  </li>
                ))}
              </ul>
              <div className="xp-cta">
                <Link
                  className="btn btn-primary"
                  href={`/contacto?tipo=${encodeURIComponent(service.ctaType)}`}
                >
                  {service.ctaText} <SiteIcon name="arrow" />
                </Link>
                <p>
                  {service.delivery === 'Mensual'
                    ? 'Modalidad'
                    : service.delivery === 'Según alcance'
                      ? 'Tiempo'
                      : 'Entrega típica'}{' '}
                  <b>{service.delivery}</b>
                </p>
              </div>
            </div>
            <Shot url={service.url} kind={service.preview} icon={service.icon} />
          </article>
        ))}
      </div>
    </div>
  )
}
