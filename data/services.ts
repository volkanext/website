import { AppWindow, Rocket, ShoppingCart, Boxes, Plug, Wrench, type LucideIcon } from 'lucide-react'
import type { PreviewKind } from '@/components/widgets/preview-art/PreviewArt'

export interface Service {
  id: string
  icon: LucideIcon
  title: string
  shortDescription: string
  lead: string
  features: string[]
  ctaText: string
  ctaType: string
  delivery: string
  preview: PreviewKind
  url: string
}

export const servicesIntro = {
  eyebrow: 'Servicios',
  titleLead: 'Soluciones digitales hechas',
  titleAccent: 'a la medida de tu negocio.',
  description:
    'Todo lo que ofrecemos, en un solo lugar. Si tu idea no encaja en ninguna categoría, escríbenos igual: nos gustan los retos.'
} as const

export const services: Service[] = [
  {
    id: 'web-apps',
    icon: AppWindow,
    title: 'Web apps a medida',
    shortDescription: 'Paneles, portales de clientes y flujos propios de tu operación.',
    lead: 'Sistemas construidos desde cero para tu operación: paneles, portales de clientes, reservas o facturación.',
    features: [
      'Next.js, React y Express',
      'PostgreSQL o MongoDB',
      'Autenticación y roles',
      'Despliegue en la nube'
    ],
    ctaText: 'Cotizar este servicio',
    ctaType: 'Aplicación web a medida',
    delivery: '4–8 semanas',
    preview: 'panel',
    url: 'panel.tuempresa.pe'
  },
  {
    id: 'e-commerce',
    icon: ShoppingCart,
    title: 'E-commerce',
    shortDescription: 'Catálogo, carrito, Yape/PLIN, tarjeta y seguimiento de pedidos.',
    lead: 'Tiendas online completas: catálogo, carrito, pagos y seguimiento de pedidos, listas para crecer contigo.',
    features: [
      'Tarjeta, Yape y PLIN',
      'Gestión de catálogo y stock',
      'Cupones y promociones',
      'Panel de pedidos y clientes'
    ],
    ctaText: 'Cotizar este servicio',
    ctaType: 'E-commerce / tienda online',
    delivery: '4–8 semanas',
    preview: 'tienda',
    url: 'tienda.tuempresa.pe'
  },
  {
    id: 'inventario',
    icon: Boxes,
    title: 'Gestores de inventario',
    shortDescription: 'Entradas, salidas, stock mínimo y proveedores desde el celular.',
    lead: 'Controla entradas, salidas, stock mínimo y proveedores desde un panel simple, incluso desde el celular.',
    features: [
      'Entradas, salidas y kardex',
      'Alertas de stock mínimo',
      'Reportes de movimientos',
      'Multiusuario con permisos'
    ],
    ctaText: 'Cotizar este servicio',
    ctaType: 'Gestor de inventario',
    delivery: '4–8 semanas',
    preview: 'inventario',
    url: 'almacen.tuempresa.pe'
  },
  {
    id: 'landing',
    icon: Rocket,
    title: 'Landing pages',
    shortDescription: 'Rápidas, con SEO técnico y pensadas para generar contactos.',
    lead: 'Páginas rápidas y persuasivas, pensadas para presentar tu negocio y generar contactos o ventas.',
    features: [
      'Diseño 100% a medida',
      'SEO técnico y metadatos',
      'Formulario y WhatsApp',
      'Hosting y dominio configurados'
    ],
    ctaText: 'Cotizar este servicio',
    ctaType: 'Landing page',
    delivery: '1–2 semanas',
    preview: 'landing',
    url: 'tuempresa.pe'
  },
  {
    id: 'integraciones',
    icon: Plug,
    title: 'Integraciones y APIs',
    shortDescription: 'Pagos, WhatsApp, correo, SUNAT, mapas y cualquier API.',
    lead: 'Conectamos tus herramientas: pasarelas de pago, WhatsApp, correo, ERP, SUNAT, mapas o cualquier API.',
    features: [
      'APIs REST documentadas',
      'Webhooks y automatizaciones',
      'Servicios de pago',
      'Migración de datos'
    ],
    ctaText: 'Cotizar este servicio',
    ctaType: 'Otro',
    delivery: 'Según alcance',
    preview: 'api',
    url: 'api.tuempresa.pe'
  },
  {
    id: 'soporte',
    icon: Wrench,
    title: 'Mantenimiento y soporte',
    shortDescription: 'Tu web o sistema siempre actualizado, seguro y funcionando.',
    lead: 'Tu web o sistema siempre actualizado, seguro y funcionando. Nos encargamos de que no te preocupes.',
    features: [
      'Monitoreo y backups',
      'Actualizaciones de seguridad',
      'Mejoras y ajustes continuos',
      'Soporte prioritario por WhatsApp'
    ],
    ctaText: 'Cotizar este servicio',
    ctaType: 'Mantenimiento / soporte',
    delivery: 'Mensual',
    preview: 'soporte',
    url: 'estado.tuempresa.pe'
  }
]

export const modalities = [
  {
    name: 'Proyecto cerrado',
    sub: 'Para landing pages y webs de presentación.',
    price: 'Precio fijo',
    detail: 'Entrega típica: 1–2 semanas',
    features: [
      'Diseño 100% a medida',
      'SEO técnico y metadatos',
      'Formulario y botón de WhatsApp',
      'Hosting y dominio configurados'
    ],
    cta: 'Cotizar landing',
    ctaType: 'Landing page',
    featured: false
  },
  {
    name: 'Desarrollo por sprints',
    sub: 'Para e-commerce, inventario y aplicaciones web.',
    price: 'Por hitos',
    detail: '4–8 semanas según funciones',
    features: [
      'Demo cada semana',
      'Anticipo y pagos por avance',
      'Código fuente y documentación tuyos',
      'Integración de pagos y APIs'
    ],
    cta: 'Cotizar mi sistema',
    ctaType: 'Aplicación web a medida',
    featured: true
  },
  {
    name: 'Soporte continuo',
    sub: 'Para mantener y mejorar lo que ya está en línea.',
    price: 'Mensual',
    detail: 'Ajustes, mejoras y monitoreo',
    features: [
      'Monitoreo y backups',
      'Actualizaciones de seguridad',
      'Mejoras y ajustes continuos',
      'Soporte prioritario por WhatsApp'
    ],
    cta: 'Cotizar soporte',
    ctaType: 'Mantenimiento / soporte',
    featured: false
  }
] as const
