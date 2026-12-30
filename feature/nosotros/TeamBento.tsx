import Card from '@/components/ui/Card'
import { teamAreas } from '@/data/about'
import BackendVisual from './BackendVisual'
import FrontendVisual from './FrontendVisual'

export default function TeamBento() {
  return (
    <section className="relative scroll-mt-19.5 border-t border-(--line) py-19.5 pb-21">
      <div className="mx-auto mb-11 max-w-195 text-center">
        <h2 className="text-[clamp(26px,3.05vw,43px)] font-bold tracking-[-0.036em] text-balance">
          Un equipo compacto, <span>cero intermediarios.</span>
        </h2>
        <p className="mx-auto mt-3.75 max-w-176 text-[16.5px] leading-[1.62] text-pretty text-(--muted)">
          Dos áreas, dos especialistas. Las personas que hablan contigo son las mismas que
          programan.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4.5 lg:grid-cols-2">
        {teamAreas.map((area) => (
          <Card className="reveal min-w-0 p-3 pb-7" key={area.id}>
            {area.variant === 'backend' ? <BackendVisual /> : <FrontendVisual />}
            <h3 className="mx-3.5 mt-6.5 text-[22px]">{area.title}</h3>
            <p className="mx-3.5 mt-2.5 text-[15px] text-(--muted)">{area.description}</p>
            <ul className="mx-3.5 mt-4.5 flex flex-wrap gap-1.75" aria-label="Tecnologías">
              {area.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-full border border-(--c-bd) bg-(--c-bg-soft) px-2.75 py-1 text-[12.5px] font-medium text-(--fg-2)"
                >
                  {tag}
                </li>
              ))}
            </ul>
          </Card>
        ))}
      </div>
    </section>
  )
}
