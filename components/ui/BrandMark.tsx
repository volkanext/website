import { BRAND_PATHS } from '@/assets/icons/brandPaths'
import type { TechBrand } from '@/types/tech'

export default function BrandMark({ name }: { name: TechBrand }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d={BRAND_PATHS[name]} />
    </svg>
  )
}
