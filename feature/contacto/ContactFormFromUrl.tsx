'use client'

import { useSearchParams } from 'next/navigation'
import ContactForm from './ContactForm'

export default function ContactFormFromUrl() {
  const tipo = useSearchParams().get('tipo') ?? ''

  return <ContactForm key={tipo} initialTipo={tipo} />
}
