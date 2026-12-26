import { memo } from 'react'
import { Shot } from '../InventoryPreview'

const InventoryCard = memo(function InventoryCard(_props: { isActive: boolean }) {
  return <Shot url="almacen.tuempresa.pe" kind="inventario" />
})

export default InventoryCard
