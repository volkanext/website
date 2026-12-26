import Button from '@/components/ui/Button'

export default function ProjectsCta() {
  return (
    <section className="sec cta-final">
      <h2 className="reveal">¿Quieres algo así para tu negocio?</h2>
      <p className="reveal">
        Cuéntanos tu idea y te decimos con sinceridad cómo la abordaríamos, cuánto costaría y cuánto
        tardaríamos.
      </p>
      <div className="hero-actions reveal">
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
