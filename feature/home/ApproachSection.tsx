import Badge from '@/components/ui/Badge'
import { benefits } from '@/data/benefits'

export default function ApproachSection() {
  return (
    <section className="py-16 sm:py-20">
      <div className="flex justify-center">
        <Badge>La diferencia Volkanext</Badge>
      </div>

      <div className="mx-auto mt-7 max-w-3xl text-center">
        <h2 className="text-4xl leading-[1.12] font-bold tracking-tight text-white sm:text-5xl">
          Tecnología que parte de tu negocio{' '}
          <span className="bg-linear-to-r from-amber-300 via-orange-400 to-orange-500 bg-clip-text text-transparent">
            y te lleva más lejos
          </span>
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-zinc-400 sm:text-xl">
          Entendemos cómo trabajas y convertimos esa realidad en herramientas útiles, claras y
          preparadas para evolucionar contigo.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {benefits.map((benefit) => {
          const Icon = benefit.icon

          return (
            <article
              key={benefit.title}
              className="rounded-[20px] border border-white/10 bg-[#111113]/90 p-7 shadow-[inset_0_1px_0_rgba(255,255,255,0.04),0_24px_48px_-28px_rgba(0,0,0,0.85)] transition-colors hover:border-orange-500/25 sm:p-8"
            >
              <span className="grid size-12 place-items-center rounded-[12px] border border-orange-500/25 bg-orange-500/10 text-orange-400">
                <Icon aria-hidden="true" className="size-5" strokeWidth={1.8} />
              </span>
              <h3 className="mt-5 text-xl leading-tight font-bold text-white">{benefit.title}</h3>
              <p className="mt-3 max-w-md text-base leading-7 text-zinc-400">
                {benefit.description}
              </p>
            </article>
          )
        })}
      </div>
    </section>
  )
}
