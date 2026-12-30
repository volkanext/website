import { SiteIcon } from '@/components/ui/SiteIcon'
import { CHART_PATH, CHART_X_AXIS, KPIS_HOME, SIDE_NAV_DOCS, SIDE_NAV_TOP } from './analytics.data'

export default function Analytics() {
  return (
    <div className="app">
      <aside className="side">
        <div className="side-top">
          <span className="side-mark">VN</span>
          <span className="side-name">Volkan Inc.</span>
          <span className="side-collapse">
            <SiteIcon name="collapse" />
          </span>
        </div>
        <div className="quick">
          <SiteIcon name="plus" /> Quick Create <kbd>⌘ K</kbd>
        </div>
        <div className="side-nav">
          {SIDE_NAV_TOP.map(([icon, label, active]) => (
            <span key={label} className={active ? 'on' : undefined}>
              <SiteIcon name={icon} /> {label}
            </span>
          ))}
        </div>
        <p className="side-label">Documents</p>
        <div className="side-nav">
          {SIDE_NAV_DOCS.map(([icon, label]) => (
            <span key={label}>
              <SiteIcon name={icon} /> {label}
            </span>
          ))}
        </div>
        <div className="side-foot">
          <span>
            <SiteIcon name="gear" /> Settings
          </span>
        </div>
      </aside>

      <div className="main">
        <div className="main-bar">
          <SiteIcon name="doc" />
          <span>Documents</span>
          <span className="gh">
            <SiteIcon name="git" /> GitHub
          </span>
        </div>

        <div className="main-body">
          <div className="kpis">
            {KPIS_HOME.map((kpi) => (
              <article className="kpi" key={kpi.title}>
                <div className="k-head">
                  <small>{kpi.title}</small>
                  <span className={kpi.down ? 'tag down' : 'tag'}>{kpi.tag}</span>
                </div>
                <b>{kpi.value}</b>
                <p className="k-line">
                  {kpi.line} <SiteIcon name="up" />
                </p>
                <em>{kpi.note}</em>
              </article>
            ))}
          </div>

          <div className="chart-card">
            <div className="chart-head">
              <div>
                <h3>Total Visitors</h3>
                <p>Total for the last 3 months</p>
              </div>
              <div className="seg">
                <span>Last 5 months</span>
                <span>Last 30 days</span>
                <span className="on">Last 7 days</span>
              </div>
            </div>
            <div className="chart-wrap">
              <svg viewBox="0 0 1000 240" preserveAspectRatio="none" aria-hidden="true">
                <defs>
                  <linearGradient id="areaG" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#ffffff" stopOpacity=".16" />
                    <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path fill="url(#areaG)" d={`${CHART_PATH} L1000 240 L0 240 Z`} />
                <path
                  fill="none"
                  stroke="#f4f4f5"
                  strokeWidth="1.7"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                  d={CHART_PATH}
                />
              </svg>
            </div>
            <div className="xaxis">
              {CHART_X_AXIS.map((x) => (
                <span key={x}>{x}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
