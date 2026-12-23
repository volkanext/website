import Button from '@/components/ui/Button'
import { servicesCta } from '@/data/serviceFaqs'

export default function ServicesCta() {
  return (
    <section className="rounded-[20px] border border-zinc-200 bg-white p-7 text-center shadow-[0_1px_3px_rgba(24,24,27,0.06)] transition-shadow hover:shadow-md">
      <h2 className="mx-auto max-w-3xl text-3xl leading-tight font-bold tracking-tight sm:text-4xl">
        {servicesCta.titleLead}
        <span className="text-orange-700">{servicesCta.titleAccent}</span>
      </h2>
      <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-zinc-500">
        {servicesCta.description}
      </p>

      <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <Button href={servicesCta.primaryHref}>{servicesCta.primaryLabel}</Button>
        <Button href={servicesCta.secondaryHref} variant="secondary">
          {servicesCta.secondaryLabel}
        </Button>
      </div>
    </section>
  )
}
