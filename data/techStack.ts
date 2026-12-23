import {
  Atom,
  Braces,
  Cloud,
  Container,
  Database,
  Globe,
  Server,
  Wind,
  type LucideIcon
} from 'lucide-react'

export type TechItem = {
  id: string
  layer: string
  name: string
  description: string
  icon: LucideIcon
}

export const techStackIntro = {
  eyebrow: 'Tecnologías',
  titleLead: 'Stack moderno, ',
  titleAccent: 'sin dolores de cabeza',
  description:
    'Elegimos herramientas probadas y con futuro para que tu producto no quede obsoleto mañana.'
} as const

export const techStack: TechItem[] = [
  {
    id: 'nextjs',
    layer: 'Frontend',
    name: 'Next.js',
    description: 'Framework de React para apps rápidas y SEO-friendly',
    icon: Globe
  },
  {
    id: 'react',
    layer: 'Frontend',
    name: 'React',
    description: 'Interfaces modernas, dinámicas y componentizadas',
    icon: Atom
  },
  {
    id: 'express-node',
    layer: 'Backend',
    name: 'Express / Node.js',
    description: 'APIs robustas y ligeras para tu backend',
    icon: Server
  },
  {
    id: 'databases',
    layer: 'Database',
    name: 'PostgreSQL / MongoDB',
    description: 'Datos seguros y bien estructurados',
    icon: Database
  },
  {
    id: 'tailwind',
    layer: 'Frontend',
    name: 'Tailwind CSS',
    description: 'Diseños consistentes y responsivos',
    icon: Wind
  },
  {
    id: 'typescript',
    layer: 'Frontend',
    name: 'TypeScript',
    description: 'Menos errores, código más confiable',
    icon: Braces
  },
  {
    id: 'docker',
    layer: 'DevOps / Cloud',
    name: 'Docker',
    description: 'Despliegues reproducibles y portables',
    icon: Container
  },
  {
    id: 'vercel-aws',
    layer: 'DevOps / Cloud',
    name: 'Vercel / AWS',
    description: 'Hosting escalable y de clase mundial',
    icon: Cloud
  }
]
