import { CodeXml, Monitor, Server, ShieldCheck, Users, Zap, type LucideIcon } from 'lucide-react'

export type AboutPillar = {
  title: string
  description: string
  icon: LucideIcon
  iconName: 'users' | 'code' | 'zap' | 'shield'
}

export type AboutParagraph = {
  before: string
  strong: string
  after: string
}

export type TeamArea = {
  id: string
  role: string
  title: string
  description: string
  icon: LucideIcon
  tags: string[]
  variant: 'backend' | 'frontend'
}

export type ProcessStep = {
  time: string
  title: string
  description: string
}

export const aboutIntro = {
  eyebrow: 'Nosotros',
  titleLead: 'Dos desarrolladores, ',
  titleAccent: 'una obsesión: que tu producto funcione.',
  lead: 'Volkanext nació en Arequipa con una idea simple: que pymes y emprendedores accedan a software de verdad, bien hecho y a precio justo.',
  paragraphs: [
    {
      before: 'Somos un equipo joven de ',
      strong: 'dos desarrolladores full-stack',
      after:
        '. Nos repartimos el trabajo de punta a punta: uno lidera el backend y la infraestructura, el otro el frontend y la experiencia de usuario.'
    },
    {
      before: 'Trabajamos con tecnologías modernas y probadas —',
      strong: 'Next.js, React, Express y bases de datos SQL/NoSQL',
      after: '— para entregar productos rápidos, seguros y fáciles de mantener.'
    },
    {
      before: 'No vendemos humo: ',
      strong: 'construimos, medimos y mejoramos',
      after: '. Ese es el trato.'
    }
  ] as AboutParagraph[]
} as const

export const aboutPillars: AboutPillar[] = [
  {
    title: 'Trato directo',
    description: 'Hablas siempre con los desarrolladores. Sin intermediarios ni teléfonos rotos.',
    icon: Users,
    iconName: 'users'
  },
  {
    title: 'Código a medida',
    description: 'Nada de plantillas genéricas: construimos lo que tu negocio realmente necesita.',
    icon: CodeXml,
    iconName: 'code'
  },
  {
    title: 'Entregas por sprints',
    description: 'Avances cada semana, con demos y fechas que se cumplen.',
    icon: Zap,
    iconName: 'zap'
  },
  {
    title: 'Soporte post-entrega',
    description: 'Te acompañamos después del lanzamiento: ajustes, mejoras y mantenimiento.',
    icon: ShieldCheck,
    iconName: 'shield'
  }
]

export const teamAreas: TeamArea[] = [
  {
    id: 'backend',
    role: 'Backend · Infraestructura',
    title: 'Arquitectura, backend e infraestructura',
    description:
      'APIs rápidas y seguras, bases de datos bien modeladas y despliegues con Docker. Todo pensado para que tu producto escale sin reescribir nada.',
    icon: Server,
    tags: ['Node.js', 'Express', 'PostgreSQL', 'Docker'],
    variant: 'backend'
  },
  {
    id: 'frontend',
    role: 'Frontend · Producto',
    title: 'Frontend, producto y experiencia de usuario',
    description:
      'Interfaces limpias y rápidas: cada componente se prueba en móvil, tablet y escritorio para convertir visitas en clientes.',
    icon: Monitor,
    tags: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
    variant: 'frontend'
  }
]

export const processSteps: ProcessStep[] = [
  {
    time: 'Día 1–2',
    title: 'Descubrimiento',
    description: 'Escuchamos tu idea, entendemos tu negocio y definimos objetivos claros.'
  },
  {
    time: 'Semana 1',
    title: 'Diseño y prototipo',
    description: 'Acordamos estructura y diseño antes de escribir una sola línea de código.'
  },
  {
    time: 'Sprints semanales',
    title: 'Desarrollo',
    description: 'Construimos semana a semana con demos para que veas el avance real.'
  },
  {
    time: 'Continuo',
    title: 'Lanzamiento y soporte',
    description: 'Desplegamos, medimos y te acompañamos con mejoras continuas.'
  }
]

export const aboutCta = {
  title: '¿Te gusta cómo trabajamos? Conversemos.',
  description: 'Agenda una llamada o escríbenos por WhatsApp. La primera consulta es gratis.',
  primary: { href: '/contacto', label: 'Hablemos de tu proyecto' },
  secondary: { href: '/proyectos', label: 'Ver proyectos' }
} as const
