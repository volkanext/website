import Link from 'next/link'
import { ArrowRight, Check } from 'lucide-react'
import { services } from '@/data/services'
import Button from '@/components/ui/Button'

export default function ServiceCard() {
  return (
    <section className="mx-auto w-full">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {services.slice(0, 3).map((service) => {
          const Icon = service.icon

          return (
            <article
              key={service.id}
              className="relative flex h-full min-h-[375px] flex-col rounded-[20px] border border-zinc-200 bg-white p-7 shadow-[0_1px_3px_rgba(24,24,27,0.06)] transition-shadow hover:shadow-md"
            >
              <span className="absolute top-6 right-6 font-mono text-xl font-semibold text-zinc-400">
                {service.number}
              </span>

              <span className="mb-4 grid size-13 place-items-center rounded-[13px] bg-linear-to-br from-orange-500 to-red-600 text-white shadow-[0_4px_10px_rgba(249,115,22,0.2)]">
                <Icon aria-hidden="true" className="size-5" strokeWidth={1.8} />
              </span>

              <h2 className="text-lg leading-tight font-semibold text-zinc-900">{service.title}</h2>
              <p className="mt-2 text-base leading-6 text-zinc-600">{service.description}</p>

              <ul className="mt-5 space-y-2.5">
                {service.features.slice(0, 3).map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2 text-sm leading-5 text-zinc-700"
                  >
                    <Check
                      aria-hidden="true"
                      className="mt-0.5 size-4 shrink-0 text-orange-600"
                      strokeWidth={2}
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <Link
                href={service.ctaHref}
                className="mt-auto inline-flex w-fit items-center gap-1.5 pt-6 text-sm font-semibold text-orange-700 transition-colors hover:text-orange-800"
              >
                {service.ctaText}
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
            </article>
          )
        })}
      </div>

      <div className="mt-4 flex justify-center">
        <Button href="/servicios" variant="secondary">
          Ver todos los servicios
          <ArrowRight aria-hidden="true" className="size-3" />
        </Button>
      </div>
    </section>
  )
}
