import Badge from '@/components/ui/Badge'
import { contactIntro } from '@/data/contact'

const CONTACT_TITLE_ID = 'contact-title'

export default function ContactHeader() {
  return (
    <section className="max-w-3xl py-16 sm:py-20" aria-labelledby={CONTACT_TITLE_ID}>
      <Badge>{contactIntro.eyebrow}</Badge>

      <h1
        id={CONTACT_TITLE_ID}
        className="mt-6 text-4xl leading-[1.08] font-bold tracking-tight text-zinc-900 sm:text-5xl"
      >
        {contactIntro.titleLead}
        <span className="bg-linear-to-r from-orange-500 via-orange-600 to-red-700 bg-clip-text text-transparent">
          {contactIntro.titleAccent}
        </span>
      </h1>

      <p className="mt-5 text-lg leading-relaxed text-zinc-600">{contactIntro.description}</p>
    </section>
  )
}
