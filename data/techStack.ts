import { Accessibility, Braces, GitBranch, ShieldCheck, type LucideIcon } from 'lucide-react'
import type { TechBrand } from '@/components/ui/brandPaths'

export type TechItem = {
  id: string
  name: string
  description: string
} & ({ brands: TechBrand[]; icon?: never } | { brands?: never; icon: LucideIcon })

export const techStackIntro = {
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
  },
  {
    id: 'git',
    name: 'Git y CI/CD',
    description: 'Cambios revisados y despliegues automatizados.',
    icon: GitBranch
  },
  {
    id: 'rest-openapi',
    name: 'REST y OpenAPI',
    description: 'APIs documentadas y fáciles de integrar.',
    icon: Braces
  },
  {
    id: 'owasp',
    name: 'OWASP Top 10',
    description: 'Referencia para prevenir riesgos de seguridad comunes.',
    icon: ShieldCheck
  },
  {
    id: 'wcag',
    name: 'Accesibilidad WCAG 2.2',
    description: 'Interfaces pensadas para que más personas puedan usarlas.',
    icon: Accessibility
  }
]
