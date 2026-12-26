import Badge from '@/components/ui/Badge'
import { projectsIntro } from '@/data/projects'

export default function ProjectsHeader() {
  return (
    <header className="page-head">
      <Badge staticStyle>{projectsIntro.eyebrow}</Badge>
      <h1 className="page-title" tabIndex={-1}>
        {projectsIntro.titleLead} <span>{projectsIntro.titleAccent}</span>
      </h1>
      <p className="page-sub">{projectsIntro.description}</p>
    </header>
  )
}
