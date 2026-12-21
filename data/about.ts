import { CodeXml, Monitor, Server, ShieldCheck, Users, Zap, type LucideIcon } from 'lucide-react'

export type AboutPillar = {
  title: string
  description: string
  icon: LucideIcon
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
    'Somos un equipo joven de dos desarrolladores full-stack. Nos repartimos el trabajo de punta a punta: uno lidera el backend y la infraestructura, el otro el frontend y la experiencia de usuario.',
    'Trabajamos con tecnologías modernas y probadas —Next.js, React, Express y bases de datos SQL/NoSQL— para entregar productos rápidos, seguros y fáciles de mantener.',
    'No vendemos humo: construimos, medimos y mejoramos. Ese es el trato.'
  ]
} as const

export const aboutPillars: AboutPillar[] = [
  {
    title: 'Trato directo',
    description: 'Hablas siempre con los desarrolladores. Sin intermediarios ni teléfonos rotos.',
    icon: Users
  },
  {
    title: 'Código a medida',
    description: 'Nada de plantillas genéricas: construimos lo que tu negocio realmente necesita.',
    icon: CodeXml
  },
  {
    title: 'Entregas por sprints',
    description: 'Avances cada semana, con demos y fechas que se cumplen.',
    icon: Zap
  },
  {
    title: 'Soporte post-entrega',
    description: 'Te acompañamos después del lanzamiento: ajustes, mejoras y mantenimiento.',
    icon: ShieldCheck
  }
]

export const teamAreas: TeamArea[] = [
  {
    id: 'backend',
    role: 'Backend · Infraestructura',
    title: 'Arquitectura, Backend & Infraestructura',
    description:
      'APIs rápidas y seguras, bases de datos bien modeladas y despliegues con Docker. Todo pensado para que tu producto sea veloz, protegido y escale sin reescribir nada.',
    icon: Server,
    tags: ['Node.js', 'Express', 'PostgreSQL', 'Docker'],
    variant: 'backend'
  },
  {
    id: 'frontend',
    role: 'Frontend · Producto',
    title: 'Frontend, Producto & Experiencia de Usuario',
    description:
      'Interfaces limpias y rápidas, obsesionadas con el detalle: cada componente se prueba en móvil, tablet y escritorio para convertir visitas en clientes.',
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
    title: 'Diseño & prototipo',
    description: 'Acordamos estructura y diseño antes de escribir una sola línea de código.'
  },
  {
    time: 'Sprints semanales',
    title: 'Desarrollo por sprints',
    description: 'Construimos semana a semana con demos para que veas el avance real.'
  },
  {
    time: 'Continuo',
    title: 'Lanzamiento & soporte',
    description: 'Desplegamos, medimos y te acompañamos con mejoras continuas.'
  }
]
