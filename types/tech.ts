import type { LucideIcon } from 'lucide-react'
import type { BRAND_PATHS } from '@/assets/icons/brandPaths'

export type TechBrand = keyof typeof BRAND_PATHS

export type TechItem = {
  id: string
  name: string
  description: string
} & ({ brands: TechBrand[]; icon?: never } | { brands?: never; icon: LucideIcon })
