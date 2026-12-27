import type { Metadata } from 'next'
import Card from '@/components/ui/Card'
import { SiteIcon } from '@/components/widgets/inventory-preview/InventoryPreview'
import { benefits } from '@/data/benefits'
import { modalities } from '@/data/services'
import ServiceCard from '@/feature/services/ServiceCard'
import ServiceHeader from '@/feature/services/ServiceHeader'
import ServicesCta from '@/feature/services/ServicesCta'
import ServicesFaq from '@/feature/services/ServicesFaq'
import TechStackSection from '@/feature/services/TechStackSection'

export const metadata: Metadata = {
  title: 'Servicios — Volkanext',
  description:
    'Web apps a medida, e-commerce, gestores de inventario, landing pages, integraciones y soporte. Modalidades y stack moderno.'
}

export default function Servicios() {
  return (
    <article>
      <ServiceHeader />

      <section
        className="sec relative scroll-mt-[78px] border-t border-[var(--line)] py-[78px] pb-[84px]"
        aria-labelledby="t-xp"
      >
        <h2
          className="sr absolute h-px w-px overflow-hidden whitespace-nowrap [clip-path:inset(50%)]"
          id="t-xp"
        >
          Qué construimos
        </h2>
        <ServiceCard />
        <div className="always reveal mt-8 grid gap-6 border-t border-dashed border-[var(--line-2)] pt-8 md:grid-cols-3">
          {benefits.map((benefit) => (
            <div key={benefit.title}>
              <h3 className="flex items-center gap-2.5 text-[17px]">
                <SiteIcon
                  name={
                    benefit.title === 'Rendimiento'
                      ? 'gauge'
                      : benefit.title === 'Seguridad y backups'
                        ? 'shield'
                        : 'users'
                  }
                />{' '}
                {benefit.title}
              </h3>
              <p className="mt-2 text-[15px] leading-[1.6] text-[var(--muted)]">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section
        className="sec relative scroll-mt-[78px] border-t border-[var(--line)] py-[78px] pb-[84px]"
        id="modalidades"
      >
        <div className="sec-head reveal mx-auto mb-11 max-w-[780px] text-center">
          <h2 className="sec-title text-[clamp(26px,3.05vw,43px)] font-bold tracking-[-0.036em] text-balance">
            Modalidades <span>para trabajar juntos.</span>
          </h2>
          <p className="sec-sub mx-auto mt-[15px] max-w-[44em] text-[16.5px] leading-[1.62] text-pretty text-[var(--muted)]">
            Cada proyecto se cotiza según su alcance. Acordamos precio, tiempos y entregables antes
            de empezar.
          </p>
        </div>
        <div className="plans grid gap-5 md:grid-cols-3">
          {modalities.map((plan) => (
            <Card
              key={plan.name}
              className={`plan reveal flex min-w-0 flex-col p-7 ${plan.featured ? 'feat' : ''}`.trim()}
            >
              {plan.featured && <span className="plan-flag">Recomendado</span>}
              <h3 className="text-[24px] tracking-[-0.02em]">{plan.name}</h3>
              <p className="plan-sub mt-2 text-[14.5px] text-[var(--muted)]">{plan.sub}</p>
              <div className="plan-price mt-5 flex items-baseline gap-2.5">
                <b className="[font-family:var(--font-display),sans-serif] text-[28px] font-bold tracking-[-0.03em]">
                  {plan.price}
                </b>
                <span className="text-[13.5px] text-[var(--muted-2)]">{plan.detail}</span>
              </div>
              <ul className="checks my-5 grid gap-3">
                {plan.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2.5 text-[14.5px] text-[var(--fg-2)]"
                  >
                    <SiteIcon name="check" />
                    {feature}
                  </li>
                ))}
              </ul>
              <a
                className={
                  plan.featured
                    ? 'btn btn-primary mt-auto inline-flex h-11 items-center justify-center gap-2.5 rounded-[10px] border border-transparent px-[19px] text-[14.5px] font-semibold no-underline'
                    : 'btn btn-glass mt-auto inline-flex h-11 items-center justify-center gap-2.5 rounded-[10px] border px-[19px] text-[14.5px] font-semibold no-underline'
                }
                href={`/contacto?tipo=${encodeURIComponent(plan.ctaType)}`}
              >
                {plan.cta}
              </a>
            </Card>
          ))}
        </div>
      </section>

      <TechStackSection />
      <ServicesFaq />
      <ServicesCta />
    </article>
  )
}
