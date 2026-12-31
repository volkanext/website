import type { LucideIcon } from 'lucide-react'

export type ContactInfoItem = {
  id: string
  label: string
  value: string
  href?: string
  icon: LucideIcon
}

export type FieldName = 'nombre' | 'email' | 'telefono' | 'tipo' | 'mensaje'
export type FormValues = Record<FieldName, string>
export type FormErrors = Record<FieldName, boolean>
