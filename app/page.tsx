import InventoryPreview from '@/components/widgets/inventory-preview/InventoryPreview'
import HeroSection from '@/feature/home/HeroSection'

export default function Home() {
  return (
    <div className="home-grid grid grid-cols-1 items-start gap-10 py-16 md:grid-cols-2 md:gap-8">
      <HeroSection />
      <InventoryPreview />
    </div>
  )
}
