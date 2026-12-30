import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/seo'

const PATHS = ['', '/nosotros', '/servicios', '/proyectos', '/contacto']

export default function sitemap(): MetadataRoute.Sitemap {
  return PATHS.map((path) => ({ url: `${SITE_URL}${path}` }))
}
