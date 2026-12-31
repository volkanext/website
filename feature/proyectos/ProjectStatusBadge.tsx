import type { ProjectStatus } from '@/data/projects'

const STATUS_LABEL: Record<ProjectStatus, string> = {
  desplegado: 'Desplegado',
  'en-desarrollo': 'En desarrollo'
}

export default function ProjectStatusBadge({ status }: { status: ProjectStatus }) {
  return (
    <span className="project-status" data-status={status}>
      <span className="project-status-dot" aria-hidden="true" />
      <span className="project-status-label">{STATUS_LABEL[status]}</span>
    </span>
  )
}
