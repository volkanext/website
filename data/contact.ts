import { Clock, Mail, MapPin, MessageCircle, type LucideIcon } from 'lucide-react'

export type ContactInfoItem = {
  id: string
  label: string
  value: string
  href?: string
  icon: LucideIcon
}

export type ContactFaq = {
  question: string
  answer: string
}

export const WHATSAPP = '51921671101'
export const EMAIL = 'volkanext@hotmail.com'

export const contactIntro = {
  eyebrow: 'Contacto',
  titleLead: 'Hablemos ',
  titleAccent: 'de tu proyecto.',
  description:
    'Completa el formulario y te respondemos en 24–48 horas hábiles con una propuesta inicial. También puedes escribirnos por WhatsApp o correo.'
} as const

export const contactInfo: ContactInfoItem[] = [
  {
    id: 'correo',
    label: 'Correo',
    value: 'volkanext@hotmail.com',
    href: `mailto:${EMAIL}`,
    icon: Mail
  },
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    value: '+51 921 671 101',
    href: `https://wa.me/${WHATSAPP}`,
    icon: MessageCircle
  },
  {
    id: 'ubicacion',
    label: 'Ubicación',
    value: 'Arequipa, Perú · trabajo remoto',
    icon: MapPin
  },
  {
    id: 'horario',
    label: 'Horario',
    value: 'Lunes a viernes, 9:00–18:00 (GMT-5)',
    icon: Clock
  }
]

export const contactFree = {
  title: 'Primera consulta gratis',
  description: 'Sin compromiso. Te decimos con sinceridad si podemos ayudarte y cómo.'
} as const

export const projectTypes = [
  'Landing page',
  'E-commerce / tienda online',
  'Aplicación web a medida',
  'Gestor de inventario',
  'Mantenimiento / soporte',
  'Otro'
] as const

export const contactFaqIntro = {
  eyebrow: 'Preguntas frecuentes',
  titleLead: 'Preguntas ',
  titleAccent: 'frecuentes.'
} as const

export const contactFaqs: ContactFaq[] = [
  {
    question: '¿Cuánto tiempo tarda la entrega?',
    answer:
      'Una landing suele estar lista en 1–2 semanas; un e-commerce o un sistema de inventario entre 4 y 8 semanas según funciones. Acordamos un cronograma por sprints desde el inicio.'
  },
  {
    question: '¿El código es mío?',
    answer:
      'Sí. Al finalizar el proyecto te entregamos el código fuente, la documentación y las credenciales de los servicios. Todo es tuyo.'
  },
  {
    question: '¿Trabajan con negocios fuera de Arequipa?',
    answer:
      'Sí. Trabajamos 100% remoto con clientes de todo el Perú y del extranjero. Las reuniones son por videollamada y la comunicación diaria por WhatsApp o correo.'
  }
]
