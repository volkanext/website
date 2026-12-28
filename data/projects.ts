import { ChartNoAxesCombined, ShoppingCart, type LucideIcon } from 'lucide-react'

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
