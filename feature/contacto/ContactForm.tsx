'use client'

import Card from '@/components/ui/Card'
import { SiteIcon } from '@/components/ui/SiteIcon'
import { projectTypes } from '@/data/contact'
import FormSuccess from './FormSuccess'
import { useContactForm } from './useContactForm'

export default function ContactForm() {
  const { values, errors, submitted, successRef, waHref, onChange, onBlur, onSubmit, onReset } =
    useContactForm()

  return (
    <Card className="reveal p-5 sm:p-7.5">
      <form onSubmit={onSubmit} noValidate hidden={submitted}>
        <div className="form-row grid grid-cols-1 gap-x-4.5 sm:grid-cols-2">
          <div className={errors.nombre ? 'field invalid mb-4.5 min-w-0' : 'field mb-4.5 min-w-0'}>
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
          <div className={errors.email ? 'field invalid mb-4.5 min-w-0' : 'field mb-4.5 min-w-0'}>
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

        <div className="form-row grid grid-cols-1 gap-x-4.5 sm:grid-cols-2">
          <div
            className={errors.telefono ? 'field invalid mb-4.5 min-w-0' : 'field mb-4.5 min-w-0'}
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
          <div className={errors.tipo ? 'field invalid mb-4.5 min-w-0' : 'field mb-4.5 min-w-0'}>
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

        <div className={errors.mensaje ? 'field invalid mb-4.5 min-w-0' : 'field mb-4.5 min-w-0'}>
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
          className="btn btn-primary btn-lg mt-1 inline-flex h-13 w-full items-center justify-center gap-3 rounded-xl border border-transparent px-5 text-base font-semibold sm:h-13.5 sm:gap-3.25 sm:px-7 sm:text-[17.5px]"
          type="submit"
        >
          Enviar mensaje <SiteIcon name="arrow" />
        </button>
        <p className="mt-3.5 text-center text-[13.5px] text-(--muted-2)">
          Al enviar aceptas que te contactemos por correo o WhatsApp sobre tu consulta.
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
