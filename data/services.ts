import {
  AppWindow,
  Rocket,
  ShoppingCart,
  Package,
  Wrench,
  Plug,
  type LucideIcon
} from 'lucide-react'

export interface Service {
  id: string
  number: string
  icon: LucideIcon
  title: string
  description: string
  features: string[]
  ctaText: string
  ctaHref: string
}

export const servicesIntro = {
  eyebrow: 'Servicios',
  titleLead: 'Soluciones digitales',
  titleAccent: 'hechas a tu medida',
  description:
    'Todo lo que ofrecemos, en un solo lugar. Si tu idea no encaja en ninguna categoría, escríbenos igual: nos gustan los retos'
} as const

export const services: Service[] = [
  {
    id: 'web-apps-a-medida',
    number: '01',
    icon: AppWindow,
    title: 'Web apps a medida',
    description:
      'Sistemas construidos desde cero para tu operación: paneles, portales de clientes, reservas, facturación o cualquier flujo que necesites.',
    features: [
      'Next.js, React y Express',
      'Bases de datos PostgreSQL / MongoDB',
      'Autenticación y roles de usuario',
      'Despliegue en la nube'
    ],
    ctaText: 'Cotizar',
    ctaHref: '/contacto'
  },
  {
    id: 'landing-pages',
    number: '02',
    icon: Rocket,
    title: 'Landing pages',
    description:
      'Páginas de una sola vista, rápidas y persuasivas, pensadas para presentar tu negocio y generar contactos o ventas.',
    features: [
      'Diseño 100% a medida',
      'SEO técnico y metadatos',
      'Formulario y botón de WhatsApp',
      'Hosting y dominio configurados'
    ],
    ctaText: 'Cotizar',
    ctaHref: '/contacto'
  },
  {
    id: 'e-commerce',
    number: '03',
    icon: ShoppingCart,
    title: 'E-commerce',
    description:
      'Tiendas online completas: catálogo, carrito, pagos y seguimiento de pedidos, listas para crecer contigo.',
    features: [
      'Pasarelas de pago (tarjeta, Yape/PLIN)',
      'Gestión de catálogo y stock',
      'Cupones y promociones',
      'Panel de pedidos y clientes'
    ],
    ctaText: 'Cotizar',
    ctaHref: '/contacto'
  },
  {
    id: 'gestores-de-inventario',
    number: '04',
    icon: Package,
    title: 'Gestores de inventario',
    description:
      'Controla entradas, salidas, stock mínimo y proveedores desde un panel simple de usar, incluso desde el celular.',
    features: [
      'Entradas / salidas y kardex',
      'Alertas de stock mínimo',
      'Reportes de productos y movimientos',
      'Multiusuario con permisos'
    ],
    ctaText: 'Cotizar',
    ctaHref: '/contacto'
  },
  {
    id: 'mantenimiento-y-soporte',
    number: '05',
    icon: Wrench,
    title: 'Mantenimiento & soporte',
    description:
      'Tu web o sistema siempre actualizado, seguro y funcionando al 100%. Nos encargamos de que no te preocupes.',
    features: [
      'Monitoreo y backups',
      'Actualizaciones de seguridad',
      'Mejoras y ajustes continuos',
      'Soporte prioritario por WhatsApp'
    ],
    ctaText: 'Cotizar',
    ctaHref: '/contacto'
  },
  {
    id: 'integraciones-y-apis',
    number: '06',
    icon: Plug,
    title: 'Integraciones & APIs',
    description:
      'Conectamos tus herramientas: pasarelas de pago, WhatsApp, correo, ERP, SUNAT, mapas o cualquier servicio con API.',
    features: [
      'APIs REST documentadas',
      'Webhooks y automatizaciones',
      'Integración con servicios de pago',
      'Migración de datos'
    ],
    ctaText: 'Cotizar',
    ctaHref: '/contacto'
  }
]
