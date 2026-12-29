import Card from '@/components/ui/Card'
import { teamAreas } from '@/data/about'
import BackendVisual from './BackendVisual'

function FrontendVisual() {
  return (
    <div className="visual" aria-hidden="true">
      <div className="kit">
        <div>
          <span className="k-btn k-primary">Comprar ahora</span>
          <span className="k-btn">Ver más</span>
          <span className="k-toggle">
            <i />
          </span>
        </div>
        <div className="k-input">
          tucorreo@empresa.com
          <i />
        </div>
        <div>
          <span className="k-chip on">Todos</span>
          <span className="k-chip">Web</span>
          <span className="k-chip">Móvil</span>
          <span className="k-chip">+2</span>
        </div>
        <div className="k-devices">
          <span className="d1" />
          <span className="d2" />
          <span className="d3" />
          <em>Responsive en 3 tamaños</em>
        </div>
      </div>
    </div>
  )
}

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

      <div className="grid grid-cols-1 gap-4.5 md:grid-cols-2">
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
