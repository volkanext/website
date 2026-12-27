import { SiteIcon } from '@/components/widgets/inventory-preview/InventoryPreview'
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
            className="flex items-center gap-4 border-b border-dashed border-[var(--line-2)] py-[19px] first:pt-1"
          >
            <SiteIcon name={ICON_NAMES[item.id] ?? 'mail'} />
            <div>
              <b className="block text-[14px] font-medium text-[var(--muted)]">{item.label}</b>
              <span className="text-[16.5px] font-medium [overflow-wrap:anywhere] text-[var(--fg)]">
                {item.value}
              </span>
            </div>
          </li>
        ))}
      </ul>
      <p className="contact-free mt-[26px] text-[15px] leading-[1.6] text-[var(--muted)]">
        <b className="block text-[16.5px] font-semibold text-[var(--fg)]">{contactFree.title}</b>{' '}
        {contactFree.description}
      </p>
    </div>
  )
}
