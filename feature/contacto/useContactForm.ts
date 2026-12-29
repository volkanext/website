'use client'

import { useSearchParams } from 'next/navigation'
import { type FormEvent, useRef, useState } from 'react'
import { WHATSAPP, projectTypes } from '@/data/contact'

export type FieldName = 'nombre' | 'email' | 'telefono' | 'tipo' | 'mensaje'
type FormValues = Record<FieldName, string>
type FormErrors = Record<FieldName, boolean>

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const TEL_RE = /^[+\d][\d\s().-]{6,}$/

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
  if (name === 'telefono') return !value || TEL_RE.test(value)
  if (name === 'tipo') return value.length > 0
  return value.length >= 10
}

export function useContactForm() {
  const searchParams = useSearchParams()
  const [values, setValues] = useState<FormValues>(() => {
    const tipo = searchParams.get('tipo')
    return tipo && (projectTypes as readonly string[]).includes(tipo)
      ? { ...EMPTY_VALUES, tipo }
      : EMPTY_VALUES
  })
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
      document
        .getElementById(
          `f-${firstError === 'mensaje' ? 'msg' : firstError === 'telefono' ? 'tel' : firstError}`
        )
        ?.focus()
      return
    }
    setSubmitted(true)
    successRef.current?.focus()
  }

  function onReset() {
    setValues(EMPTY_VALUES)
    setErrors(EMPTY_ERRORS)
    setSubmitted(false)
    document.getElementById('f-nombre')?.focus()
  }

  const waMessage = `Hola Volkanext, soy ${values.nombre.trim()}. Me interesa: ${values.tipo}. ${values.mensaje.trim()}`
  const waHref = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(waMessage)}`

  return { values, errors, submitted, successRef, waHref, onChange, onBlur, onSubmit, onReset }
}
