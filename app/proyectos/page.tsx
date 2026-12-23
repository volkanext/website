import type { Metadata } from 'next'
import ProjectsCta from '@/feature/proyectos/ProjectsCta'
import ProjectsGallery from '@/feature/proyectos/ProjectsGallery'
import ProjectsHeader from '@/feature/proyectos/ProjectsHeader'

export const metadata: Metadata = {
  title: 'Proyectos — Volkanext',
  description:
    'Tiendas online, gestores de inventario, landings y web apps: una muestra de lo que construimos en Volkanext.'
}

export default function Proyectos() {
  return (
    <article className="flex flex-1 flex-col pb-20">
      <ProjectsHeader />
      <ProjectsGallery />
      <div className="pt-20">
        <ProjectsCta />
      </div>
    </article>
  )
}
