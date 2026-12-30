import type { Ref } from 'react'
import { SiteIcon } from '@/components/ui/SiteIcon'

type FormSuccessProps = {
  ref: Ref<HTMLDivElement>
  hidden: boolean
  nombre: string
  tipo: string
  waHref: string
  onReset: () => void
}

export default function FormSuccess({
  ref,
  hidden,
  nombre,
  tipo,
  waHref,
  onReset
}: FormSuccessProps) {
  return (
    <div
      className="success flex flex-col items-center gap-3.5 px-2 py-10 text-center sm:py-14"
      role="status"
      tabIndex={-1}
      hidden={hidden}
      ref={ref}
    >
      <span className="success-ic grid size-15 place-items-center rounded-full bg-(--brand-soft) text-(--brand-ink)">
        <SiteIcon name="check" />
      </span>
      <h3 className="text-2xl sm:text-[28px]">¡Listo!</h3>
      <p className="max-w-[30em] text-[15px] leading-[1.65] text-(--muted)">
        Gracias, {nombre.trim()}. Confirma el envío de tu consulta sobre «{tipo}» en WhatsApp. Si no
        se abrió, usa el botón.
      </p>
      <a
        className="btn btn-primary inline-flex h-11 w-full items-center justify-center gap-2.5 rounded-[10px] border border-transparent px-4.75 text-[14.5px] font-semibold no-underline sm:w-auto"
        href={waHref}
        target="_blank"
        rel="noopener noreferrer"
      >
        <SiteIcon name="whatsapp" /> Abrir WhatsApp
      </a>
      <button
        className="btn btn-glass inline-flex h-11 w-full items-center justify-center gap-2.5 rounded-[10px] border px-4.75 text-[14.5px] font-semibold sm:w-auto"
        type="button"
        onClick={onReset}
      >
        Enviar otro mensaje
      </button>
    </div>
  )
}
