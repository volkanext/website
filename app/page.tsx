import InventoryPreview from '@/components/widgets/inventory-preview/InventoryPreview'
import HeroSection from '@/feature/home/HeroSection'
import ServicesOverview from '@/feature/services/ServicesOverview'

export default function Home() {
  return (
    <article>
      <div className="home-grid grid min-h-[calc(100svh-4rem)] grid-cols-1 items-center gap-10 py-16 md:grid-cols-2 md:gap-8">
        <HeroSection />
        <InventoryPreview />
      </div>
      <ServicesOverview />
    </article>
  )
}
