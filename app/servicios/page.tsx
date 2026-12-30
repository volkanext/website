import type { Metadata } from 'next'
import ServiceCard from '@/feature/services/ServiceCard'
import TechStackSection from '@/feature/services/TechStackSection'
import CtaSection from '@/components/ui/CtaSection'
import FaqSection from '@/components/ui/FaqSection'
import PageHeader from '@/components/ui/PageHeader'
import { serviceFaqs, servicesCta, servicesFaqIntro } from '@/data/serviceFaqs'
import { servicesIntro } from '@/data/services'
import BenefitsRow from '@/feature/services/BenefitsRow'
import ModalitiesSection from '@/feature/services/ModalitiesSection'
import { pageMetadata } from '@/lib/seo'

export const metadata: Metadata = pageMetadata({
  title: 'Servicios de desarrollo web y software a medida | Volkanext',
  description:
    'Web apps a medida, e-commerce, gestores de inventario, landing pages, integraciones y soporte. Modalidades y stack moderno.',
  path: '/servicios'
})

export default function Servicios() {
  return (
    <article>
      <PageHeader {...servicesIntro} />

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
        <BenefitsRow />
      </section>

      <ModalitiesSection />

      <TechStackSection />
      <FaqSection {...servicesFaqIntro} group="faq-serv" items={serviceFaqs} />
      <CtaSection {...servicesCta} />
    </article>
  )
}
