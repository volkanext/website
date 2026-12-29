'use client'

import Link from 'next/link'
import { services } from '@/data/services'
import ServicePanel from './ServicePanel'
import { useServiceTabs } from './useServiceTabs'

export default function ServiceCard() {
  const { active, select, onTabKeyDown } = useServiceTabs()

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
              <service.icon className="ic" strokeWidth={1.8} aria-hidden="true" />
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
          <ServicePanel key={service.id} service={service} active={active === service.id} />
        ))}
      </div>
    </div>
  )
}
