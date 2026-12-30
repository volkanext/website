import Beam from '@/components/ui/Beam'
import Card from '@/components/ui/Card'
import { SiteIcon } from '@/components/ui/SiteIcon'
import { modalities } from '@/data/services'

export default function ModalitiesSection() {
  return (
    <section
      className="sec relative scroll-mt-19.5 border-t border-(--line) pt-12 pb-14 md:pt-19.5 md:pb-21"
      id="modalidades"
    >
      <div className="sec-head reveal mx-auto mb-9 max-w-195 text-center md:mb-11">
        <h2 className="sec-title text-[clamp(26px,3.05vw,43px)] font-bold tracking-[-0.036em] text-balance">
          Modalidades <span>para trabajar juntos.</span>
        </h2>
        <p className="sec-sub mx-auto mt-3.75 max-w-[44em] text-base leading-[1.62] text-pretty text-(--muted) sm:text-[16.5px]">
          Cada proyecto se cotiza según su alcance. Acordamos precio, tiempos y entregables antes de
          empezar.
        </p>
      </div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3 lg:gap-5">
        {modalities.map((plan) => (
          <Card
            key={plan.name}
            className={`plan reveal flex min-w-0 flex-col p-5.5 md:p-4.5 lg:p-6 ${plan.featured ? 'feat' : ''}`.trim()}
          >
            {plan.featured && <Beam />}
            {plan.featured && <span className="plan-flag">Recomendado</span>}
            <h3 className="text-[22px] tracking-[-0.02em] md:text-xl lg:text-2xl">{plan.name}</h3>
            <p className="mt-2 text-[14.5px] text-pretty text-(--muted)">{plan.sub}</p>
            <div className="plan-price mt-5 flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
              <b className="font-display text-[26px] font-bold tracking-[-0.03em] sm:text-[28px]">
                {plan.price}
              </b>
              <span className="text-[13.5px] text-(--muted-2)">{plan.detail}</span>
            </div>
            <ul className="my-5 grid gap-3">
              {plan.features.map((feature) => (
                <li key={feature} className="flex items-start gap-2.5 text-[14.5px] text-(--fg-2)">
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
                  ? 'btn btn-primary mt-auto inline-flex h-11 w-full items-center justify-center gap-2.5 rounded-[10px] border border-transparent px-3.5 text-[14.5px] font-semibold whitespace-nowrap no-underline lg:px-4.75'
                  : 'btn btn-glass mt-auto inline-flex h-11 w-full items-center justify-center gap-2.5 rounded-[10px] border px-3.5 text-[14.5px] font-semibold whitespace-nowrap no-underline lg:px-4.75'
              }
              href={`/contacto?tipo=${encodeURIComponent(plan.ctaType)}`}
            >
              {plan.cta}
            </a>
          </Card>
        ))}
      </div>
    </section>
  )
}
