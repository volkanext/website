import Badge from '@/components/ui/Badge'
import { servicesIntro } from '@/data/services'

export default function ServiceHeader() {
  return (
    <header className="page-head">
      <Badge staticStyle>{servicesIntro.eyebrow}</Badge>
      <h1 className="page-title" tabIndex={-1}>
        {servicesIntro.titleLead} <span>{servicesIntro.titleAccent}</span>
      </h1>
      <p className="page-sub">{servicesIntro.description}</p>
    </header>
  )
}
