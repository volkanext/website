import type { FormValues } from '@/types/contact'

function buildWaMessage({ nombre, email, telefono, tipo, mensaje }: FormValues): string {
  return [
    `Hola Volkanext, soy ${nombre.trim()}.`,
    `Me interesa: ${tipo}.`,
    mensaje.trim(),
    `Correo: ${email.trim()}`,
    telefono.trim() && `Teléfono: ${telefono.trim()}`
  ]
    .filter(Boolean)
    .join('\n')
}

export function buildWaHref(phone: string, values: FormValues): string {
  return `https://wa.me/${phone}?text=${encodeURIComponent(buildWaMessage(values))}`
}
