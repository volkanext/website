import Button from '@/components/ui/Button'

export default function ProjectsCta() {
  return (
    <section className="my-10 rounded-[24px] bg-linear-to-r from-orange-500 via-orange-600 to-red-700 px-6 py-12 text-center text-white shadow-lg sm:px-10">
      <h2 className="mx-auto max-w-3xl text-3xl leading-tight font-bold tracking-tight sm:text-4xl">
        ¿Quieres algo así <span className="text-orange-100">para tu negocio?</span>
      </h2>
      <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-white/85">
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
