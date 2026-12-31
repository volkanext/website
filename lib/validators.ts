import type { FieldName } from '@/types/contact'

export const MESSAGE_MIN = 10
export const MESSAGE_MAX = 1000

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
/** "51" + celular de 9 dígitos que empieza en 9 (ej. 51987654321). */
const PERU_MOBILE_RE = /^519\d{8}$/

/** Devuelve `true` si el valor del campo es válido. El teléfono es opcional. */
export function validateField(name: FieldName, raw: string): boolean {
  const value = raw.trim()

  switch (name) {
    case 'nombre':
    case 'tipo':
      return value.length > 0
    case 'email':
      return EMAIL_RE.test(value)
    case 'telefono':
      return !value || PERU_MOBILE_RE.test(value.replace(/\D/g, ''))
    case 'mensaje':
      return value.length >= MESSAGE_MIN
  }
}
