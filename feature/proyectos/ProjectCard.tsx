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
      <div className="entry-copy">
        <p className="entry-meta">
          <b>{project.type}</b>
          <i aria-hidden="true" />
          <time dateTime={project.fecha}>{formattedDate(project.fecha)}</time>
        </p>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <ul className="tags" aria-label="Tecnologías utilizadas">
          {project.stack.map((technology) => (
            <li key={technology}>{technology}</li>
          ))}
        </ul>
        <p className="entry-result">
          <SiteIcon name="zap" />
          {project.result}
        </p>
      </div>
    </article>
  )
}
