import Badge from '@/components/ui/Badge'
import Card from '@/components/ui/Card'
import { aboutIntro, aboutPillars } from '@/data/about'

const ABOUT_TITLE_ID = 'about-title'

export default function AboutIntro() {
  return (
    <section className="py-16 sm:py-20" aria-labelledby={ABOUT_TITLE_ID}>
      <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:items-start">
        <div>
          <Badge>{aboutIntro.eyebrow}</Badge>

          <h1
            id={ABOUT_TITLE_ID}
            className="mt-6 max-w-3xl text-4xl leading-[1.08] font-bold tracking-tight text-white sm:text-5xl"
          >
            {aboutIntro.titleLead}
            <span className="bg-linear-to-r from-amber-300 via-orange-400 to-orange-500 bg-clip-text text-transparent">
              {aboutIntro.titleAccent}
            </span>
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-zinc-400">{aboutIntro.lead}</p>

          <div className="mt-4 max-w-2xl space-y-3 text-base leading-7 text-zinc-400">
            {aboutIntro.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
          {aboutPillars.map((pillar) => {
            const Icon = pillar.icon

            return (
              <Card key={pillar.title} className="flex items-start gap-4">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-orange-500/25 bg-orange-500/10 text-orange-400">
                  <Icon aria-hidden="true" className="size-5" strokeWidth={1.8} />
                </span>
                <div>
                  <h2 className="text-base font-semibold text-white">{pillar.title}</h2>
                  <p className="mt-1 text-sm leading-6 text-zinc-400">{pillar.description}</p>
                </div>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
