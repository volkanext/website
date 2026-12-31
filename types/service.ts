import type { LucideIcon } from 'lucide-react'

export type PreviewKind = 'tienda' | 'landing' | 'inventario' | 'panel' | 'soporte' | 'api'

export interface Service {
  id: string
  icon: LucideIcon
  title: string
  shortDescription: string
  lead: string
  features: string[]
  ctaText: string
  ctaType: string
  delivery: string
  preview: PreviewKind
  url: string
}
