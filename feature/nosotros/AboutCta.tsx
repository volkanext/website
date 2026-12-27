import Button from '@/components/ui/Button'

export default function AboutCta() {
  return (
    <section className="sec cta-final relative scroll-mt-[78px] border-t border-[var(--line)] py-[78px] pb-[84px] text-center">
      <h2 className="reveal mx-auto max-w-[18em] text-[clamp(28px,3.4vw,46px)] font-bold tracking-[-0.035em] text-balance">
        ¿Te gusta cómo trabajamos? Conversemos.
      </h2>
      <p className="reveal mx-auto mt-4 max-w-[38em] text-[17px] leading-[1.65] text-pretty text-[var(--muted)]">
        Agenda una llamada o escríbenos por WhatsApp. La primera consulta es gratis.
      </p>
      <div className="hero-actions reveal mt-7 flex flex-wrap justify-center gap-[14px]">
        <Button href="/contacto" size="lg" showArrow>
          Hablemos de tu proyecto
        </Button>
        <Button href="/proyectos" variant="secondary" size="lg">
          Ver proyectos
        </Button>
      </div>
    </section>
  )
}
