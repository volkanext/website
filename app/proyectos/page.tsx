import { Suspense } from 'react'
import type { Metadata } from 'next'
import ProjectsGallery from '@/feature/proyectos/ProjectsGallery'
import CtaSection from '@/components/ui/CtaSection'
import PageHeader from '@/components/ui/PageHeader'
import { projectsCta, projectsIntro } from '@/data/projects'

export const metadata: Metadata = {
  title: 'Proyectos — Volkanext',
  description:
    'Tiendas online, gestores de inventario, landings y web apps: una muestra de lo que construimos en Volkanext.'
}

export default function Proyectos() {
  return (
    <article>
      <PageHeader {...projectsIntro} />
      <Suspense fallback={null}>
        <ProjectsGallery />
      </Suspense>
      <CtaSection {...projectsCta} />
    </article>
  )
}
