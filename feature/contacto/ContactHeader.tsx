import Badge from '@/components/ui/Badge'
import { contactIntro } from '@/data/contact'

export default function ContactHeader() {
  return (
    <header className="page-head">
      <Badge staticStyle>{contactIntro.eyebrow}</Badge>
      <h1 className="page-title" tabIndex={-1}>
        {contactIntro.titleLead}
        <span>{contactIntro.titleAccent}</span>
      </h1>
      <p className="page-sub">{contactIntro.description}</p>
    </header>
  )
}
