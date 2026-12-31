import { MONTHS, type Project } from '@/data/projects'
import { SiteIcon } from '@/components/ui/SiteIcon'
import ProjectImage from './ProjectImage'

type ProjectCardProps = {
  project: Project
}

function formattedDate(fecha: string) {
  const [year, month] = fecha.split('-')
  return `${MONTHS[Number(month) - 1]} ${year}`
}

function externalUrl(url: string) {
  return /^https?:\/\//i.test(url) ? url : `https://${url}`
}

const STATUS_TEXT: Record<Project['estado'], string> = {
  desplegado: 'desplegado',
  'en-desarrollo': 'en desarrollo'
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="entry min-w-0" data-status={project.estado}>
      <a
        href={externalUrl(project.url)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Visitar ${project.title} (${STATUS_TEXT[project.estado]})`}
      >
        <ProjectImage project={project} />
      </a>
      <div className="entry-copy px-0.5 pt-4.5 sm:px-1 sm:pt-5.5">
        <p className="entry-meta flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-(--muted)">
          <b className="font-semibold text-(--brand-ink)">{project.type}</b>
          <i aria-hidden="true" className="size-1 shrink-0 rounded-full bg-(--muted-2)" />
          <time dateTime={project.fecha}>{formattedDate(project.fecha)}</time>
        </p>
        <h3 className="mt-2 text-xl tracking-[-0.02em] text-balance sm:text-[25px]">
          {project.title}
        </h3>
        <p className="mt-2.5 max-w-[36em] text-[15px] leading-[1.6] text-pretty text-(--muted) sm:text-[15.5px]">
          {project.description}
        </p>
        <ul
          className="tags mt-4 flex flex-wrap gap-1.75 sm:mt-4.5"
          aria-label="Tecnologías utilizadas"
        >
          {project.stack.map((technology) => (
            <li
              key={technology}
              className="rounded-full border border-(--c-bd) bg-(--c-bg-soft) px-2.5 py-0.5 text-xs font-medium text-(--fg-2) sm:px-2.75 sm:py-1 sm:text-[12.5px]"
            >
              {technology}
            </li>
          ))}
        </ul>
        <p className="entry-result mt-4 flex items-start gap-2.25 text-[14.5px] font-semibold text-(--fg) sm:mt-4.5 sm:items-center sm:text-[15px]">
          <span className="mt-0.5 shrink-0 sm:mt-0">
            <SiteIcon name="zap" />
          </span>
          <span>{project.result}</span>
        </p>
      </div>
    </article>
  )
}
