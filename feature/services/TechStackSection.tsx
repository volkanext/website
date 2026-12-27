import { BrandMark } from '@/components/ui/Logo'
import { techStack, techStackIntro } from '@/data/techStack'

export default function TechStackSection() {
  return (
    <section className="sec relative scroll-mt-[78px] border-t border-[var(--line)] py-[78px] pb-[84px]">
      <div className="sec-head reveal mx-auto mb-11 max-w-[780px] text-center">
        <h2 className="sec-title text-[clamp(26px,3.05vw,43px)] font-bold tracking-[-0.036em] text-balance">
          {techStackIntro.titleLead}
          <span>{techStackIntro.titleAccent}</span>
        </h2>
        <p className="sec-sub mx-auto mt-[15px] max-w-[44em] text-[16.5px] leading-[1.62] text-pretty text-[var(--muted)]">
          {techStackIntro.description}
        </p>
      </div>
      <div className="lines stack-grid reveal grid overflow-hidden rounded-2xl border border-[var(--c-bd)] bg-[image:var(--c-bg)] md:grid-cols-3">
        {techStack.map((item) => (
          <div key={item.id} className="min-w-0 px-[26px] py-7">
            <span
              className="stack-ic mb-4 flex items-center gap-3 text-[var(--muted)]"
              aria-hidden="true"
            >
              {item.brands.map((brand) => (
                <BrandMark key={brand} name={brand} />
              ))}
            </span>
            <h3 className="text-[20px] tracking-[-0.02em]">{item.name}</h3>
            <p className="mt-2 text-[15px] leading-[1.6] text-[var(--muted)]">{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
