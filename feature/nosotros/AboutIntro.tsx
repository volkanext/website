import Badge from '@/components/ui/Badge'
import { SiteIcon } from '@/components/widgets/InventoryPreview'
import { aboutIntro, aboutPillars } from '@/data/about'

export default function AboutIntro() {
  return (
    <>
      <header className="page-head relative overflow-hidden px-0 pt-12 pb-11 text-center md:pt-18 md:pb-16.5">
        <Badge staticStyle>{aboutIntro.eyebrow}</Badge>
        <h1
          className="page-title mx-auto mt-6 max-w-[16em] text-[clamp(34px,4.7vw,64px)] font-bold tracking-[-0.038em] text-balance"
          tabIndex={-1}
        >
          {aboutIntro.titleLead}
          <span>{aboutIntro.titleAccent}</span>
        </h1>
        <p className="page-sub mx-auto mt-5 max-w-[42em] text-[clamp(16px,1.2vw,18px)] leading-[1.62] text-pretty text-(--muted)">
          {aboutIntro.lead}
        </p>
      </header>

      <section
        className="sec relative scroll-mt-19.5 border-t border-(--line) pt-12 pb-14 md:pt-19.5 md:pb-21"
        aria-label="Quiénes somos"
      >
        <div className="about grid grid-cols-1 items-start gap-10 md:gap-12 lg:grid-cols-[1.08fr_1fr] lg:gap-16">
          <div className="about-text reveal grid gap-5 text-[clamp(17px,1.4vw,20px)] leading-[1.6] text-(--muted)">
            {aboutIntro.paragraphs.map((paragraph) => (
              <p key={paragraph.before}>
                {paragraph.before}
                <strong className="font-semibold text-(--fg)">{paragraph.strong}</strong>
                {paragraph.after}
              </p>
            ))}
          </div>

          <div className="lines pillars reveal grid grid-cols-1 overflow-hidden rounded-2xl border border-(--c-bd) bg-(image:--c-bg) sm:grid-cols-2">
            {aboutPillars.map((pillar) => (
              <div key={pillar.title} className="px-5.5 pt-6 pb-6.5">
                <SiteIcon name={pillar.iconName} />
                <h2 className="h3 mt-3.25 text-[16.5px] tracking-[-0.02em]">{pillar.title}</h2>
                <p className="mt-1.75 text-[14.5px] leading-[1.55] text-(--muted)">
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
