import Badge from './Badge'

type PageHeaderProps = {
  eyebrow: string
  titleLead: string
  titleAccent: string
  description: string
}

export default function PageHeader({
  eyebrow,
  titleLead,
  titleAccent,
  description
}: PageHeaderProps) {
  return (
    <header className="page-head relative overflow-hidden px-0 pt-12 pb-11 text-center md:pt-18 md:pb-16.5">
      <Badge staticStyle>{eyebrow}</Badge>
      <h1
        className="page-title mx-auto mt-5 max-w-[16em] text-[clamp(32px,4.7vw,64px)] font-bold tracking-[-0.038em] text-balance md:mt-6"
        tabIndex={-1}
      >
        {titleLead.trim()} <span>{titleAccent}</span>
      </h1>
      <p className="page-sub mx-auto mt-4 max-w-[42em] text-[clamp(16px,1.2vw,18px)] leading-[1.62] text-pretty text-(--muted) md:mt-5">
        {description}
      </p>
    </header>
  )
}
