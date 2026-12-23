export type ServiceFaq = {
  question: string
  answer: string
}

export const servicesFaqIntro = {
  eyebrow: 'Preguntas frecuentes',
  titleLead: '¿Dudas? ',
  titleAccent: 'Aquí respondemos'
} as const

export const serviceFaqs: ServiceFaq[] = [
  {
    question: '¿Cuánto cuesta un proyecto?',
    answer:
      'Depende del alcance. Una landing page parte de un rango menor que una tienda online o un gestor de inventario. Después de una breve conversación te enviamos una cotización detallada y cerrada, sin costos ocultos.'
  },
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

export const servicesCta = {
  titleLead: '¿Listo para empezar? ',
  titleAccent: 'Cotiza gratis.',
  description:
    'Cuéntanos tu idea y en 24–48 horas hábiles recibirás una propuesta con alcance, cronograma y precio.',
  primaryLabel: 'Solicitar cotización',
  primaryHref: '/contacto',
  secondaryLabel: 'Ver proyectos',
  secondaryHref: '/proyectos'
} as const
