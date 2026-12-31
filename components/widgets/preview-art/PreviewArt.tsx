import type { LucideIcon } from 'lucide-react'
import type { ComponentType } from 'react'
import type { PreviewKind } from '@/types/service'
import ApiPreview from './ApiPreview'
import InventoryPreview from './InventoryPreview'
import LandingPreview from './LandingPreview'
import PanelPreview from './PanelPreview'
import StorePreview from './StorePreview'
import SupportPreview from './SupportPreview'

const PREVIEWS = {
  tienda: StorePreview,
  landing: LandingPreview,
  inventario: InventoryPreview,
  panel: PanelPreview,
  soporte: SupportPreview,
  api: ApiPreview
} satisfies Record<PreviewKind, ComponentType<{ icon?: LucideIcon }>>

export function PreviewArt({ kind, icon }: { kind: PreviewKind; icon?: LucideIcon }) {
  const Preview = PREVIEWS[kind]
  return <Preview icon={icon} />
}
