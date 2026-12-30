import Image from 'next/image'
import type { Project } from '@/data/projects'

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
        <span>{project.url}</span>
      </div>
      <div className="relative flex min-h-0 flex-1 items-center justify-center p-4">
        {project.imagen ? (
          <Image
            src={project.imagen}
            alt={`Captura de ${project.title}`}
            fill
            sizes="(min-width: 901px) 560px, 100vw"
            className="object-cover object-top"
          />
        ) : (
          <p className="text-center text-sm text-balance text-(--muted-2)" aria-hidden="true">
            {project.title}
          </p>
        )}
      </div>
    </figure>
  )
}
