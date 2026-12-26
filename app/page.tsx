import InventoryPreview from '@/components/widgets/inventory-preview/InventoryPreview'
import ApproachSection from '@/feature/home/ApproachSection'
import HeroSection from '@/feature/home/HeroSection'
import ServicesOverview from '@/feature/services/ServicesOverview'

export default function Home() {
  return (
    <article>
      <section className="hero">
        <div className="hero-glow" aria-hidden="true" />
        <HeroSection />
        <InventoryPreview />
      </section>
      <ServicesOverview />
      <ApproachSection />
    </article>
  )
}
