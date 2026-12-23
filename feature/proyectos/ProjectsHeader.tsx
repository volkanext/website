import Badge from '@/components/ui/Badge'
import { projectsIntro } from '@/data/projects'

const PROJECTS_TITLE_ID = 'projects-title'

export default function ProjectsHeader() {
  return (
    <section className="max-w-3xl py-16 sm:py-20" aria-labelledby={PROJECTS_TITLE_ID}>
      <Badge>{projectsIntro.eyebrow}</Badge>

      <h1
        id={PROJECTS_TITLE_ID}
        className="mt-6 text-4xl leading-[1.08] font-bold tracking-tight text-white sm:text-5xl"
      >
        {projectsIntro.titleLead}
        <span className="bg-linear-to-r from-amber-300 via-orange-400 to-orange-500 bg-clip-text text-transparent">
          {projectsIntro.titleAccent}
        </span>
      </h1>

      <p className="mt-5 text-lg leading-relaxed text-zinc-400">{projectsIntro.description}</p>
    </section>
  )
}
