import { contactFree, contactInfo } from '@/data/contact'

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
              <item.icon className="ic" strokeWidth={1.8} aria-hidden="true" />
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
      <p className="mt-6 text-[15px] leading-[1.6] text-pretty text-(--muted) sm:mt-6.5">
        <b className="mb-1 block text-base font-semibold text-(--fg) sm:text-[16.5px]">
          {contactFree.title}
        </b>
        {contactFree.description}
      </p>
    </div>
  )
}
