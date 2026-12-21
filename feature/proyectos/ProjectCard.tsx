import { CircleCheck } from 'lucide-react'
import Card from '@/components/ui/Card'
import type { Project } from '@/data/projects'

type ProjectCardProps = {
  project: Project
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const Icon = project.icon

  return (
    <Card className="flex h-full flex-col p-0">
      <div
        className="grid h-28 place-items-center rounded-t-[20px] bg-linear-to-br from-orange-50 to-zinc-50"
        aria-hidden="true"
      >
        <span className="grid size-14 place-items-center rounded-2xl border border-orange-100 bg-white text-orange-600 shadow-sm">
          <Icon className="size-6" strokeWidth={1.8} />
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <span className="text-xs font-semibold tracking-widest text-orange-700 uppercase">
          {project.type}
        </span>
        <h3 className="mt-2 text-lg font-semibold text-zinc-900">{project.title}</h3>
        <p className="mt-2 text-sm leading-6 text-zinc-600">{project.description}</p>

        <div className="mt-auto pt-5">
          <ul className="flex flex-wrap gap-2" aria-label="Tecnologías utilizadas">
            {project.stack.map((technology) => (
              <li
                key={technology}
                className="rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 text-xs font-medium text-zinc-600"
              >
                {technology}
              </li>
            ))}
          </ul>

          <p className="mt-4 inline-flex items-center gap-2 rounded-xl border border-emerald-100 bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-700">
            <CircleCheck aria-hidden="true" className="size-4 shrink-0" />
            {project.result}
          </p>
        </div>
      </div>
    </Card>
  )
}
