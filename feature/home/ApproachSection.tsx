import Badge from '@/components/ui/Badge'
import { benefits } from '@/data/benefits'

export default function ApproachSection() {
  return (
    <section className="py-16 sm:py-20">
      <div className="flex justify-center">
        <Badge>La diferencia Volkanext</Badge>
      </div>

      <div className="mx-auto mt-7 max-w-3xl text-center">
        <h2 className="text-4xl leading-[1.12] font-bold tracking-tight text-zinc-900 sm:text-5xl">
          Tecnología que parte de tu negocio{' '}
          <span className="bg-linear-to-r from-orange-500 via-orange-600 to-red-700 bg-clip-text text-transparent">
            y te lleva más lejos
          </span>
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-zinc-600 sm:text-xl">
          Entendemos cómo trabajas y convertimos esa realidad en herramientas útiles, claras y
          preparadas para evolucionar contigo.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-4 gap-5 sm:grid-cols-2">
        {benefits.map((benefit) => {
          const Icon = benefit.icon

          return (
            <article
              key={benefit.title}
              className="rounded-[20px] border border-zinc-200 bg-white p-7 shadow-[0_1px_3px_rgba(24,24,27,0.06)] transition-shadow hover:shadow-md sm:p-8"
            >
              <span className="grid size-12 place-items-center rounded-[12px] border border-zinc-200 bg-white text-orange-600 shadow-[0_2px_5px_rgba(24,24,27,0.05)]">
                <Icon aria-hidden="true" className="size-5" strokeWidth={1.8} />
              </span>
              <h3 className="mt-5 text-xl leading-tight font-bold text-zinc-900">
                {benefit.title}
              </h3>
              <p className="mt-3 max-w-md text-base leading-7 text-zinc-600">
                {benefit.description}
              </p>
            </article>
          )
        })}
      </div>
    </section>
  )
}
