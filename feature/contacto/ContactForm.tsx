import { ArrowRight } from 'lucide-react'
import Card from '@/components/ui/Card'
import { projectTypes } from '@/data/contact'

const fieldClasses =
  'mt-2 w-full rounded-xl border border-zinc-200 bg-white px-4 py-3 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-orange-400 focus:ring-2 focus:ring-orange-100 focus:outline-none'

function RequiredMark() {
  return <span className="text-orange-600">*</span>
}

export default function ContactForm() {
  return (
    <Card className="p-6 sm:p-8">
      <form aria-label="Formulario de contacto">
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="f-nombre" className="text-sm font-semibold text-zinc-800">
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
            <label htmlFor="f-email" className="text-sm font-semibold text-zinc-800">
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
            <label htmlFor="f-tel" className="text-sm font-semibold text-zinc-800">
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
            <label htmlFor="f-tipo" className="text-sm font-semibold text-zinc-800">
              Tipo de proyecto <RequiredMark />
            </label>
            <select id="f-tipo" name="tipo" required defaultValue="" className={fieldClasses}>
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

        <div className="mt-5">
          <label htmlFor="f-msg" className="text-sm font-semibold text-zinc-800">
            Cuéntanos sobre tu proyecto <RequiredMark />
          </label>
          <textarea
            id="f-msg"
            name="mensaje"
            rows={5}
            placeholder="¿Qué necesitas? ¿Tienes referencias, plazos o un presupuesto en mente?"
            required
            className={`${fieldClasses} resize-y`}
          />
        </div>

        <button
          type="button"
          className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-linear-to-r from-orange-500 to-red-600 px-4 py-3 text-base font-semibold text-white shadow-[0_8px_20px_rgba(249,115,22,0.28)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(249,115,22,0.38)]"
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
