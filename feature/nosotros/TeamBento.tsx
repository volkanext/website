import { Fragment } from 'react'
import Card from '@/components/ui/Card'
import { SiteIcon } from '@/components/widgets/inventory-preview/InventoryPreview'
import { teamAreas } from '@/data/about'

const FLOW_NODES = [
  ['monitor', 'Cliente', false],
  ['plug', 'API REST', false],
  ['server', 'Datos', false],
  ['rocket', 'Deploy', true]
] as const

const FLOW_META = ['Backups programados', 'Deploy sin cortes', 'Logs y monitoreo'] as const

function BackendVisual() {
  return (
    <div className="visual" aria-hidden="true">
      <div className="flow">
        {FLOW_NODES.map(([icon, label, hot], index) => (
          <Fragment key={label}>
            <span className={hot ? 'hot' : undefined}>
              <SiteIcon name={icon} />
              {label}
            </span>
            {index < FLOW_NODES.length - 1 && <i />}
          </Fragment>
        ))}
      </div>
      <div className="flow-meta">
        {FLOW_META.map((item) => (
          <span key={item}>{item}</span>
        ))}
      </div>
    </div>
  )
}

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
    <section className="sec relative scroll-mt-[78px] border-t border-[var(--line)] py-[78px] pb-[84px]">
      <div className="sec-head reveal mx-auto mb-11 max-w-[780px] text-center">
        <h2 className="sec-title text-[clamp(26px,3.05vw,43px)] font-bold tracking-[-0.036em] text-balance">
          Un equipo compacto, <span>cero intermediarios.</span>
        </h2>
        <p className="sec-sub mx-auto mt-[15px] max-w-[44em] text-[16.5px] leading-[1.62] text-pretty text-[var(--muted)]">
          Dos áreas, dos especialistas. Las personas que hablan contigo son las mismas que
          programan.
        </p>
      </div>
      <div className="bento grid grid-cols-1 gap-[18px] md:grid-cols-2">
        {teamAreas.map((area) => (
          <Card className="bento-card reveal min-w-0 p-3 pb-7" key={area.id}>
            {area.variant === 'backend' ? <BackendVisual /> : <FrontendVisual />}
            <h3 className="mx-[14px] mt-[26px] text-[22px]">{area.title}</h3>
            <p className="mx-[14px] mt-2.5 text-[15px] text-[var(--muted)]">{area.description}</p>
            <ul
              className="tags mx-[14px] mt-[18px] flex flex-wrap gap-[7px]"
              aria-label="Tecnologías"
            >
              {area.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-full border border-[var(--c-bd)] bg-[var(--c-bg-soft)] px-[11px] py-1 text-[12.5px] font-medium text-[var(--fg-2)]"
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
