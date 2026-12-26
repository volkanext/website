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

      <section className="sec" aria-labelledby="t-xp">
        <h2 className="sr" id="t-xp">
          Qué construimos
        </h2>
        <ServiceCard />
        <div className="always reveal">
          {benefits.map((benefit) => (
            <div key={benefit.title}>
              <h3>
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
              <p>{benefit.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="sec" id="modalidades">
        <div className="sec-head reveal">
          <h2 className="sec-title">
            Modalidades <span>para trabajar juntos.</span>
          </h2>
          <p className="sec-sub">
            Cada proyecto se cotiza según su alcance. Acordamos precio, tiempos y entregables antes
            de empezar.
          </p>
        </div>
        <div className="plans">
          {modalities.map((plan) => (
            <Card key={plan.name} className={`plan reveal ${plan.featured ? 'feat' : ''}`.trim()}>
              {plan.featured && <span className="plan-flag">Recomendado</span>}
              <h3>{plan.name}</h3>
              <p className="plan-sub">{plan.sub}</p>
              <div className="plan-price">
                <b>{plan.price}</b>
                <span>{plan.detail}</span>
              </div>
              <ul className="checks">
                {plan.features.map((feature) => (
                  <li key={feature}>
                    <SiteIcon name="check" />
                    {feature}
                  </li>
                ))}
              </ul>
              <a
                className={plan.featured ? 'btn btn-primary' : 'btn btn-glass'}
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
