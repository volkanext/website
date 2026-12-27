import { type ReactNode } from 'react'

export type PreviewKind =
  'tienda' | 'landing' | 'inventario' | 'reservas' | 'panel' | 'menu' | 'soporte' | 'api'

const TOP = (
  <div className="pv-top">
    <b />
    <span />
    <span />
    <em />
  </div>
)
const ASIDE = (
  <aside>
    <b />
    <i />
    <i />
    <i />
    <i />
  </aside>
)
const KPIS = (
  <div className="pv-kpis">
    <span />
    <span />
    <span />
  </div>
)
const times = (n: number, fn: (i: number) => ReactNode) =>
  Array.from({ length: n }, (_, i) => fn(i))

export function PreviewArt({ kind }: { kind: PreviewKind }) {
  switch (kind) {
    case 'tienda':
      return (
        <>
          {TOP}
          <div className="pv-banner">
            <div>
              <i className="w70" />
              <i className="w45" />
              <u />
            </div>
            <s />
          </div>
          <div className="pv-cards">
            {times(3, (i) => (
              <span key={i}>
                <s />
                <i />
                <u />
              </span>
            ))}
          </div>
        </>
      )
    case 'landing':
      return (
        <>
          {TOP}
          <div className="pv-land">
            <div>
              <small />
              <i className="w90 big" />
              <i className="w70 big" />
              <i className="w60" />
              <u />
            </div>
            <s>
              <svg
                viewBox="0 0 80 80"
                fill="none"
                stroke="#fff6ea"
                strokeWidth="3.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M18 34h36v15a15 15 0 0 1-15 15h-6a15 15 0 0 1-15-15z" fill="#fff6ea" />
                <path d="M54 39h4a8 8 0 0 1 0 16h-5" />
                <path d="M28 25c-4-5 4-6 0-12M40 25c-4-5 4-6 0-12" />
                <path d="M14 70h44" />
              </svg>
            </s>
          </div>
        </>
      )
    case 'inventario':
      return (
        <div className="pv-app">
          {ASIDE}
          <div>
            {KPIS}
            <div className="pv-rows">
              {times(4, (i) => (
                <p key={i}>
                  <i />
                  <i />
                  <u className={i === 1 ? 'warn' : 'ok'} />
                </p>
              ))}
            </div>
          </div>
        </div>
      )
    case 'reservas':
      return (
        <>
          {TOP}
          <div className="pv-book">
            <div className="pv-cal">
              {times(28, (i) => (
                <i key={i} className={[3, 9, 10, 17, 23].includes(i) ? 'on' : undefined} />
              ))}
            </div>
            <div className="pv-slots">
              <span />
              <span className="on" />
              <span />
              <u />
            </div>
          </div>
        </>
      )
    case 'panel':
      return (
        <div className="pv-app">
          {ASIDE}
          <div>
            {KPIS}
            <div className="pv-chart">
              {[38, 52, 46, 70, 58, 82, 66, 92].map((h) => (
                <i key={h} style={{ ['--h' as string]: `${h}%` }} />
              ))}
            </div>
          </div>
        </div>
      )
    case 'menu':
      return (
        <>
          {TOP}
          <div className="pv-carta">
            <div>
              <i className="w70 big" />
              {times(3, (i) => (
                <p key={i}>
                  <s />
                  <i />
                  <u />
                </p>
              ))}
            </div>
            <s className="plate" />
          </div>
        </>
      )
    case 'soporte':
      return (
        <div className="pv-up">
          {(
            [
              ['Sitio web', 'En línea', 17],
              ['Base de datos', 'En línea', -1],
              ['Copias de seguridad', 'Al día', -1]
            ] as const
          ).map(([label, status, highlight]) => (
            <p key={label}>
              {label}
              <span>{status}</span>
              <small>
                {times(30, (i) => (
                  <i key={i} className={i === highlight ? 'w' : undefined} />
                ))}
              </small>
            </p>
          ))}
        </div>
      )
    case 'api':
      return (
        <svg
          className="pv-api"
          viewBox="0 0 400 220"
          preserveAspectRatio="xMidYMid meet"
          aria-hidden="true"
        >
          <path d="M112 45C165 45 150 110 160 110" />
          <path d="M112 110H160" />
          <path d="M112 175C165 175 150 110 160 110" />
          <path d="M240 110C250 110 235 45 288 45" />
          <path d="M240 110H288" />
          <path d="M240 110C250 110 235 175 288 175" />
          {(
            [
              ['Pagos', 12, 25],
              ['WhatsApp', 12, 90],
              ['SUNAT', 12, 155],
              ['Correo', 288, 25],
              ['Mapas', 288, 90],
              ['ERP', 288, 155]
            ] as const
          ).map(([label, x, y]) => (
            <g key={label}>
              <rect x={x} y={y} width="100" height="40" rx="10" />
              <text x={x + 50} y={y + 25}>
                {label}
              </text>
            </g>
          ))}
          <rect className="hub" x="160" y="76" width="80" height="68" rx="16" />
          <text x="200" y="115">
            Tu API
          </text>
        </svg>
      )
  }
}
