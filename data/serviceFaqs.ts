export type ServiceFaq = {
  question: string
  answer: string
}

export const servicesFaqIntro = {
  eyebrow: 'Preguntas frecuentes',
  titleLead: 'Antes ',
  titleAccent: 'de cotizar.'
} as const

export const serviceFaqs: ServiceFaq[] = [
  {
    question: '¿Cuánto cuesta un proyecto?',
    answer:
      'Depende del alcance. Una landing page parte de un rango menor que una tienda online o un gestor de inventario. Después de una breve conversación te enviamos una cotización detallada y cerrada, sin costos ocultos.'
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

export const servicesCta = {
  title: '¿Listo para empezar?',
  accent: 'Cotiza gratis.',
  description:
    'Cuéntanos tu idea y en 24–48 horas hábiles recibirás una propuesta con alcance, cronograma y precio.',
  primary: { label: 'Solicitar cotización', href: '/contacto' },
  secondary: { label: 'Ver proyectos', href: '/proyectos' }
} as const
