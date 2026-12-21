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

export type ProjectFilter = {
  id: ProjectCategory | 'all'
  label: string
}

export interface Project {
  id: string
  category: ProjectCategory
  type: string
  title: string
  description: string
  stack: string[]
  result: string
  icon: LucideIcon
}

export const projectsIntro = {
  eyebrow: 'Proyectos',
  titleLead: 'Lo que hemos ',
  titleAccent: 'construido',
  description:
    'Una muestra de lo que podemos hacer por tu negocio: tiendas online, sistemas de gestión, landings y aplicaciones web.'
} as const

export const projectFilters: ProjectFilter[] = [
  { id: 'all', label: 'Todos' },
  { id: 'landing', label: 'Landing pages' },
  { id: 'ecommerce', label: 'E-commerce' },
  { id: 'webapp', label: 'Web apps' },
  { id: 'gestion', label: 'Inventario' }
]

export const projects: Project[] = [
  {
    id: 'ferreteria-andes',
    category: 'ecommerce',
    type: 'E-commerce',
    title: 'Ferretería Andes',
    description:
      'Tienda online completa con catálogo de más de 300 productos, carrito, pagos con tarjeta y Yape, y panel de pedidos.',
    stack: ['Next.js', 'Express', 'PostgreSQL', 'Mercado Pago'],
    result: 'Ventas online activas 24/7',
    icon: ShoppingCart
  },
  {
    id: 'cafe-volcan',
    category: 'landing',
    type: 'Landing page',
    title: 'Café Volcán',
    description:
      'Landing page para una cafetería de especialidad: presentación, carta digital, galería y reservas por WhatsApp.',
    stack: ['Next.js', 'Tailwind CSS', 'SEO'],
    result: '+40% en reservas en 2 meses',
    icon: Coffee
  },
  {
    id: 'almacen-pro',
    category: 'gestion',
    type: 'Gestor de inventario',
    title: 'Almacén Pro',
    description:
      'Sistema de control de inventario con entradas, salidas, alertas de stock mínimo y reportes para 3 almacenes.',
    stack: ['React', 'Express', 'PostgreSQL'],
    result: '60% menos tiempo en conteos',
    icon: Boxes
  },
  {
    id: 'ruta-sur-tours',
    category: 'webapp',
    type: 'Web app',
    title: 'Ruta Sur Tours',
    description:
      'Plataforma de reservas para una agencia de turismo: disponibilidad en calendario, pagos y confirmación automática.',
    stack: ['Next.js', 'Node.js', 'MongoDB'],
    result: 'Reservas 100% en línea',
    icon: CalendarCheck
  },
  {
    id: 'panel-ventas-360',
    category: 'webapp',
    type: 'Web app',
    title: 'Panel Ventas 360',
    description:
      'Dashboard de ventas en tiempo real con métricas por sucursal, metas mensuales y exportación de reportes.',
    stack: ['React', 'Express', 'Chart.js'],
    result: 'Decisiones basadas en datos',
    icon: ChartNoAxesCombined
  },
  {
    id: 'sabor-local',
    category: 'landing',
    type: 'Landing page',
    title: 'Sabor Local',
    description:
      'Menú digital con pedidos por WhatsApp y actualización de platos desde un panel administrable.',
    stack: ['Next.js', 'Tailwind CSS', 'WhatsApp API'],
    result: 'Pedidos sin comisiones',
    icon: UtensilsCrossed
  }
]
