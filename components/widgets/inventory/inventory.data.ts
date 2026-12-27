export const INV_ROWS = [
  {
    name: 'Taladro percutor 850W',
    category: 'Ferretería',
    sku: '#1042',
    stock: '24',
    status: 'Disponible',
    tone: 'ok'
  },
  {
    name: 'Set de llaves 24 pzs',
    category: 'Ferretería',
    sku: '#1041',
    stock: '8',
    status: 'Bajo mínimo',
    tone: 'warn'
  },
  {
    name: 'Pintura látex 1 gal',
    category: 'Pinturas',
    sku: '#1040',
    stock: '0',
    status: 'Agotado',
    tone: 'bad'
  },
  {
    name: 'Disco corte 4½"',
    category: 'Consumibles',
    sku: '#1039',
    stock: '132',
    status: 'Disponible',
    tone: 'ok'
  },
  {
    name: 'Cable THW 12 AWG',
    category: 'Eléctrico',
    sku: '#1038',
    stock: '56',
    status: 'Disponible',
    tone: 'ok'
  }
] as const

export const INV_BARS = [42, 58, 36, 70, 52, 84, 64, 92, 48, 76, 60, 88] as const
export const INV_ALERTS = [
  ['bad', 'Pintura látex 1 gal', '0 u.'],
  ['warn', 'Set de llaves 24 pzs', '8 u.'],
  ['warn', 'Brocha 4" profesional', '11 u.'],
  ['warn', 'Cable THW 14 AWG', '14 u.']
] as const
