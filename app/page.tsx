import InventoryPreview from '@/components/widgets/inventory-preview/InventoryPreview'
import ApproachSection from '@/feature/home/ApproachSection'
import HeroSection from '@/feature/home/HeroSection'
import ServicesOverview from '@/feature/services/ServicesOverview'

export default function Home() {
  return (
    <article className="flex flex-1 flex-col justify-between">
      <div className="grid min-h-[clamp(32rem,calc(100svh-4rem),48rem)] grid-cols-1 items-center gap-10 py-16 md:grid-cols-2 md:gap-8">
        <HeroSection />
        <InventoryPreview />
      </div>
      <ServicesOverview />
      <ApproachSection />
    </article>
  )
}
