import type { LucideIcon } from 'lucide-react'

export type TechBrand =
  | 'nextjs'
  | 'react'
  | 'node'
  | 'express'
  | 'postgres'
  | 'mongodb'
  | 'tailwind'
  | 'typescript'
  | 'docker'
  | 'vercel'
  | 'aws'

export type TechItem = {
  id: string
  name: string
  description: string
  brands: TechBrand[]
  icon?: LucideIcon
}

export const techStackIntro = {
  eyebrow: 'Tecnologías',
  titleLead: 'Stack moderno, ',
  titleAccent: 'sin dolores de cabeza.',
  description:
    'Elegimos herramientas probadas y con futuro para que tu producto no quede obsoleto mañana.'
} as const

export const techStack: TechItem[] = [
  {
    id: 'nextjs',
    name: 'Next.js',
    description: 'Apps rápidas y amigables con SEO.',
    brands: ['nextjs']
  },
  {
    id: 'react',
    name: 'React',
    description: 'Interfaces dinámicas por componentes.',
    brands: ['react']
  },
  {
    id: 'node-express',
    name: 'Node.js y Express',
    description: 'APIs robustas y ligeras.',
    brands: ['node', 'express']
  },
  {
    id: 'databases',
    name: 'PostgreSQL y MongoDB',
    description: 'Información segura y bien estructurada.',
    brands: ['postgres', 'mongodb']
  },
  {
    id: 'tailwind',
    name: 'Tailwind CSS',
    description: 'Diseños consistentes y responsivos.',
    brands: ['tailwind']
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    description: 'Menos errores, código más confiable.',
    brands: ['typescript']
  },
  {
    id: 'docker',
    name: 'Docker',
    description: 'Despliegues reproducibles y portables.',
    brands: ['docker']
  },
  {
    id: 'vercel-aws',
    name: 'Vercel y AWS',
    description: 'Hosting escalable y confiable.',
    brands: ['vercel', 'aws']
  }
]
