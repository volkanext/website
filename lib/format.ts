import type { ProjectStatus } from '@/types/project'

const MONTHS = [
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

export const PROJECT_STATUS_LABEL: Record<ProjectStatus, string> = {
  desplegado: 'Desplegado',
  'en-desarrollo': 'En desarrollo'
}

/** "2026-11" → "Noviembre 2026" */
export function formatProjectDate(fecha: string): string {
  const [year, month] = fecha.split('-')
  return `${MONTHS[Number(month) - 1]} ${year}`
}

/** Quita el prefijo +51 de un teléfono peruano. */
export function stripCountryCode(phone: string): string {
  return phone.replace(/^\+?51\s*/, '')
}

/** Deja hasta 9 dígitos agrupados de 3 en 3: "987 654 321". */
export function formatPeruvianPhone(raw: string): string {
  const digits = stripCountryCode(raw).replace(/\D/g, '').slice(0, 9)
  return digits.replace(/(\d{3})(?=\d)/g, '$1 ').trim()
}
