import { MONTHS, type Project } from '@/data/projects'
import { Shot, SiteIcon } from '@/components/widgets/inventory-preview/InventoryPreview'

type ProjectCardProps = {
  project: Project
}

function formattedDate(fecha: string) {
  const [year, month] = fecha.split('-')
  return `${MONTHS[Number(month) - 1]} ${year}`
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="entry">
      <Shot url={project.url} kind={project.preview} />
      <div className="entry-copy px-1 pt-[22px]">
        <p className="entry-meta flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[14px] text-[var(--muted)]">
          <b className="font-semibold text-[var(--brand-ink)]">{project.type}</b>
          <i aria-hidden="true" className="h-1 w-1 rounded-full bg-[var(--muted-2)]" />
          <time dateTime={project.fecha}>{formattedDate(project.fecha)}</time>
        </p>
        <h3 className="mt-2 text-[25px]">{project.title}</h3>
        <p className="mt-2.5 max-w-[36em] text-[15.5px] text-pretty text-[var(--muted)]">
          {project.description}
        </p>
        <ul className="tags mt-[18px] flex flex-wrap gap-[7px]" aria-label="Tecnologías utilizadas">
          {project.stack.map((technology) => (
            <li
              key={technology}
              className="rounded-full border border-[var(--c-bd)] bg-[var(--c-bg-soft)] px-[11px] py-1 text-[12.5px] font-medium text-[var(--fg-2)]"
            >
              {technology}
            </li>
          ))}
        </ul>
        <p className="entry-result mt-[18px] flex items-center gap-[9px] text-[15px] font-semibold text-[var(--fg)]">
          <SiteIcon name="zap" />
          {project.result}
        </p>
      </div>
    </article>
  )
}
