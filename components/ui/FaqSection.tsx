import { SiteIcon } from './SiteIcon'
import type { FaqItem } from '@/types/content'

type FaqSectionProps = {
  titleLead: string
  titleAccent: string
  /** Agrupa los <details> para que solo quede uno abierto. */
  group: string
  items: readonly FaqItem[]
}

export default function FaqSection({ titleLead, titleAccent, group, items }: FaqSectionProps) {
  return (
    <section className="sec relative scroll-mt-19.5 border-t border-(--line) pt-12 pb-14 md:pt-19.5 md:pb-21">
      <div className="sec-head reveal mx-auto mb-8 max-w-195 text-center md:mb-11">
        <h2 className="sec-title text-[clamp(26px,3.05vw,43px)] font-bold tracking-[-0.036em] text-balance">
          {titleLead.trim()} <span>{titleAccent}</span>
        </h2>
      </div>
      <div className="faq reveal mx-auto w-full">
        {items.map((faq, index) => (
          <details key={faq.question} name={group} open={index === 0}>
            <summary className="cursor-pointer gap-3">
              {faq.question}
              <span className="pm shrink-0">
                <SiteIcon name="plus" />
              </span>
            </summary>
            <div className="faq-body">
              <p className="text-pretty">{faq.answer}</p>
            </div>
          </details>
        ))}
      </div>
    </section>
  )
}
