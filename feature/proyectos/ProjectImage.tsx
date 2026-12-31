import Image from 'next/image'
import type { Project } from '@/data/projects'
import ProjectStatusBadge from './ProjectStatusBadge'

/** Marco de la tarjeta: muestra la imagen del proyecto o, si aún no hay, su nombre. */
export default function ProjectImage({ project }: { project: Project }) {
  return (
    <figure className="shot">
      <div className="shot-bar">
        <span className="lights" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="shot-url" title={project.url}>
          {project.url}
        </span>
      </div>
      <div className="shot-body relative flex min-h-0 flex-1 items-center justify-center p-4">
        {project.imagen ? (
          <Image
            src={project.imagen}
            alt={`Captura de ${project.title}`}
            fill
            sizes="(min-width: 901px) 560px, 100vw"
            className="object-cover object-top"
          />
        ) : (
          <div className="shot-fallback" aria-hidden="true">
            <span className="shot-fallback-type">{project.type}</span>
            <p className="shot-fallback-title">{project.title}</p>
          </div>
        )}
        <ProjectStatusBadge status={project.estado} />
      </div>
    </figure>
  )
}
