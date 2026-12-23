import Card from '@/components/ui/Card'
import { contactInfo } from '@/data/contact'

export default function ContactInfo() {
  return (
    <div className="space-y-4" aria-label="Datos de contacto">
      {contactInfo.map((item) => {
        const Icon = item.icon

        return (
          <Card
            key={item.id}
            className={`flex items-start gap-4 ${item.highlighted ? 'border-dashed bg-transparent' : ''}`}
          >
            <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-orange-500/25 bg-orange-500/10 text-orange-400">
              <Icon aria-hidden="true" className="size-5" strokeWidth={1.8} />
            </span>
            <div>
              <h2 className="text-sm font-semibold text-white">{item.label}</h2>
              {item.href ? (
                <a
                  href={item.href}
                  className="mt-1 block text-sm leading-6 text-zinc-400 underline-offset-4 hover:text-orange-300 hover:underline"
                >
                  {item.value}
                </a>
              ) : (
                <p className="mt-1 text-sm leading-6 text-zinc-400">{item.value}</p>
              )}
            </div>
          </Card>
        )
      })}
    </div>
  )
}
