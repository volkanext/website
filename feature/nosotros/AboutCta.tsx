import Button from '@/components/ui/Button'

export default function AboutCta() {
  return (
    <section className="rounded-[20px] border border-zinc-200 bg-white p-7 shadow-[0_1px_3px_rgba(24,24,27,0.06)] transition-shadow hover:shadow-md">
      <h2 className="mx-auto max-w-3xl text-3xl leading-tight font-bold tracking-tight sm:text-4xl">
        ¿Te gusta cómo trabajamos? <span className="text-orange-600">Conversemos.</span>
      </h2>
      <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-zinc-500">
        Agenda una llamada o escríbenos por WhatsApp. La primera consulta siempre es gratis.
      </p>

      <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <Button href="/contacto">Hablemos de tu proyecto</Button>
        <Button href="/proyectos" variant="secondary">
          Ver proyectos
        </Button>
      </div>
    </section>
  )
}
