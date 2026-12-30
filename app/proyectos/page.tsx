import { Suspense } from 'react'
import type { Metadata } from 'next'
import ProjectsGallery, { ProjectsArchive } from '@/feature/proyectos/ProjectsGallery'
import CtaSection from '@/components/ui/CtaSection'
import PageHeader from '@/components/ui/PageHeader'
import { projectsCta, projectsIntro } from '@/data/projects'
import { pageMetadata } from '@/lib/seo'

export const metadata: Metadata = pageMetadata({
  title: 'Proyectos de desarrollo web y software | Volkanext',
  description:
    'Tiendas online, gestores de inventario, landings y web apps: una muestra de lo que construimos en Volkanext.',
  path: '/proyectos'
})

export default function Proyectos() {
  return (
    <article>
      <PageHeader {...projectsIntro} />
      <Suspense fallback={<ProjectsArchive />}>
        <ProjectsGallery />
      </Suspense>
      <CtaSection {...projectsCta} />
    </article>
  )
}
