import type { Metadata } from 'next'
import Card from '@/components/ui/Card'
import { SiteIcon } from '@/components/widgets/InventoryPreview'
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
        className="relative scroll-mt-19.5 border-t border-(--line) pt-10 pb-14 md:pt-12 md:pb-18"
        aria-labelledby="t-xp"
      >
        <h2
          className="mx-auto flex max-w-[16em] justify-center py-5 text-4xl font-bold tracking-[-0.038em] text-balance"
          id="t-xp"
        >
          ¿Qué construimos?
        </h2>
        <ServiceCard />
        <div className="always reveal mt-7 grid grid-cols-1 gap-6 border-t border-dashed border-(--line-2) pt-7 md:mt-8 md:grid-cols-3 md:pt-8">
          {benefits.map((benefit) => (
            <div key={benefit.title} className="min-w-0">
              <h3 className="flex items-center gap-2.5 text-[17px]">
                <span className="shrink-0">
                  <SiteIcon
                    name={
                      benefit.title === 'Rendimiento'
                        ? 'gauge'
                        : benefit.title === 'Seguridad y backups'
                          ? 'shield'
                          : 'users'
                    }
                  />
                </span>
                {benefit.title}
              </h3>
              <p className="mt-2 text-[15px] leading-[1.6] text-pretty text-(--muted)">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section
        className="sec relative scroll-mt-19.5 border-t border-(--line) pt-12 pb-14 md:pt-19.5 md:pb-21"
        id="modalidades"
      >
        <div className="sec-head reveal mx-auto mb-9 max-w-195 text-center md:mb-11">
          <h2 className="sec-title text-[clamp(26px,3.05vw,43px)] font-bold tracking-[-0.036em] text-balance">
            Modalidades <span>para trabajar juntos.</span>
          </h2>
          <p className="sec-sub mx-auto mt-3.75 max-w-[44em] text-base leading-[1.62] text-pretty text-(--muted) sm:text-[16.5px]">
            Cada proyecto se cotiza según su alcance. Acordamos precio, tiempos y entregables antes
            de empezar.
          </p>
        </div>
        <div className="plans grid grid-cols-1 gap-5 lg:grid-cols-3">
          {modalities.map((plan) => (
            <Card
              key={plan.name}
              className={`plan reveal flex min-w-0 flex-col p-5.5 sm:p-7 ${plan.featured ? 'feat' : ''}`.trim()}
            >
              {plan.featured && <span className="plan-flag">Recomendado</span>}
              <h3 className="text-[22px] tracking-[-0.02em] sm:text-2xl">{plan.name}</h3>
              <p className="plan-sub mt-2 text-[14.5px] text-pretty text-(--muted)">{plan.sub}</p>
              <div className="plan-price mt-5 flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                <b className="font-display text-[26px] font-bold tracking-[-0.03em] sm:text-[28px]">
                  {plan.price}
                </b>
                <span className="text-[13.5px] text-(--muted-2)">{plan.detail}</span>
              </div>
              <ul className="checks my-5 grid gap-3">
                {plan.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2.5 text-[14.5px] text-(--fg-2)"
                  >
                    <span className="mt-0.5 shrink-0">
                      <SiteIcon name="check" />
                    </span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <a
                className={
                  plan.featured
                    ? 'btn btn-primary mt-auto inline-flex h-11 w-full items-center justify-center gap-2.5 rounded-[10px] border border-transparent px-4.75 text-[14.5px] font-semibold no-underline'
                    : 'btn btn-glass mt-auto inline-flex h-11 w-full items-center justify-center gap-2.5 rounded-[10px] border px-4.75 text-[14.5px] font-semibold no-underline'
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
