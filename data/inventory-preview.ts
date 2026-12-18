export type InventoryItem = {
  name: string
  stock: string
  status: string
  tone: 'ok' | 'warn'
  thumbnailTone: 'zinc' | 'orange' | 'red'
}

export type InventoryMetric = {
  label: string
  value: string
}

export const inventoryItems = [
  {
    name: 'Polo básico',
    stock: '84 unidades',
    status: 'En stock',
    tone: 'ok',
    thumbnailTone: 'zinc'
  },
  {
    name: 'Casaca Andina',
    stock: '6 unidades',
    status: 'Stock bajo',
    tone: 'warn',
    thumbnailTone: 'orange'
  },
  {
    name: 'Zapatilla urbana',
    stock: '52 unidades',
    status: 'En stock',
    tone: 'ok',
    thumbnailTone: 'red'
  }
] as const satisfies readonly InventoryItem[]

export const metrics = [
  { label: 'LCP', value: '1.1s' },
  { label: 'CLS', value: '0.01' },
  { label: 'SEO', value: '100' },
  { label: 'Lighthouse', value: '98' }
] as const satisfies readonly InventoryMetric[]
