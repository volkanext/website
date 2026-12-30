'use client'

import { type FormEvent, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { WHATSAPP, projectTypes } from '@/data/contact'

export type FieldName = 'nombre' | 'email' | 'telefono' | 'tipo' | 'mensaje'
type FormValues = Record<FieldName, string>
type FormErrors = Record<FieldName, boolean>

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const TEL_RE = /^\+?[\d\s().-]+$/

export const MESSAGE_MAX = 1000

const FIELD_IDS: Record<FieldName, string> = {
  nombre: 'f-nombre',
  email: 'f-email',
  telefono: 'f-tel',
  tipo: 'f-tipo',
  mensaje: 'f-msg'
}

const EMPTY_VALUES: FormValues = {
  nombre: '',
  email: '',
  telefono: '',
  tipo: '',
  mensaje: ''
}

const EMPTY_ERRORS: FormErrors = {
  nombre: false,
  email: false,
  telefono: false,
  tipo: false,
  mensaje: false
}

function validateField(name: FieldName, raw: string): boolean {
  const value = raw.trim()
  if (name === 'nombre') return value.length > 0
  if (name === 'email') return EMAIL_RE.test(value)
  if (name === 'telefono') {
    const digits = value.replace(/\D/g, '').length
    return !value || (TEL_RE.test(value) && digits >= 7 && digits <= 15)
  }
  if (name === 'tipo') return value.length > 0
  return value.length >= 10
}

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

function buildWaHref(values: FormValues): string {
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(buildWaMessage(values))}`
}

export function useContactForm(initialTipo = '') {
  const [values, setValues] = useState<FormValues>(() =>
    (projectTypes as readonly string[]).includes(initialTipo)
      ? { ...EMPTY_VALUES, tipo: initialTipo }
      : EMPTY_VALUES
  )
  const [errors, setErrors] = useState<FormErrors>(EMPTY_ERRORS)
  const [submitted, setSubmitted] = useState(false)
  const successRef = useRef<HTMLDivElement>(null)

  function onChange(name: FieldName, value: string) {
    setValues((current) => ({ ...current, [name]: value }))
    if (errors[name]) setErrors((current) => ({ ...current, [name]: validateField(name, value) }))
  }

  function onBlur(name: FieldName) {
    if (values[name].trim()) {
      setErrors((current) => ({ ...current, [name]: validateField(name, values[name]) }))
    }
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const nextErrors = Object.fromEntries(
      (Object.keys(values) as FieldName[]).map((name) => [name, !validateField(name, values[name])])
    ) as FormErrors
    setErrors(nextErrors)

    const firstError = (Object.keys(nextErrors) as FieldName[]).find((name) => nextErrors[name])
    if (firstError) {
      document.getElementById(FIELD_IDS[firstError])?.focus()
      return
    }

    window.open(buildWaHref(values), '_blank', 'noopener,noreferrer')
    // El panel de éxito debe estar visible antes de poder recibir el foco.
    flushSync(() => setSubmitted(true))
    successRef.current?.focus()
  }

  function onReset() {
    flushSync(() => {
      setValues(EMPTY_VALUES)
      setErrors(EMPTY_ERRORS)
      setSubmitted(false)
    })
    document.getElementById(FIELD_IDS.nombre)?.focus()
  }

  const waHref = buildWaHref(values)

  return { values, errors, submitted, successRef, waHref, onChange, onBlur, onSubmit, onReset }
}
