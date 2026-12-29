import CtaSection from '@/components/ui/CtaSection'
import RecentProjects from './RecentProjects'
import StatsSection from './StatsSection'
import TechStrip from './TechStrip'

export default function ApproachSection() {
  return (
    <>
      <TechStrip />
      <RecentProjects />
      <StatsSection />
      <CtaSection
        title="Construyamos el software que tu negocio merece."
        description="Cuéntanos qué necesitas y recibe una propuesta con alcance, tiempos y precio. Sin compromiso."
        primary={{ href: '/contacto', label: 'Cotizar mi proyecto' }}
        secondary={{ href: '/nosotros', label: 'Conocer al equipo' }}
      />
    </>
  )
}
