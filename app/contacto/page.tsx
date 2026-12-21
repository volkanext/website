import type { Metadata } from 'next'
import ContactFaq from '@/feature/contacto/ContactFaq'
import ContactForm from '@/feature/contacto/ContactForm'
import ContactHeader from '@/feature/contacto/ContactHeader'
import ContactInfo from '@/feature/contacto/ContactInfo'

export const metadata: Metadata = {
  title: 'Contacto — Volkanext',
  description:
    'Escríbenos para hablar de tu proyecto. Respondemos en menos de 24–48 horas hábiles con una propuesta inicial.'
}

export default function Contacto() {
  return (
    <article className="flex flex-1 flex-col">
      <ContactHeader />
      <section
        className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-start"
        aria-label="Formas de contacto"
      >
        <ContactInfo />
        <ContactForm />
      </section>
      <ContactFaq />
    </article>
  )
}
