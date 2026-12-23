import Badge from '@/components/ui/Badge'
import { servicesIntro } from '@/data/services'

const SERVICES_TITLE_ID = 'services-title'

export default function ServiceHeader() {
  return (
    <section className="max-w-3xl py-16 sm:py-20" aria-labelledby={SERVICES_TITLE_ID}>
      <Badge>{servicesIntro.eyebrow}</Badge>
      <h1
        id={SERVICES_TITLE_ID}
        className="mt-6 text-4xl leading-[1.08] font-bold tracking-tight text-zinc-900 sm:text-5xl"
      >
        {servicesIntro.titleLead}
        <span className="bg-linear-to-r from-orange-500 via-orange-600 to-red-700 bg-clip-text text-transparent">
          {' '}
          {servicesIntro.titleAccent}
        </span>
      </h1>
      <p className="mt-5 text-lg leading-relaxed text-zinc-600">{servicesIntro.description}</p>
    </section>
  )
}
