'use client'

import { type FormEvent, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { WHATSAPP, projectTypes } from '@/data/contact'
import { validateField } from '@/lib/validators'
import { buildWaHref } from '@/lib/whatsapp'
import type { FieldName, FormErrors, FormValues } from '@/types/contact'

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
    if (errors[name]) {
      setErrors((current) => ({ ...current, [name]: !validateField(name, value) }))
    }
  }

  function onBlur(name: FieldName) {
    if (values[name].trim()) {
      setErrors((current) => ({ ...current, [name]: !validateField(name, values[name]) }))
    } else {
      setErrors((current) => ({ ...current, [name]: false }))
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

    window.open(buildWaHref(WHATSAPP, values), '_blank', 'noopener,noreferrer')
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

  const waHref = buildWaHref(WHATSAPP, values)

  return { values, errors, submitted, successRef, waHref, onChange, onBlur, onSubmit, onReset }
}
