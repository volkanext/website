import { processSteps } from '@/data/about'

export default function WorkProcess() {
  return (
    <section className="relative scroll-mt-19.5 border-t border-(--line) pt-12 pb-14 md:pt-19.5 md:pb-21">
      <div className="reveal mx-auto mb-9 max-w-195 text-center md:mb-11">
        <h2 className="text-[clamp(26px,3.05vw,43px)] font-bold tracking-[-0.036em] text-balance">
          Un proceso claro, <span>de la idea al lanzamiento.</span>
        </h2>
      </div>
      <ol className="steps reveal grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-7">
        {processSteps.map((step) => (
          <li key={step.title} className="min-w-0">
            <em className="text-[13px] font-semibold text-(--brand-ink) not-italic">{step.time}</em>
            <h3 className="mt-2 text-xl tracking-[-0.02em]">{step.title}</h3>
            <p className="mt-2 text-[15px] leading-[1.6] text-(--muted)">{step.description}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}
