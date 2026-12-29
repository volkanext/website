import { Suspense } from 'react'
import type { Metadata } from 'next'
import ContactForm from '@/feature/contacto/ContactForm'
import ContactInfo from '@/feature/contacto/ContactInfo'
import FaqSection from '@/components/ui/FaqSection'
import PageHeader from '@/components/ui/PageHeader'
import { contactFaqIntro, contactFaqs, contactIntro } from '@/data/contact'

export const metadata: Metadata = {
  title: 'Contacto — Volkanext',
  description:
    'Escríbenos para hablar de tu proyecto. Respondemos en 24–48 horas hábiles con una propuesta inicial.'
}

export default function Contacto() {
  return (
    <article>
      <PageHeader {...contactIntro} />
      <section
        className="sec relative scroll-mt-19.5 border-t border-(--line) pt-12 pb-14 md:pt-19.5 md:pb-21"
        aria-label="Datos de contacto y formulario"
      >
        <div className="grid grid-cols-1 items-start gap-10 md:gap-12 lg:grid-cols-[1fr_1.45fr] lg:gap-14">
          <ContactInfo />
          <Suspense fallback={null}>
            <ContactForm />
          </Suspense>
        </div>
      </section>
      <FaqSection {...contactFaqIntro} group="faq-cont" items={contactFaqs} />
    </article>
  )
}
