import { SiteIcon } from '@/components/widgets/inventory-preview/InventoryPreview'
import { serviceFaqs, servicesFaqIntro } from '@/data/serviceFaqs'

export default function ServicesFaq() {
  return (
    <section className="sec">
      <div className="sec-head reveal">
        <h2 className="sec-title">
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
