export type InventoryItem = {
  name: string
  stock: string
  status: string
  tone: 'ok' | 'warn' | 'bad'
  thumbnailTone: 'zinc' | 'orange' | 'red'
}

export type InventoryMetric = {
  label: string
  value: string
}

export const inventoryItems = [
  {
    name: 'Taladro percutor 850W',
    stock: '24 u. · Ferretería',
    status: 'Disponible',
    tone: 'ok',
    thumbnailTone: 'orange'
  },
  {
    name: 'Set de llaves 24 pzs',
    stock: '8 u. · Ferretería',
    status: 'Bajo mínimo',
    tone: 'warn',
    thumbnailTone: 'zinc'
  },
  {
    name: 'Pintura látex 1 gal',
    stock: '0 u. · Pinturas',
    status: 'Agotado',
    tone: 'bad',
    thumbnailTone: 'red'
  }
] as const satisfies readonly InventoryItem[]

export const metrics = [
  { label: 'Conversión', value: '4.8%' },
  { label: 'Carga móvil', value: '1.9s' },
  { label: 'Puntaje móvil', value: '98/100' },
  { label: 'Reservas / mes', value: '+128' }
] as const satisfies readonly InventoryMetric[]
