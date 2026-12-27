import Button from '@/components/ui/Button'
import { servicesCta } from '@/data/serviceFaqs'

export default function ServicesCta() {
  return (
    <section className="sec cta-final relative scroll-mt-19.5 border-t border-(--line) pt-12 pb-14 text-center md:pt-19.5 md:pb-21">
      <h2 className="reveal mx-auto max-w-[18em] text-[clamp(28px,3.4vw,46px)] font-bold tracking-[-0.035em] text-balance">
        {servicesCta.titleLead}
        <span>{servicesCta.titleAccent}</span>
      </h2>
      <p className="reveal mx-auto mt-4 max-w-[38em] text-base leading-[1.65] text-pretty text-(--muted) sm:text-[17px]">
        {servicesCta.description}
      </p>
      <div className="hero-actions reveal mt-7 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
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
