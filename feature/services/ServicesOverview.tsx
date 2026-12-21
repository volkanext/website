import { ArrowRight } from 'lucide-react'
import Badge from '@/components/ui/Badge'
import Button from '@/components/ui/Button'
import { services } from '@/data/services'
import ServiceCard from './serviceCard'

const OVERVIEW_TITLE_ID = 'services-overview-title'

export default function ServicesOverview() {
  return (
    <section className="py-10" aria-labelledby={OVERVIEW_TITLE_ID}>
      <div className="mx-auto flex max-w-3xl flex-col items-center justify-center space-y-5 py-6 text-center">
        <Badge>LO QUE HACEMOS</Badge>
        <h1
          id={OVERVIEW_TITLE_ID}
          className="text-4xl leading-[1.08] font-bold tracking-tight text-zinc-900 sm:text-4xl lg:text-4xl"
        >
          Todo lo que tu negocio necesita{' '}
          <span className="bg-linear-to-r from-orange-500 via-orange-600 to-red-700 bg-clip-text text-transparent">
            en la web
          </span>
        </h1>
        <p className="max-w-2xl text-lg leading-relaxed text-zinc-600 sm:text-xl">
          Desde una landing que presenta tu negocio hasta un sistema completo para gestionar tu
          inventario. Tú pones la idea, nosotros el código.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {services.slice(0, 3).map((service) => (
          <ServiceCard key={service.id} service={service} />
        ))}
      </div>

      <div className="mt-4 flex justify-center">
        <Button href="/servicios" variant="secondary">
          Ver todos los servicios
          <ArrowRight aria-hidden="true" className="size-3" />
        </Button>
      </div>
    </section>
  )
}
