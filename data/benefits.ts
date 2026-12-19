import { Gauge, HeartHandshake, ShieldCheck, Zap, type LucideIcon } from 'lucide-react'

export type Benefit = {
  title: string
  description: string
  icon: LucideIcon
}

export const benefits: Benefit[] = [
  {
    title: 'Una solución hecha para ti',
    description:
      'Partimos de cómo trabaja tu negocio para crear herramientas que resuelven necesidades reales.',
    icon: Zap
  },
  {
    title: 'Crece a tu ritmo',
    description:
      'Construimos sobre una base flexible para que puedas sumar funciones sin empezar de cero.',
    icon: ShieldCheck
  },
  {
    title: 'Siempre sabes qué sigue',
    description:
      'Compartimos avances y próximos pasos para que tengas claridad durante todo el desarrollo.',
    icon: Gauge
  },
  {
    title: 'Contamos contigo después',
    description:
      'Seguimos a tu lado tras el lanzamiento con ajustes, mejoras y soporte para tu producto.',
    icon: HeartHandshake
  }
]
