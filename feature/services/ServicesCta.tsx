import Button from '@/components/ui/Button'
import { servicesCta } from '@/data/serviceFaqs'

export default function ServicesCta() {
  return (
    <section className="sec cta-final relative scroll-mt-[78px] border-t border-[var(--line)] py-[78px] pb-[84px] text-center">
      <h2 className="reveal mx-auto max-w-[18em] text-[clamp(28px,3.4vw,46px)] font-bold tracking-[-0.035em] text-balance">
        {servicesCta.titleLead}
        <span>{servicesCta.titleAccent}</span>
      </h2>
      <p className="reveal mx-auto mt-4 max-w-[38em] text-[17px] leading-[1.65] text-pretty text-[var(--muted)]">
        {servicesCta.description}
      </p>
      <div className="hero-actions reveal mt-7 flex flex-wrap justify-center gap-[14px]">
        <Button href={servicesCta.primaryHref} size="lg" showArrow>
          {servicesCta.primaryLabel}
        </Button>
        <Button href={servicesCta.secondaryHref} variant="secondary" size="lg">
          {servicesCta.secondaryLabel}
        </Button>
      </div>
    </section>
  )
}
