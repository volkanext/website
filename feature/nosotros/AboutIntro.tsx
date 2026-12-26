import Badge from '@/components/ui/Badge'
import { SiteIcon } from '@/components/widgets/inventory-preview/InventoryPreview'
import { aboutIntro, aboutPillars } from '@/data/about'

export default function AboutIntro() {
  return (
    <>
      <header className="page-head">
        <Badge staticStyle>{aboutIntro.eyebrow}</Badge>
        <h1 className="page-title" tabIndex={-1}>
          {aboutIntro.titleLead}
          <span>{aboutIntro.titleAccent}</span>
        </h1>
        <p className="page-sub">{aboutIntro.lead}</p>
      </header>

      <section className="sec" aria-label="Quiénes somos">
        <div className="about">
          <div className="about-text reveal">
            {aboutIntro.paragraphs.map((paragraph) => (
              <p key={paragraph.before}>
                {paragraph.before}
                <strong>{paragraph.strong}</strong>
                {paragraph.after}
              </p>
            ))}
          </div>
          <div className="lines pillars reveal">
            {aboutPillars.map((pillar) => (
              <div key={pillar.title}>
                <SiteIcon name={pillar.iconName} />
                <h2 className="h3">{pillar.title}</h2>
                <p>{pillar.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
