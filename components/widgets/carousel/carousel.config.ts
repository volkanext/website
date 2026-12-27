import Analytics from '../analytics/Analytics'
import Inventory from '../inventory/Inventory'
import Landing from '../landing/Landing'
import Shop from '../shop/Shop'

export const CAROUSEL_CONFIG = {
  intervalMs: 5600,
  swipeThresholdPx: 45,
  slides: [
    { label: '1 de 4: Panel de analítica', Component: Analytics },
    { label: '2 de 4: Tienda online', Component: Shop },
    { label: '3 de 4: Gestor de inventario', Component: Inventory },
    { label: '4 de 4: Landing y reservas', Component: Landing }
  ]
} as const
