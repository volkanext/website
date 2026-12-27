import { SiteIcon } from '@/components/widgets/inventory-preview/InventoryPreview'
import { serviceFaqs, servicesFaqIntro } from '@/data/serviceFaqs'

export default function ServicesFaq() {
  return (
    <section className="sec relative scroll-mt-[78px] border-t border-[var(--line)] py-[78px] pb-[84px]">
      <div className="sec-head reveal mx-auto mb-11 max-w-[780px] text-center">
        <h2 className="sec-title text-[clamp(26px,3.05vw,43px)] font-bold tracking-[-0.036em] text-balance">
          {servicesFaqIntro.titleLead}
          <span>{servicesFaqIntro.titleAccent}</span>
        </h2>
      </div>
      <div className="faq reveal">
        {serviceFaqs.map((faq, index) => (
          <details key={faq.question} name="faq-serv" open={index === 0}>
            <summary>
              {faq.question}
              <span className="pm">
                <SiteIcon name="plus" />
              </span>
            </summary>
            <p>{faq.answer}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
