import type { Metadata } from 'next'

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://volkanext.com').replace(
  /\/$/,
  ''
)
export const SITE_NAME = 'Volkanext'

type PageSeo = {
  title: string
  description: string
  path: string
}

export function pageMetadata({ title, description, path }: PageSeo): Metadata {
  const images = [{ url: '/opengraph-image', width: 1200, height: 630, alt: title }]

  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      locale: 'es_PE',
      siteName: SITE_NAME,
      url: path,
      title,
      description,
      images
    },
    twitter: { card: 'summary_large_image', title, description, images }
  }
}
