import Badge from '@/components/ui/Badge'
import { contactIntro } from '@/data/contact'

export default function ContactHeader() {
  return (
    <header className="page-head relative overflow-hidden px-0 pt-[72px] pb-[66px] text-center">
      <Badge staticStyle>{contactIntro.eyebrow}</Badge>
      <h1
        className="page-title mx-auto mt-6 max-w-[16em] text-[clamp(34px,4.7vw,64px)] font-bold tracking-[-0.038em] text-balance"
        tabIndex={-1}
      >
        {contactIntro.titleLead}
        <span>{contactIntro.titleAccent}</span>
      </h1>
      <p className="page-sub mx-auto mt-5 max-w-[42em] text-[clamp(16px,1.2vw,18px)] leading-[1.62] text-pretty text-[var(--muted)]">
        {contactIntro.description}
      </p>
    </header>
  )
}
