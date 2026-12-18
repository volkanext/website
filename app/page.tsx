import InventoryPreview from '@/components/widgets/InventoryPreview'
import HeroSection from '@/feature/home/HeroSection'

export default function Home() {
  return (
    <div className="home-grid grid grid-cols-1 items-start gap-10 py-16 lg:grid-cols-2">
      <HeroSection />
      <InventoryPreview />
    </div>
  )
}
