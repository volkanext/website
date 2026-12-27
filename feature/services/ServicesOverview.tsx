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
    <section className="sec relative scroll-mt-[78px] border-t border-[var(--line)] py-[78px] pb-[84px]">
      <div className="sec-head reveal mx-auto mb-11 max-w-[780px] text-center">
        <h2 className="sec-title text-[clamp(26px,3.05vw,43px)] font-bold tracking-[-0.036em] text-balance">
          Todo lo que tu negocio necesita <span>para operar en línea.</span>
        </h2>
        <p className="sec-sub mx-auto mt-[15px] max-w-[44em] text-[16.5px] leading-[1.62] text-pretty text-[var(--muted)]">
          Desde una landing que presenta tu marca hasta un sistema completo para tu almacén. Tú
          conoces el negocio; nosotros lo convertimos en software.
        </p>
      </div>
      <div className="lines menu-serv reveal grid overflow-hidden rounded-2xl border border-[var(--c-bd)] bg-[image:var(--c-bg)]">
        {services.map((service) => (
          <Link
            key={service.id}
            href={`/servicios#serv-${service.id}`}
            className="relative block px-[26px] py-7 pb-[30px]"
          >
            <h3 className="flex items-center gap-[11px] text-[18px] tracking-[-0.025em]">
              <SiteIcon name={MENU_ICONS[service.id] ?? 'window'} /> {service.title}
              <SiteIcon name="arrow" className="go ml-auto" />
            </h3>
            <p className="mt-2.5 max-w-[30em] text-[15px] leading-[1.55] text-[var(--muted)]">
              {service.shortDescription}
            </p>
          </Link>
        ))}
      </div>
    </section>
  )
}
