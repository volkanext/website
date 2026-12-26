import { memo } from 'react'
import { Shot } from '../InventoryPreview'

const MetricsCard = memo(function MetricsCard(_props: { isActive: boolean }) {
  return <Shot url="tuempresa.pe" kind="landing" />
})

export default MetricsCard
