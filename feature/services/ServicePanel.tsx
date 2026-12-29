import Link from 'next/link'
import { SiteIcon } from '@/components/ui/SiteIcon'
import { Shot } from '@/components/widgets/preview-art/Shot'
import type { Service } from '@/data/services'

function deliveryLabel(delivery: string) {
  if (delivery === 'Mensual') return 'Modalidad'
  if (delivery === 'Según alcance') return 'Tiempo'
  return 'Entrega típica'
}

export default function ServicePanel({ service, active }: { service: Service; active: boolean }) {
  return (
    <article
      id={`serv-${service.id}`}
      className={active ? 'xp-panel on' : 'xp-panel'}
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
            {deliveryLabel(service.delivery)} <b>{service.delivery}</b>
          </p>
        </div>
      </div>
      <Shot url={service.url} kind={service.preview} icon={service.icon} />
    </article>
  )
}
