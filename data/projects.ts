import {
  Boxes,
  CalendarCheck,
  ChartNoAxesCombined,
  Coffee,
  ShoppingCart,
  UtensilsCrossed,
  type LucideIcon
} from 'lucide-react'

export type ProjectCategory = 'landing' | 'ecommerce' | 'webapp' | 'gestion'

export type ProjectPreview = 'tienda' | 'landing' | 'inventario' | 'reservas' | 'panel' | 'menu'

export interface Project {
  id: string
  category: ProjectCategory
  type: string
  title: string
  description: string
  stack: string[]
  result: string
  icon: LucideIcon
  fecha: string
  preview: ProjectPreview
  url: string
  imagen?: string
}

export const projectsIntro = {
  eyebrow: 'Proyectos',
  titleLead: 'Ideas convertidas',
  titleAccent: 'en producto.',
  description:
    'Un recorrido por soluciones digitales para negocios: qué construimos, cuándo y con qué tecnologías.'
} as const

export const projects: Project[] = [
  {
    id: 'ccip',
    category: 'landing',
    type: 'Landing page',
    title: 'Corporación Contratistas y Proveedores',
    description:
      'Portal institucional enfocado en posicionamiento corporativo y captación de contratistas o proveedores para el abastecimiento de redes a nivel nacional.',
    stack: ['Nuxt.js', 'Tailwindcss', 'SEO'],
    result: 'Mayor visibilidad corporativa',
    icon: ChartNoAxesCombined,
    fecha: '2026-11',
    preview: 'landing',
    url: 'volkanext.com'
  },
  {
    id: 'tunika',
    category: 'landing',
    type: 'Landing page',
    title: 'Tunika',
    description:
      'Sitio corporativo optimizado para la exposición de marca y presentación del catálogo exclusivo de vestuarios de graduación en alquiler.',
    stack: ['React', 'Tailwindcss'],
    result: 'Catálogo digital con reserva directa por WhatsApp',
    icon: ShoppingCart,
    fecha: '2026-10',
    preview: 'tienda',
    url: 'ferreteria-andes.pe'
  },
  {
    id: 'cafe-volcan',
    category: 'landing',
    type: 'Landing page',
    title: 'Café Volcán',
    description:
      'Presencia digital para una cafetería de especialidad, con carta, galería y reservas directas por WhatsApp.',
    stack: ['Next.js', 'Tailwind CSS', 'SEO'],
    result: '+40% en reservas en 2 meses',
    icon: Coffee,
    fecha: '2026-07',
    preview: 'landing',
    url: 'cafevolcan.pe'
  },
  {
    id: 'almacen-pro',
    category: 'gestion',
    type: 'Gestión de inventario',
    title: 'Almacén Pro',
    description:
      'Control de entradas, salidas, alertas de stock y reportes para mantener varios almacenes sincronizados.',
    stack: ['React', 'Express', 'PostgreSQL'],
    result: '60% menos tiempo en conteos',
    icon: Boxes,
    fecha: '2025-11',
    preview: 'inventario',
    url: 'almacenpro.app'
  },
  {
    id: 'ruta-sur-tours',
    category: 'webapp',
    type: 'Web app de reservas',
    title: 'Ruta Sur Tours',
    description:
      'Plataforma de reservas con calendario de disponibilidad, pagos y confirmaciones automáticas para tours.',
    stack: ['Next.js', 'Node.js', 'MongoDB'],
    result: 'Reservas 100% en línea',
    icon: CalendarCheck,
    fecha: '2025-05',
    preview: 'reservas',
    url: 'rutasur.pe'
  },
  {
    id: 'panel-ventas-360',
    category: 'webapp',
    type: 'Dashboard',
    title: 'Panel Ventas 360',
    description:
      'Dashboard con métricas por sucursal, seguimiento de metas mensuales y exportación de reportes.',
    stack: ['React', 'Express', 'Chart.js'],
    result: 'Decisiones basadas en datos',
    icon: ChartNoAxesCombined,
    fecha: '2024-10',
    preview: 'panel',
    url: 'ventas360.app'
  },
  {
    id: 'sabor-local',
    category: 'landing',
    type: 'Menú digital',
    title: 'Sabor Local',
    description:
      'Menú digital administrable con pedidos directos por WhatsApp y actualización rápida de platos.',
    stack: ['Next.js', 'Tailwind CSS', 'WhatsApp API'],
    result: 'Pedidos sin comisiones',
    icon: UtensilsCrossed,
    fecha: '2024-04',
    preview: 'menu',
    url: 'saborlocal.pe'
  }
]

export const MONTHS = [
  'Enero',
  'Febrero',
  'Marzo',
  'Abril',
  'Mayo',
  'Junio',
  'Julio',
  'Agosto',
  'Septiembre',
  'Octubre',
  'Noviembre',
  'Diciembre'
] as const

export const sortedProjects = [...projects].sort((a, b) => b.fecha.localeCompare(a.fecha))
