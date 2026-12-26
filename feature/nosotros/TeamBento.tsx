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
    <section className="sec">
      <div className="sec-head reveal">
        <h2 className="sec-title">
          Un equipo compacto, <span>cero intermediarios.</span>
        </h2>
        <p className="sec-sub">
          Dos áreas, dos especialistas. Las personas que hablan contigo son las mismas que
          programan.
        </p>
      </div>
      <div className="bento">
        {teamAreas.map((area) => (
          <Card className="bento-card reveal" key={area.id}>
            {area.variant === 'backend' ? <BackendVisual /> : <FrontendVisual />}
            <h3>{area.title}</h3>
            <p>{area.description}</p>
            <ul className="tags" aria-label="Tecnologías">
              {area.tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
          </Card>
        ))}
      </div>
    </section>
  )
}
