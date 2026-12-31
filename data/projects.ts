export type ProjectStatus = 'desplegado' | 'en-desarrollo'

export interface Project {
  id: string
  type: string
  title: string
  description: string
  stack: string[]
  result: string
  fecha: string
  url: string
  imagen?: string
  estado: ProjectStatus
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
    type: 'Landing page',
    title: 'Corporación Contratistas y Proveedores',
    description:
      'Portal institucional enfocado en posicionamiento corporativo y captación de contratistas o proveedores para el abastecimiento de redes a nivel nacional.',
    stack: ['Nuxt.js', 'Tailwindcss', 'SEO'],
    result: 'Mayor visibilidad corporativa',
    fecha: '2026-11',
    url: 'volkanext.com',
    estado: 'en-desarrollo'
  },
  {
    id: 'tunika',
    type: 'Landing page',
    title: 'Tunika',
    description:
      'Sitio corporativo optimizado para la exposición de marca y presentación del catálogo exclusivo de vestuarios de graduación en alquiler.',
    stack: ['React', 'Tailwindcss'],
    result: 'Catálogo digital con reserva directa por WhatsApp',
    fecha: '2026-10',
    url: 'ferreteria-andes.pe',
    estado: 'en-desarrollo'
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

export const projectsCta = {
  title: '¿Quieres algo así para tu negocio?',
  description:
    'Cuéntanos tu idea y te decimos con sinceridad cómo la abordaríamos, cuánto costaría y cuánto tardaríamos.',
  primary: { href: '/contacto', label: 'Empezar mi proyecto' },
  secondary: { href: '/servicios', label: 'Ver servicios' }
} as const
