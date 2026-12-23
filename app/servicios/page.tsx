import type { Metadata } from 'next'
import { services } from '@/data/services'
import ServiceCard from '@/feature/services/ServiceCard'
import ServiceHeader from '@/feature/services/ServiceHeader'
import ServicesCta from '@/feature/services/ServicesCta'
import ServicesFaq from '@/feature/services/ServicesFaq'
import TechStackSection from '@/feature/services/TechStackSection'

export const metadata: Metadata = {
  title: 'Servicios — Volkanext',
  description:
    'Desarrollo web a medida, landing pages, e-commerce, gestores de inventario, mantenimiento e integraciones. Stack moderno y cotización clara.'
}

export default function page() {
  return (
    <article className="flex flex-1 flex-col pb-10">
      <ServiceHeader />
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => (
          <ServiceCard key={service.id} service={service} />
        ))}
      </div>
      <TechStackSection />
      <ServicesFaq />
      <ServicesCta />
    </article>
  )
}
