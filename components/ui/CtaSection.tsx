import Button from './Button'

type CtaLink = { href: string; label: string }

type CtaSectionProps = {
  title: string
  accent?: string
  description: string
  primary: CtaLink
  secondary: CtaLink
}

export default function CtaSection({
  title,
  accent,
  description,
  primary,
  secondary
}: CtaSectionProps) {
  return (
    <section className="sec cta-final relative scroll-mt-19.5 border-t border-(--line) pt-12 pb-14 text-center md:pt-19.5 md:pb-21">
      <h2 className="reveal mx-auto max-w-[18em] text-[clamp(28px,3.4vw,46px)] font-bold tracking-[-0.035em] text-balance">
        {title} {accent && <span>{accent}</span>}
      </h2>
      <p className="reveal mx-auto mt-4 max-w-[38em] text-base leading-[1.65] text-pretty text-(--muted) sm:text-[17px]">
        {description}
      </p>
      <div className="hero-actions reveal mt-7 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
        <Button href={primary.href} size="lg" showArrow>
          {primary.label}
        </Button>
        <Button href={secondary.href} variant="secondary" size="lg">
          {secondary.label}
        </Button>
      </div>
    </section>
  )
}
