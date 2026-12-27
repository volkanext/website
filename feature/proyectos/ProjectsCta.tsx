import Button from '@/components/ui/Button'

export default function ProjectsCta() {
  return (
    <section className="sec cta-final relative scroll-mt-[78px] border-t border-[var(--line)] py-[78px] pb-[84px] text-center">
      <h2 className="reveal mx-auto max-w-[18em] text-[clamp(28px,3.4vw,46px)] font-bold tracking-[-0.035em] text-balance">
        ¿Quieres algo así para tu negocio?
      </h2>
      <p className="reveal mx-auto mt-4 max-w-[38em] text-[17px] leading-[1.65] text-pretty text-[var(--muted)]">
        Cuéntanos tu idea y te decimos con sinceridad cómo la abordaríamos, cuánto costaría y cuánto
        tardaríamos.
      </p>
      <div className="hero-actions reveal mt-7 flex flex-wrap justify-center gap-[14px]">
        <Button href="/contacto" size="lg" showArrow>
          Empezar mi proyecto
        </Button>
        <Button href="/servicios" variant="secondary" size="lg">
          Ver servicios
        </Button>
      </div>
    </section>
  )
}
