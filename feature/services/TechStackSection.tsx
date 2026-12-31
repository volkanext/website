import type { CSSProperties } from 'react'
import BrandMark from '@/components/ui/BrandMark'
import SpotlightCell from '@/components/ui/SpotlightCell'
import { techStack, techStackIntro } from '@/data/techStack'

export default function TechStackSection() {
  return (
    <section className="relative scroll-mt-19.5 border-t border-(--line) pt-12 pb-14 md:pt-19.5 md:pb-21">
      <div className="reveal mx-auto mb-9 max-w-195 text-center md:mb-11">
        <h2 className="sec-title text-[clamp(26px,3.05vw,43px)] font-bold tracking-[-0.036em] text-balance">
          {techStackIntro.titleLead}
          <span>{techStackIntro.titleAccent}</span>
        </h2>
        <p className="mx-auto mt-3.75 max-w-[44em] text-base leading-[1.62] text-pretty text-(--muted) sm:text-[16.5px]">
          {techStackIntro.description}
        </p>
      </div>
      <div className="lines stack-grid reveal grid grid-cols-1 overflow-hidden rounded-2xl border border-(--c-bd) bg-(image:--c-bg) sm:grid-cols-2 lg:grid-cols-3">
        {techStack.map((item, index) => (
          <SpotlightCell
            key={item.id}
            className="stack-cell min-w-0 px-5.5 py-6 sm:px-6.5 sm:py-7"
            style={{ '--i': index } as CSSProperties}
          >
            <span className="stack-ic mb-4 flex flex-wrap items-center gap-3" aria-hidden="true">
              {item.icon ? (
                <item.icon strokeWidth={1.8} />
              ) : (
                item.brands.map((brand) => <BrandMark key={brand} name={brand} />)
              )}
            </span>
            <h3 className="text-[19px] tracking-[-0.02em] sm:text-xl">{item.name}</h3>
            <p className="mt-2 text-[15px] leading-[1.6] text-pretty text-(--muted)">
              {item.description}
            </p>
          </SpotlightCell>
        ))}
      </div>
    </section>
  )
}
