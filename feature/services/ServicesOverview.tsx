import Link from 'next/link'
import { services } from '@/data/services'
import { SiteIcon } from '@/components/widgets/inventory-preview/InventoryPreview'

const MENU_ICONS: Record<string, string> = {
  'web-apps': 'window',
  'e-commerce': 'cart',
  inventario: 'boxes',
  landing: 'rocket',
  integraciones: 'plug',
  soporte: 'wrench'
}

export default function ServicesOverview() {
  return (
    <section className="sec">
      <div className="sec-head reveal">
        <h2 className="sec-title">
          Todo lo que tu negocio necesita <span>para operar en línea.</span>
        </h2>
        <p className="sec-sub">
          Desde una landing que presenta tu marca hasta un sistema completo para tu almacén. Tú
          conoces el negocio; nosotros lo convertimos en software.
        </p>
      </div>
      <div className="lines menu-serv reveal">
        {services.map((service) => (
          <Link key={service.id} href={`/servicios#serv-${service.id}`}>
            <h3>
              <SiteIcon name={MENU_ICONS[service.id] ?? 'window'} /> {service.title}
              <SiteIcon name="arrow" className="go" />
            </h3>
            <p>{service.shortDescription}</p>
          </Link>
        ))}
      </div>
    </section>
  )
}
