'use client'

import { useSearchParams } from 'next/navigation'
import { type FormEvent, useRef, useState } from 'react'
import Card from '@/components/ui/Card'
import { SiteIcon } from '@/components/widgets/inventory-preview/InventoryPreview'
import { WHATSAPP, projectTypes } from '@/data/contact'

type FieldName = 'nombre' | 'email' | 'telefono' | 'tipo' | 'mensaje'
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

export default function ContactForm() {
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

  return (
    <Card className="form-card reveal p-[30px]">
      <form onSubmit={onSubmit} noValidate hidden={submitted}>
        <div className="form-row grid gap-x-[18px] md:grid-cols-2">
          <div
            className={
              errors.nombre ? 'field invalid mb-[18px] min-w-0' : 'field mb-[18px] min-w-0'
            }
          >
            <label htmlFor="f-nombre" className="mb-2 block text-[14.5px] font-semibold">
              Nombre *
            </label>
            <input
              id="f-nombre"
              name="nombre"
              type="text"
              placeholder="Tu nombre"
              autoComplete="name"
              required
              aria-invalid={errors.nombre}
              value={values.nombre}
              onChange={(event) => onChange('nombre', event.target.value)}
              onBlur={() => onBlur('nombre')}
            />
            <span className="err">Escribe tu nombre.</span>
          </div>
          <div
            className={errors.email ? 'field invalid mb-[18px] min-w-0' : 'field mb-[18px] min-w-0'}
          >
            <label htmlFor="f-email" className="mb-2 block text-[14.5px] font-semibold">
              Correo *
            </label>
            <input
              id="f-email"
              name="email"
              type="email"
              placeholder="tucorreo@ejemplo.com"
              autoComplete="email"
              required
              aria-invalid={errors.email}
              value={values.email}
              onChange={(event) => onChange('email', event.target.value)}
              onBlur={() => onBlur('email')}
            />
            <span className="err">Ingresa un correo válido.</span>
          </div>
        </div>

        <div className="form-row grid gap-x-[18px] md:grid-cols-2">
          <div
            className={
              errors.telefono ? 'field invalid mb-[18px] min-w-0' : 'field mb-[18px] min-w-0'
            }
          >
            <label htmlFor="f-tel" className="mb-2 block text-[14.5px] font-semibold">
              Teléfono o WhatsApp
            </label>
            <input
              id="f-tel"
              name="telefono"
              type="tel"
              placeholder="+51 999 999 999"
              autoComplete="tel"
              aria-invalid={errors.telefono}
              value={values.telefono}
              onChange={(event) => onChange('telefono', event.target.value)}
              onBlur={() => onBlur('telefono')}
            />
            <span className="err">Revisa el número.</span>
          </div>
          <div
            className={errors.tipo ? 'field invalid mb-[18px] min-w-0' : 'field mb-[18px] min-w-0'}
          >
            <label htmlFor="f-tipo" className="mb-2 block text-[14.5px] font-semibold">
              Tipo de proyecto *
            </label>
            <select
              id="f-tipo"
              name="tipo"
              required
              aria-invalid={errors.tipo}
              value={values.tipo}
              onChange={(event) => onChange('tipo', event.target.value)}
              onBlur={() => onBlur('tipo')}
            >
              <option value="" disabled>
                Selecciona una opción
              </option>
              {projectTypes.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
            <span className="err">Elige el tipo de proyecto.</span>
          </div>
        </div>

        <div
          className={errors.mensaje ? 'field invalid mb-[18px] min-w-0' : 'field mb-[18px] min-w-0'}
        >
          <label htmlFor="f-msg" className="mb-2 block text-[14.5px] font-semibold">
            Cuéntanos sobre tu proyecto *
          </label>
          <textarea
            id="f-msg"
            name="mensaje"
            rows={5}
            placeholder="¿Qué necesitas? ¿Tienes referencias, plazos o presupuesto en mente?"
            required
            aria-invalid={errors.mensaje}
            value={values.mensaje}
            onChange={(event) => onChange('mensaje', event.target.value)}
            onBlur={() => onBlur('mensaje')}
          />
          <span className="err">Escribe al menos un par de líneas (10 caracteres).</span>
        </div>

        <button
          className="btn btn-primary btn-lg btn-block mt-1 inline-flex h-[54px] w-full items-center justify-center gap-[13px] rounded-xl border border-transparent px-7 text-[17.5px] font-semibold"
          type="submit"
        >
          Enviar mensaje <SiteIcon name="arrow" />
        </button>
        <p className="fine mt-3.5 text-center text-[13.5px] text-[var(--muted-2)]">
          Al enviar aceptas que te contactemos por correo o WhatsApp sobre tu consulta.
        </p>
      </form>

      <div
        className="success flex flex-col items-center gap-3.5 px-2 py-14 text-center"
        role="status"
        tabIndex={-1}
        hidden={!submitted}
        ref={successRef}
      >
        <span className="success-ic grid h-[60px] w-[60px] place-items-center rounded-full bg-[var(--brand-soft)] text-[var(--brand-ink)]">
          <SiteIcon name="check" />
        </span>
        <h3 className="text-[28px]">¡Listo!</h3>
        <p className="max-w-[30em] text-[15px] leading-[1.65] text-[var(--muted)]">
          Gracias, {values.nombre.trim()}. Para terminar, envíanos tu consulta sobre «{values.tipo}»
          por WhatsApp.
        </p>
        <a
          className="btn btn-primary inline-flex h-11 items-center justify-center gap-2.5 rounded-[10px] border border-transparent px-[19px] text-[14.5px] font-semibold no-underline"
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
        >
          <SiteIcon name="whatsapp" /> Continuar en WhatsApp
        </a>
        <button
          className="btn btn-glass inline-flex h-11 items-center justify-center gap-2.5 rounded-[10px] border px-[19px] text-[14.5px] font-semibold"
          type="button"
          onClick={onReset}
        >
          Enviar otro mensaje
        </button>
      </div>
    </Card>
  )
}
