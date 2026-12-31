import type { MetadataRoute } from 'next'
import { mainNavigation } from '@/data/navigation'
import { SITE_URL } from '@/lib/seo'

export default function sitemap(): MetadataRoute.Sitemap {
  return mainNavigation.map(({ href }) => ({ url: `${SITE_URL}${href === '/' ? '' : href}` }))
}
