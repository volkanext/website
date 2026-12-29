import { BRAND_PATHS, type TechBrand } from './brandPaths'

export default function BrandMark({ name }: { name: TechBrand }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d={BRAND_PATHS[name]} />
    </svg>
  )
}
