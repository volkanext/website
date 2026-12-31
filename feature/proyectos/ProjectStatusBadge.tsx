import { PROJECT_STATUS_LABEL } from '@/lib/format'
import type { ProjectStatus } from '@/types/project'

export default function ProjectStatusBadge({ status }: { status: ProjectStatus }) {
  return (
    <span className="project-status" data-status={status}>
      <span className="project-status-dot" aria-hidden="true" />
      <span className="project-status-label">{PROJECT_STATUS_LABEL[status]}</span>
    </span>
  )
}
