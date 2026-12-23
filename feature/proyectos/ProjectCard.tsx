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
        className="grid h-28 place-items-center rounded-t-[20px] border-b border-white/8 bg-linear-to-br from-orange-500/20 via-orange-500/5 to-transparent"
        aria-hidden="true"
      >
        <span className="grid size-14 place-items-center rounded-2xl border border-orange-500/30 bg-[#141416] text-orange-400 shadow-[0_0_24px_rgba(249,115,22,0.2)]">
          <Icon className="size-6" strokeWidth={1.8} />
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <span className="text-xs font-semibold tracking-widest text-orange-400 uppercase">
          {project.type}
        </span>
        <h3 className="mt-2 text-lg font-semibold text-white">{project.title}</h3>
        <p className="mt-2 text-sm leading-6 text-zinc-400">{project.description}</p>

        <div className="mt-auto pt-5">
          <ul className="flex flex-wrap gap-2" aria-label="Tecnologías utilizadas">
            {project.stack.map((technology) => (
              <li
                key={technology}
                className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-medium text-zinc-400"
              >
                {technology}
              </li>
            ))}
          </ul>

          <p className="mt-4 inline-flex items-center gap-2 rounded-xl border border-emerald-500/25 bg-emerald-500/10 px-3 py-2 text-xs font-semibold text-emerald-400">
            <CircleCheck aria-hidden="true" className="size-4 shrink-0" />
            {project.result}
          </p>
        </div>
      </div>
    </Card>
  )
}
