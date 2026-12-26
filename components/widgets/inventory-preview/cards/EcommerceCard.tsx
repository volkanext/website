import { memo } from 'react'
import { Shot } from '../InventoryPreview'

const EcommerceCard = memo(function EcommerceCard({ isActive }: { isActive: boolean }) {
  return <Shot url={isActive ? 'tienda.tuempresa.pe' : ''} kind="tienda" />
})

export default EcommerceCard
