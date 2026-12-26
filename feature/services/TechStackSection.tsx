import { BrandMark } from '@/components/ui/Logo'
import { techStack, techStackIntro } from '@/data/techStack'

export default function TechStackSection() {
  return (
    <section className="sec">
      <div className="sec-head reveal">
        <h2 className="sec-title">
          {techStackIntro.titleLead}
          <span>{techStackIntro.titleAccent}</span>
        </h2>
        <p className="sec-sub">{techStackIntro.description}</p>
      </div>
      <div className="lines stack-grid reveal">
        {techStack.map((item) => (
          <div key={item.id}>
            <span className="stack-ic" aria-hidden="true">
              {item.brands.map((brand) => (
                <BrandMark key={brand} name={brand} />
              ))}
            </span>
            <h3>{item.name}</h3>
            <p>{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
