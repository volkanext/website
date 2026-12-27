import { processSteps } from '@/data/about'

export default function WorkProcess() {
  return (
    <section className="sec relative scroll-mt-[78px] border-t border-[var(--line)] py-[78px] pb-[84px]">
      <div className="sec-head reveal mx-auto mb-11 max-w-[780px] text-center">
        <h2 className="sec-title text-balance text-[clamp(26px,3.05vw,43px)] font-bold tracking-[-0.036em]">
          Un proceso claro, <span>de la idea al lanzamiento.</span>
        </h2>
      </div>
      <ol className="steps reveal grid gap-7 [grid-template-columns:repeat(4,minmax(0,1fr))]">
        {processSteps.map((step) => (
          <li key={step.title} className="min-w-0">
            <em className="text-[13px] font-semibold not-italic text-[var(--brand-ink)]">{step.time}</em>
            <h3 className="mt-2 text-[20px] tracking-[-0.02em]">{step.title}</h3>
            <p className="mt-2 text-[15px] leading-[1.6] text-[var(--muted)]">{step.description}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}
