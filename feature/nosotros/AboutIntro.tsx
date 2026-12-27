import Badge from '@/components/ui/Badge'
import { SiteIcon } from '@/components/widgets/inventory-preview/InventoryPreview'
import { aboutIntro, aboutPillars } from '@/data/about'

export default function AboutIntro() {
  return (
    <>
      <header className="page-head relative overflow-hidden px-0 pt-[72px] pb-[66px] text-center">
        <Badge staticStyle>{aboutIntro.eyebrow}</Badge>
        <h1
          className="page-title mx-auto mt-6 max-w-[16em] text-[clamp(34px,4.7vw,64px)] font-bold tracking-[-0.038em] text-balance"
          tabIndex={-1}
        >
          {aboutIntro.titleLead}
          <span>{aboutIntro.titleAccent}</span>
        </h1>
        <p className="page-sub mx-auto mt-5 max-w-[42em] text-[clamp(16px,1.2vw,18px)] leading-[1.62] text-pretty text-[var(--muted)]">
          {aboutIntro.lead}
        </p>
      </header>

      <section
        className="sec relative scroll-mt-[78px] border-t border-[var(--line)] py-[78px] pb-[84px]"
        aria-label="Quiénes somos"
      >
        <div className="about grid [grid-template-columns:1.08fr_1fr] items-start gap-16">
          <div className="about-text reveal grid gap-5 text-[clamp(17px,1.4vw,20px)] leading-[1.6] text-[var(--muted)]">
            {aboutIntro.paragraphs.map((paragraph) => (
              <p key={paragraph.before}>
                {paragraph.before}
                <strong className="font-semibold text-[var(--fg)]">{paragraph.strong}</strong>
                {paragraph.after}
              </p>
            ))}
          </div>
          <div className="lines pillars reveal grid [grid-template-columns:1fr_1fr] overflow-hidden rounded-2xl border border-[var(--c-bd)] bg-[image:var(--c-bg)]">
            {aboutPillars.map((pillar) => (
              <div key={pillar.title} className="px-[22px] py-6 pb-[26px]">
                <SiteIcon name={pillar.iconName} />
                <h2 className="h3 mt-[13px] text-[16.5px] tracking-[-0.02em]">{pillar.title}</h2>
                <p className="mt-[7px] text-[14.5px] leading-[1.55] text-[var(--muted)]">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
