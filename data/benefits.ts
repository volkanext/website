import { Gauge, ShieldCheck, Users, type LucideIcon } from 'lucide-react'

export type Benefit = {
  title: string
  description: string
  icon: LucideIcon
}

export const benefits: Benefit[] = [
  {
    title: 'Rendimiento',
    description: 'Sitios ligeros que cargan rápido en móvil y posicionan mejor.',
    icon: Gauge
  },
  {
    title: 'Seguridad y backups',
    description: 'Accesos por rol, copias de seguridad y actualizaciones.',
    icon: ShieldCheck
  },
  {
    title: 'Trato directo',
    description: 'Hablas con quienes programan tu proyecto, de principio a fin.',
    icon: Users
  }
]
