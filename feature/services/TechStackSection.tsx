import Badge from '@/components/ui/Badge'
import Card from '@/components/ui/Card'
import { techStack, techStackIntro } from '@/data/techStack'

const TECH_TITLE_ID = 'tech-stack-title'

export default function TechStackSection() {
  return (
    <section className="py-10" aria-labelledby={TECH_TITLE_ID}>
      <div className="mx-auto max-w-3xl text-center">
        <Badge>{techStackIntro.eyebrow}</Badge>
        <h2
          id={TECH_TITLE_ID}
          className="mt-5 text-3xl leading-tight font-bold tracking-tight text-white sm:text-4xl"
        >
          {techStackIntro.titleLead}
          <span className="bg-linear-to-r from-amber-300 via-orange-400 to-orange-500 bg-clip-text text-transparent">
            {techStackIntro.titleAccent}
          </span>
        </h2>
        <p className="mt-4 text-base leading-relaxed text-zinc-400">{techStackIntro.description}</p>
      </div>

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {techStack.map((item) => {
          const Icon = item.icon

          return (
            <Card key={item.id} className="flex flex-col p-6">
              <div className="flex items-center gap-3">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-orange-500/25 bg-orange-500/10 text-orange-400">
                  <Icon aria-hidden="true" className="size-5" strokeWidth={1.8} />
                </span>
                <span className="text-[0.7rem] font-semibold tracking-widest text-zinc-500 uppercase">
                  {item.layer}
                </span>
              </div>
              <h3 className="mt-4 text-lg font-semibold text-white">{item.name}</h3>
              <p className="mt-2 text-sm leading-6 text-zinc-400">{item.description}</p>
            </Card>
          )
        })}
      </div>
    </section>
  )
}
