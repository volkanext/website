import Button from '@/components/ui/Button'
import { servicesCta } from '@/data/serviceFaqs'

export default function ServicesCta() {
  return (
    <section className="sec cta-final">
      <h2 className="reveal">
        {servicesCta.titleLead}
        <span>{servicesCta.titleAccent}</span>
      </h2>
      <p className="reveal">{servicesCta.description}</p>
      <div className="hero-actions reveal">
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
