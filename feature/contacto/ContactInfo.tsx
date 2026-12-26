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
      <ul className="contact-list">
        {contactInfo.map((item) => (
          <li key={item.id}>
            <SiteIcon name={ICON_NAMES[item.id] ?? 'mail'} />
            <div>
              <b>{item.label}</b>
              <span>{item.value}</span>
            </div>
          </li>
        ))}
      </ul>
      <p className="contact-free">
        <b>{contactFree.title}</b> {contactFree.description}
      </p>
    </div>
  )
}
