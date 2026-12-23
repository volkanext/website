import Button from '@/components/ui/Button'

export default function AboutCta() {
  return (
    <section className="rounded-[20px] border border-white/10 bg-[#111113] bg-linear-to-b from-orange-500/[0.07] to-transparent p-7 shadow-[inset_0_1px_0_rgba(255,255,255,0.04),0_24px_48px_-28px_rgba(0,0,0,0.85)]">
      <h2 className="mx-auto max-w-3xl text-3xl leading-tight font-bold tracking-tight text-white sm:text-4xl">
        ¿Te gusta cómo trabajamos? <span className="text-orange-400">Conversemos.</span>
      </h2>
      <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-zinc-400">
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
