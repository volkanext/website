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
      <section className="sec" aria-label="Datos de contacto y formulario">
        <div className="contact">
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
