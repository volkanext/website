'use client'

import Card from '@/components/ui/Card'
import { SiteIcon } from '@/components/ui/SiteIcon'
import { projectTypes } from '@/data/contact'
import FormSuccess from './FormSuccess'
import { MESSAGE_MAX, useContactForm } from './useContactForm'

function formatPeruvianPhone(raw: string): string {
  // Quita el +51 si lo pegan y deja solo hasta 9 dígitos
  const digits = raw
    .replace(/^\+?51\s*/, '')
    .replace(/\D/g, '')
    .slice(0, 9)
  // Agrupa visualmente en bloques de 3: "987 654 321"
  return digits.replace(/(\d{3})(?=\d)/g, '$1 ').trim()
}

export default function ContactForm({ initialTipo = '' }: { initialTipo?: string }) {
  const { values, errors, submitted, successRef, waHref, onChange, onBlur, onSubmit, onReset } =
    useContactForm(initialTipo)

  const localPhone = values.telefono.replace(/^\+?51\s*/, '')

  const handlePhoneChange = (rawValue: string) => {
    const formatted = formatPeruvianPhone(rawValue)
    onChange('telefono', formatted ? `+51 ${formatted}` : '')
  }

  return (
    <Card className="reveal p-5 sm:p-7.5">
      <form onSubmit={onSubmit} noValidate hidden={submitted}>
        <div className="form-row grid grid-cols-1 gap-x-4.5 sm:grid-cols-2">
          <div className={errors.nombre ? 'field invalid mb-4.5 min-w-0' : 'field mb-4.5 min-w-0'}>
            <label htmlFor="f-nombre" className="mb-2 block text-[14.5px] font-semibold">
              Nombre
            </label>
            <input
              id="f-nombre"
              name="nombre"
              type="text"
              placeholder="Tu nombre"
              maxLength={80}
              autoCapitalize="words"
              enterKeyHint="next"
              autoComplete="name"
              required
              aria-invalid={errors.nombre}
              aria-describedby={errors.nombre ? 'e-nombre' : undefined}
              value={values.nombre}
              onChange={(event) => onChange('nombre', event.target.value)}
              onBlur={() => onBlur('nombre')}
            />
            <span className="err" id="e-nombre">
              Escribe tu nombre.
            </span>
          </div>
          <div className={errors.email ? 'field invalid mb-4.5 min-w-0' : 'field mb-4.5 min-w-0'}>
            <label htmlFor="f-email" className="mb-2 block text-[14.5px] font-semibold">
              Correo
            </label>
            <input
              id="f-email"
              name="email"
              type="email"
              placeholder="tucorreo@ejemplo.com"
              maxLength={254}
              inputMode="email"
              autoCapitalize="none"
              spellCheck={false}
              enterKeyHint="next"
              autoComplete="email"
              required
              aria-invalid={errors.email}
              aria-describedby={errors.email ? 'e-email' : undefined}
              value={values.email}
              onChange={(event) => onChange('email', event.target.value)}
              onBlur={() => onBlur('email')}
            />
            <span className="err" id="e-email">
              Ingresa un correo válido.
            </span>
          </div>
        </div>

        <div className="form-row grid grid-cols-1 gap-x-4.5 sm:grid-cols-2">
          <div
            className={errors.telefono ? 'field invalid mb-4.5 min-w-0' : 'field mb-4.5 min-w-0'}
          >
            <label htmlFor="f-tel" className="mb-2 block text-[14.5px] font-semibold">
              Teléfono o WhatsApp
            </label>
            <div className="relative flex items-center">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-3.5 flex items-center gap-1.5 border-r border-(--line) pr-2.5 text-sm font-medium text-(--muted) select-none"
              >
                PE +51
              </span>
              <input
                id="f-tel"
                name="telefono"
                type="tel"
                placeholder="999 999 999"
                maxLength={11}
                inputMode="tel"
                enterKeyHint="next"
                autoComplete="tel-national"
                className="pl-21!"
                aria-invalid={errors.telefono}
                aria-describedby={errors.telefono ? 'e-tel' : undefined}
                value={localPhone}
                onChange={(event) => handlePhoneChange(event.target.value)}
                onBlur={() => onBlur('telefono')}
              />
            </div>
            <span className="err" id="e-tel">
              Ingresa un celular válido de 9 dígitos.
            </span>
          </div>
          <div className={errors.tipo ? 'field invalid mb-4.5 min-w-0' : 'field mb-4.5 min-w-0'}>
            <label htmlFor="f-tipo" className="mb-2 block text-[14.5px] font-semibold">
              Tipo de proyecto
            </label>
            <select
              id="f-tipo"
              name="tipo"
              required
              aria-invalid={errors.tipo}
              aria-describedby={errors.tipo ? 'e-tipo' : undefined}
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
            <span className="err" id="e-tipo">
              Elige el tipo de proyecto.
            </span>
          </div>
        </div>

        <div className={errors.mensaje ? 'field invalid mb-4.5 min-w-0' : 'field mb-4.5 min-w-0'}>
          <label htmlFor="f-msg" className="mb-2 block text-[14.5px] font-semibold">
            Cuéntanos sobre tu proyecto *
          </label>
          <textarea
            id="f-msg"
            name="mensaje"
            rows={5}
            maxLength={MESSAGE_MAX}
            placeholder="¿Qué necesitas? ¿Tienes referencias, plazos o presupuesto en mente?"
            required
            aria-invalid={errors.mensaje}
            aria-describedby={errors.mensaje ? 'e-msg' : undefined}
            value={values.mensaje}
            onChange={(event) => onChange('mensaje', event.target.value)}
            onBlur={() => onBlur('mensaje')}
          />
          <span className="mt-1.5 block text-right text-[12.5px] text-(--muted-2) tabular-nums">
            {values.mensaje.length}/{MESSAGE_MAX}
          </span>
          <span className="err" id="e-msg">
            Escribe al menos un par de líneas (10 caracteres).
          </span>
        </div>

        <button
          className="btn btn-primary btn-lg mt-1 inline-flex h-13 w-full items-center justify-center gap-3 rounded-xl border border-transparent px-5 text-base font-semibold sm:h-13.5 sm:gap-3.25 sm:px-7 sm:text-[17.5px]"
          type="submit"
        >
          Enviar por WhatsApp <SiteIcon name="arrow" />
        </button>
        <p className="mt-3.5 text-center text-[13.5px] text-(--muted-2)">
          Se abrirá WhatsApp con tu mensaje listo. Al enviarlo aceptas que te contactemos sobre tu
          consulta.
        </p>
      </form>

      <FormSuccess
        ref={successRef}
        hidden={!submitted}
        nombre={values.nombre}
        tipo={values.tipo}
        waHref={waHref}
        onReset={onReset}
      />
    </Card>
  )
}
