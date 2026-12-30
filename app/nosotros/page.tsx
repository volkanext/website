import type { Metadata } from 'next'
import AboutIntro from '@/feature/nosotros/AboutIntro'
import TeamBento from '@/feature/nosotros/TeamBento'
import WorkProcess from '@/feature/nosotros/WorkProcess'
import CtaSection from '@/components/ui/CtaSection'
import { aboutCta } from '@/data/about'
import { pageMetadata } from '@/lib/seo'

export const metadata: Metadata = pageMetadata({
  title: 'Nosotros — Equipo de desarrollo web en Arequipa | Volkanext',
  description:
    'Dos desarrolladores full-stack en Arequipa: trato directo, código a medida y entregas por sprints.',
  path: '/nosotros'
})

export default function Nosotros() {
  return (
    <article>
      <AboutIntro />
      <TeamBento />
      <WorkProcess />
      <CtaSection {...aboutCta} />
    </article>
  )
}
