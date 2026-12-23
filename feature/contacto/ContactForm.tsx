import { ArrowRight } from 'lucide-react'
import Card from '@/components/ui/Card'
import { projectTypes } from '@/data/contact'

const fieldClasses =
  'mt-2 w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-zinc-100 placeholder:text-zinc-500 focus:border-orange-400/60 focus:ring-2 focus:ring-orange-500/20 focus:outline-none'

const labelClasses = 'text-sm font-semibold text-zinc-200'

function RequiredMark() {
  return <span className="text-orange-400">*</span>
}

export default function ContactForm() {
  return (
    <Card className="flex h-full flex-col p-6 sm:p-8">
      <form aria-label="Formulario de contacto" className="flex flex-1 flex-col">
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="f-nombre" className={labelClasses}>
              Nombre <RequiredMark />
            </label>
            <input
              id="f-nombre"
              name="nombre"
              type="text"
              placeholder="Tu nombre"
              autoComplete="name"
              required
              className={fieldClasses}
            />
          </div>

          <div>
            <label htmlFor="f-email" className={labelClasses}>
              Correo <RequiredMark />
            </label>
            <input
              id="f-email"
              name="email"
              type="email"
              placeholder="tucorreo@ejemplo.com"
              autoComplete="email"
              required
              className={fieldClasses}
            />
          </div>

          <div>
            <label htmlFor="f-tel" className={labelClasses}>
              Teléfono / WhatsApp
            </label>
            <input
              id="f-tel"
              name="telefono"
              type="tel"
              placeholder="+51 999 999 999"
              autoComplete="tel"
              className={fieldClasses}
            />
          </div>

          <div>
            <label htmlFor="f-tipo" className={labelClasses}>
              Tipo de proyecto <RequiredMark />
            </label>
            <select
              id="f-tipo"
              name="tipo"
              required
              defaultValue=""
              className={`${fieldClasses} [&>option]:bg-[#141416]`}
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
          </div>
        </div>

        <div className="mt-5 flex flex-1 flex-col">
          <label htmlFor="f-msg" className={labelClasses}>
            Cuéntanos sobre tu proyecto <RequiredMark />
          </label>
          <textarea
            id="f-msg"
            name="mensaje"
            rows={5}
            placeholder="¿Qué necesitas? ¿Tienes referencias, plazos o un presupuesto en mente?"
            required
            className={`${fieldClasses} min-h-[130px] flex-1 resize-none`}
          />
        </div>

        <button
          type="button"
          className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-orange-400/30 bg-linear-to-r from-orange-500 to-orange-600 px-4 py-3 text-base font-semibold text-white shadow-[0_8px_24px_rgba(249,115,22,0.32)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(249,115,22,0.45)]"
        >
          Enviar mensaje
          <ArrowRight aria-hidden="true" className="size-5" />
        </button>

        <p className="mt-3 text-center text-xs leading-5 text-zinc-500">
          Al enviar aceptas que te contactemos por correo o WhatsApp sobre tu consulta.
        </p>
      </form>
    </Card>
  )
}
