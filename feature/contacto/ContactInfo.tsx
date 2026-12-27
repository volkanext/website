import { SiteIcon } from '@/components/widgets/InventoryPreview'
import { contactFree, contactInfo } from '@/data/contact'

const ICON_NAMES: Record<string, string> = {
  correo: 'mail',
  whatsapp: 'whatsapp',
  ubicacion: 'pin',
  horario: 'clock'
}

export default function ContactInfo() {
  return (
    <div className="reveal">
      <ul className="contact-list grid">
        {contactInfo.map((item) => (
          <li
            key={item.id}
            className="flex items-start gap-3.5 border-b border-dashed border-(--line-2) py-4 first:pt-1 sm:items-center sm:gap-4 sm:py-4.75"
          >
            <div className="mt-0.5 shrink-0 sm:mt-0">
              <SiteIcon name={ICON_NAMES[item.id] ?? 'mail'} />
            </div>
            <div className="min-w-0">
              <b className="block text-sm font-medium text-(--muted)">{item.label}</b>
              <span className="text-[15.5px] font-medium wrap-anywhere text-(--fg) sm:text-[16.5px]">
                {item.value}
              </span>
            </div>
          </li>
        ))}
      </ul>
      <p className="contact-free mt-6 text-[15px] leading-[1.6] text-pretty text-(--muted) sm:mt-6.5">
        <b className="mb-1 block text-base font-semibold text-(--fg) sm:text-[16.5px]">
          {contactFree.title}
        </b>
        {contactFree.description}
      </p>
    </div>
  )
}
