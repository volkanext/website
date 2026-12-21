import Button from '@/components/ui/Button'

export default function ProjectsCta() {
  return (
    <section className="rounded-[20px] border border-zinc-200 bg-white p-7 text-center shadow-[0_1px_3px_rgba(24,24,27,0.06)] transition-shadow hover:shadow-md">
      <h2 className="mx-auto max-w-3xl text-3xl leading-tight font-bold tracking-tight sm:text-4xl">
        ¿Quieres algo así <span className="text-orange-700">para tu negocio?</span>
      </h2>
      <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-zinc-500">
        Cuéntanos tu idea y te decimos con sinceridad cómo la abordaríamos, cuánto costaría y cuánto
        tardaríamos.
      </p>

      <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <Button href="/contacto">Empezar mi proyecto</Button>
        <Button href="/servicios" variant="secondary">
          Ver servicios
        </Button>
      </div>
    </section>
  )
}
