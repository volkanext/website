import Button from '@/components/ui/Button'

export default function AboutCta() {
  return (
    <section className="sec cta-final">
      <h2 className="reveal">¿Te gusta cómo trabajamos? Conversemos.</h2>
      <p className="reveal">
        Agenda una llamada o escríbenos por WhatsApp. La primera consulta es gratis.
      </p>
      <div className="hero-actions reveal">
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
