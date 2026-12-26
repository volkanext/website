import { SiteIcon } from '@/components/widgets/inventory-preview/InventoryPreview'
import { contactFaqIntro, contactFaqs } from '@/data/contact'

export default function ContactFaq() {
  return (
    <section className="sec">
      <div className="sec-head reveal">
        <h2 className="sec-title">
          {contactFaqIntro.titleLead}
          <span>{contactFaqIntro.titleAccent}</span>
        </h2>
      </div>
      <div className="faq reveal">
        {contactFaqs.map((faq, index) => (
          <details key={faq.question} name="faq-cont" open={index === 0}>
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
