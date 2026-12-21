import { Clock, Mail, MapPin, MessageCircle, Sparkles, type LucideIcon } from 'lucide-react'

export type ContactInfoItem = {
  id: string
  label: string
  value: string
  href?: string
  icon: LucideIcon
  highlighted?: boolean
}

export type ContactFaq = {
  question: string
  answer: string
}

export const contactIntro = {
  eyebrow: 'Contacto',
  titleLead: 'Hablemos de ',
  titleAccent: 'tu proyecto',
  description:
    'Completa el formulario y te respondemos en menos de 24–48 horas hábiles con una propuesta inicial. También puedes escribirnos directo por WhatsApp o correo.'
} as const

export const contactInfo: ContactInfoItem[] = [
  {
    id: 'correo',
    label: 'Correo',
    value: 'hola@volkanext.com',
    href: 'mailto:hola@volkanext.com',
    icon: Mail
  },
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    value: '+51 9XX XXX XXX',
    href: 'https://wa.me/51900000000',
    icon: MessageCircle
  },
  {
    id: 'ubicacion',
    label: 'Ubicación',
    value: 'Arequipa, Perú · trabajo remoto a todo el mundo',
    icon: MapPin
  },
  {
    id: 'horario',
    label: 'Horario',
    value: 'Lunes a viernes · 9:00 – 18:00 (GMT-5)',
    icon: Clock
  },
  {
    id: 'primera-consulta',
    label: '¿Primera consulta?',
    value: 'Sin compromiso. Te decimos con sinceridad si podemos ayudarte y cómo.',
    icon: Sparkles,
    highlighted: true
  }
]

export const projectTypes = [
  'Landing page',
  'E-commerce / tienda online',
  'Aplicación web a medida',
  'Gestor de inventario',
  'Mantenimiento / soporte',
  'Otro'
] as const

export const contactFaqIntro = {
  eyebrow: 'Antes de escribir',
  titleLead: 'Quizá tu duda ya está ',
  titleAccent: 'resuelta'
} as const

export const contactFaqs: ContactFaq[] = [
  {
    question: '¿Tengo que saber de tecnología para trabajar con ustedes?',
    answer:
      'Para nada. Nos cuentas tu idea en palabras simples y nosotros nos encargamos del resto: te guiamos en cada decisión con opciones claras y sin tecnicismos innecesarios.'
  },
  {
    question: '¿Cómo se paga el proyecto?',
    answer:
      'Acordamos un anticipo para iniciar y el resto en hitos según los sprints. Para proyectos largos podemos dividirlo en cuotas mensuales.'
  },
  {
    question: '¿Qué necesito tener listo antes de empezar?',
    answer:
      'Solo tu idea y, si tienes, tu logo e identidad de marca. Si no cuentas con diseño, podemos proponerte una dirección visual sencilla y profesional.'
  }
]
