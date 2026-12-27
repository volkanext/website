import { Suspense } from 'react'
import type { Metadata } from 'next'
import ContactFaq from '@/feature/contacto/ContactFaq'
import ContactForm from '@/feature/contacto/ContactForm'
import ContactHeader from '@/feature/contacto/ContactHeader'
import ContactInfo from '@/feature/contacto/ContactInfo'

export const metadata: Metadata = {
  title: 'Contacto — Volkanext',
  description:
    'Escríbenos para hablar de tu proyecto. Respondemos en 24–48 horas hábiles con una propuesta inicial.'
}

export default function Contacto() {
  return (
    <article>
      <ContactHeader />
      <section
        className="sec relative scroll-mt-[78px] border-t border-[var(--line)] py-[78px] pb-[84px]"
        aria-label="Datos de contacto y formulario"
      >
        <div className="contact grid [grid-template-columns:1fr_1.45fr] items-start gap-14">
          <ContactInfo />
          <Suspense fallback={null}>
            <ContactForm />
          </Suspense>
        </div>
      </section>
      <ContactFaq />
    </article>
  )
}
