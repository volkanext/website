import { ChevronDown } from 'lucide-react'
import Badge from '@/components/ui/Badge'
import { serviceFaqs, servicesFaqIntro } from '@/data/serviceFaqs'

const FAQ_TITLE_ID = 'services-faq-title'

export default function ServicesFaq() {
  return (
    <section className="py-10" aria-labelledby={FAQ_TITLE_ID}>
      <div className="mx-auto max-w-3xl text-center">
        <Badge>{servicesFaqIntro.eyebrow}</Badge>
        <h2
          id={FAQ_TITLE_ID}
          className="mt-5 text-3xl leading-tight font-bold tracking-tight text-zinc-900 sm:text-4xl"
        >
          {servicesFaqIntro.titleLead}
          <span className="bg-linear-to-r from-orange-500 via-orange-600 to-red-700 bg-clip-text text-transparent">
            {servicesFaqIntro.titleAccent}
          </span>
        </h2>
      </div>

      <div className="mx-auto mt-10 grid max-w-3xl gap-4">
        {serviceFaqs.map((faq) => (
          <details
            key={faq.question}
            className="group rounded-[20px] border border-zinc-200 bg-white px-6 py-5 shadow-[0_1px_3px_rgba(24,24,27,0.06)]"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-semibold text-zinc-900 [&::-webkit-details-marker]:hidden">
              {faq.question}
              <ChevronDown
                aria-hidden="true"
                className="size-5 shrink-0 text-orange-600 transition-transform group-open:rotate-180"
              />
            </summary>
            <p className="mt-4 text-sm leading-6 text-zinc-600">{faq.answer}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
