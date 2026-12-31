import type { NavItem } from '@/types/navigation'

export const mainNavigation: NavItem[] = [
  { label: 'Inicio', href: '/' },
  { label: 'Nosotros', href: '/nosotros' },
  { label: 'Servicios', href: '/servicios' },
  { label: 'Proyectos', href: '/proyectos' },
  { label: 'Contacto', href: '/contacto' }
]

export const ctaNavigation: NavItem = {
  label: 'Cotizar',
  href: '/contacto'
}
