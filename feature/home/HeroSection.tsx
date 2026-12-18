import Badge from '@/components/ui/Badge'
import Button from '@/components/ui/Button'
import Gard from '@/components/ui/Gard'

export default function HeroSection() {
  return (
    <section className="min-w-0">
      <Badge>Software a medida · Arequipa, Perú</Badge>
      <div className="max-w-3xl space-y-5 py-6">
        <h1 className="text-4xl leading-[1.08] font-bold tracking-tight text-zinc-900 sm:text-5xl lg:text-6xl">
          Convertimos ideas en{' '}
          <span className="bg-linear-to-r from-orange-500 via-orange-600 to-red-700 bg-clip-text text-transparent">
            software que vende.
          </span>
        </h1>

        <p className="max-w-2xl text-lg leading-relaxed text-zinc-600 sm:text-xl">
          Diseñamos y desarrollamos web apps, e-commerce y sistemas a medida, listos para escalar tu
          negocio.
        </p>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <Button href="/contacto">Cuéntanos tu idea</Button>
        <Button href="/servicios" variant="secondary">
          Ver servicios
        </Button>
      </div>
      <Gard />
    </section>
  )
}
