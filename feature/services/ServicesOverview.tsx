import Badge from '@/components/ui/Badge'
import ServiceCard from './ServiceCard'

export default function ServicesOverview() {
  return (
    <div className="py-10">
      <div className="mx-auto flex max-w-3xl flex-col items-center justify-center space-y-5 py-6 text-center">
        <Badge>LO QUE HACEMOS</Badge>
        <h1 className="text-4xl leading-[1.08] font-bold tracking-tight text-zinc-900 sm:text-4xl lg:text-4xl">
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
      <ServiceCard />
    </div>
  )
}
