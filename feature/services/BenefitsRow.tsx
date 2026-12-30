import { benefits } from '@/data/benefits'

export default function BenefitsRow() {
  return (
    <div className="reveal mt-7 grid grid-cols-1 gap-6 border-t border-dashed border-(--line-2) pt-7 md:mt-8 md:grid-cols-3 md:pt-8">
      {benefits.map((benefit) => (
        <div key={benefit.title} className="min-w-0">
          <h3 className="flex items-center gap-2.5 text-[17px]">
            <span className="shrink-0">
              <benefit.icon className="ic" strokeWidth={1.8} aria-hidden="true" />
            </span>
            {benefit.title}
          </h3>
          <p className="mt-2 text-[15px] leading-[1.6] text-pretty text-(--muted)">
            {benefit.description}
          </p>
        </div>
      ))}
    </div>
  )
}
