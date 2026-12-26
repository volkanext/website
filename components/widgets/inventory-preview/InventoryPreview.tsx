'use client'

import {
  AppWindow,
  ArrowRight,
  ArrowUpRight,
  Boxes,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  CodeXml,
  Database,
  FileText,
  FolderKanban,
  Gauge,
  GitBranch,
  Layers,
  LayoutGrid,
  Mail,
  MapPin,
  MessageCircle,
  Monitor,
  MoreHorizontal,
  PanelLeftClose,
  PenLine,
  Pause,
  PieChart,
  Play,
  Plug,
  Plus,
  Rocket,
  Search,
  Server,
  Settings,
  ShieldCheck,
  ShoppingCart,
  Users,
  Wrench,
  X,
  Zap,
  type LucideIcon
} from 'lucide-react'
import { type ReactNode, useEffect, useRef, useState } from 'react'

const ICONS: Record<string, LucideIcon> = {
  arrow: ArrowRight,
  left: ChevronLeft,
  right: ChevronRight,
  up: ArrowUpRight,
  grid: LayoutGrid,
  layers: Layers,
  pie: PieChart,
  folder: FolderKanban,
  users: Users,
  db: Database,
  doc: FileText,
  pen: PenLine,
  more: MoreHorizontal,
  gear: Settings,
  window: AppWindow,
  boxes: Boxes,
  rocket: Rocket,
  plug: Plug,
  gauge: Gauge,
  shield: ShieldCheck,
  wrench: Wrench,
  check: Check,
  zap: Zap,
  mail: Mail,
  pin: MapPin,
  clock: Clock,
  x: X,
  code: CodeXml,
  monitor: Monitor,
  server: Server,
  plus: Plus,
  collapse: PanelLeftClose,
  git: GitBranch,
  cart: ShoppingCart,
  search: Search,
  whatsapp: MessageCircle,
  pause: Pause,
  play: Play
}

export function SiteIcon({ name, className = '' }: { name: string; className?: string }) {
  const Icon = ICONS[name] ?? Zap
  return <Icon aria-hidden="true" className={`ic ${className}`.trim()} strokeWidth={1.8} />
}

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

export function Shot({ url = '', kind }: { url?: string; kind: PreviewKind }) {
  return (
    <figure className="shot">
      <div className="shot-bar">
        <span className="lights" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span>{url}</span>
      </div>
      <div className="pv" aria-hidden="true">
        <PreviewArt kind={kind} />
      </div>
    </figure>
  )
}

const CHART_PATH = (() => {
  let seed = 7
  const rnd = () => {
    seed = (seed * 9301 + 49297) % 233280
    return seed / 233280
  }
  const pts: string[] = []
  for (let k = 0; k < 120; k++) {
    const wave = Math.sin(k / 5.2) * 0.34 + Math.sin(k / 11.7) * 0.28 + Math.sin(k / 2.1) * 0.14
    const y = 200 - (wave + Math.pow(rnd(), 2.6) * 0.62 + 0.5) * 150
    pts.push(`${Math.round((k / 119) * 1000)} ${Math.round(Math.max(12, Math.min(228, y)))}`)
  }
  return `M${pts.join(' L')}`
})()

const SLIDE_LABELS = [
  '1 de 4: Panel de analítica',
  '2 de 4: Tienda online',
  '3 de 4: Gestor de inventario',
  '4 de 4: Landing y reservas'
] as const

const SIDE_NAV_TOP = [
  ['grid', 'Dashboard', true],
  ['layers', 'Lifecycle', false],
  ['pie', 'Analytics', false],
  ['folder', 'Projects', false],
  ['users', 'Team', false]
] as const

const SIDE_NAV_DOCS = [
  ['db', 'Data Library'],
  ['doc', 'Reports'],
  ['pen', 'Word Assistant'],
  ['more', 'More']
] as const

const KPIS_HOME = [
  {
    title: 'Total Revenue',
    tag: '↗ +12.5%',
    value: '$1,250.00',
    line: 'Trading up this month',
    note: 'Visitors for the last 6 months',
    down: false
  },
  {
    title: 'New Customers',
    tag: '↘ −20%',
    value: '1,234',
    line: 'Down 20% this period',
    note: 'Acquisition needs attention',
    down: true
  },
  {
    title: 'Active Accounts',
    tag: '↗ +12.5%',
    value: '45,678',
    line: 'Strong user retention',
    note: 'Engagement exceed targets',
    down: false
  },
  {
    title: 'Growth Rate',
    tag: '↗ +4.5%',
    value: '4.5%',
    line: 'Steady performance increase',
    note: 'Meets growth projections',
    down: false
  }
] as const

const SHOP_PRODUCTS = [
  { title: 'Casaca Andina', sub: 'Algodón · Talla M', price: 'S/ 240.00' },
  { title: 'Chalina Alpaca', sub: 'Tejido artesanal', price: 'S/ 89.00' },
  { title: 'Chullo Volcán', sub: 'Lana de oveja', price: 'S/ 65.00' },
  { title: 'Mochila Sur', sub: 'Cuero + lona', price: 'S/ 175.00' }
] as const

const INV_ROWS = [
  {
    name: 'Taladro percutor 850W',
    category: 'Ferretería',
    sku: '#1042',
    stock: '24',
    status: 'Disponible',
    tone: 'ok'
  },
  {
    name: 'Set de llaves 24 pzs',
    category: 'Ferretería',
    sku: '#1041',
    stock: '8',
    status: 'Bajo mínimo',
    tone: 'warn'
  },
  {
    name: 'Pintura látex 1 gal',
    category: 'Pinturas',
    sku: '#1040',
    stock: '0',
    status: 'Agotado',
    tone: 'bad'
  },
  {
    name: 'Disco corte 4½"',
    category: 'Consumibles',
    sku: '#1039',
    stock: '132',
    status: 'Disponible',
    tone: 'ok'
  },
  {
    name: 'Cable THW 12 AWG',
    category: 'Eléctrico',
    sku: '#1038',
    stock: '56',
    status: 'Disponible',
    tone: 'ok'
  }
] as const

const INV_BARS = [42, 58, 36, 70, 52, 84, 64, 92, 48, 76, 60, 88] as const
const INV_ALERTS = [
  ['bad', 'Pintura látex 1 gal', '0 u.'],
  ['warn', 'Set de llaves 24 pzs', '8 u.'],
  ['warn', 'Brocha 4" profesional', '11 u.'],
  ['warn', 'Cable THW 14 AWG', '14 u.']
] as const

const CAL_DAYS = [
  1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27,
  28
] as const

function SlideAnalytics() {
  return (
    <div className="app">
      <aside className="side">
        <div className="side-top">
          <span className="side-mark">A</span>
          <span className="side-name">Acme Inc.</span>
          <span className="side-collapse">
            <SiteIcon name="collapse" />
          </span>
        </div>
        <div className="quick">
          <SiteIcon name="plus" /> Quick Create <kbd>⌘K</kbd>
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
                <h4>Total Visitors</h4>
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
              {[
                '6 abr',
                '13 abr',
                '20 abr',
                '27 abr',
                '4 may',
                '11 may',
                '18 may',
                '25 may',
                '1 jun',
                '8 jun',
                '15 jun',
                '21 jun',
                '30 jun'
              ].map((x) => (
                <span key={x}>{x}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function SlideShop() {
  return (
    <div className="shop">
      <div className="shop-nav">
        <span className="shop-logo">
          <i aria-hidden="true" /> Andes Store
        </span>
        <span className="links">
          <span>Novedades</span>
          <span>Casacas</span>
          <span>Accesorios</span>
        </span>
        <span className="cart">
          <SiteIcon name="cart" /> S/ 240.00
        </span>
      </div>
      <div className="shop-body">
        <div className="shop-hero">
          <div>
            <h3>Colección andina, directo del taller.</h3>
            <p>Prendas de algodón peruano con envío a todo el país y pago con Yape o tarjeta.</p>
            <span className="pill">
              Comprar ahora <SiteIcon name="arrow" />
            </span>
          </div>
          <div className="art" aria-hidden="true" />
        </div>
        <div className="prod-grid">
          {SHOP_PRODUCTS.map((prod) => (
            <article className="prod" key={prod.title}>
              <div className="thumb" aria-hidden="true" />
              <div className="info">
                <b>{prod.title}</b>
                <small>{prod.sub}</small>
                <div className="price">
                  {prod.price} <span>Añadir</span>
                </div>
              </div>
            </article>
          ))}
        </div>
        <div className="benefits">
          <div>
            <b>Envío 24–48 h</b>
            <small>A todo el Perú</small>
          </div>
          <div>
            <b>Pago con Yape</b>
            <small>o tarjeta de crédito</small>
          </div>
          <div>
            <b>Cambios gratis</b>
            <small>Hasta 30 días</small>
          </div>
        </div>
      </div>
    </div>
  )
}

function SlideInventory() {
  return (
    <div className="inv">
      <div className="inv-head">
        <div>
          <h3>Inventario · Almacén Pro</h3>
          <p>1,284 SKU · 3 sucursales · actualizado hace 2 min</p>
        </div>
        <span className="search">
          <SiteIcon name="search" /> Buscar producto…
        </span>
      </div>
      <div className="inv-grid">
        <article className="kpi">
          <div className="k-head">
            <small>Valorizado</small>
            <span className="tag">↗ +6.2%</span>
          </div>
          <b>S/ 84,320</b>
          <em>Stock total al costo</em>
        </article>
        <article className="kpi">
          <div className="k-head">
            <small>Por reponer</small>
            <span className="tag down">18 SKU</span>
          </div>
          <b>18</b>
          <em>Bajo el stock mínimo</em>
        </article>
        <article className="kpi">
          <div className="k-head">
            <small>Rotación</small>
            <span className="tag">↗ +2.4%</span>
          </div>
          <b>4.8×</b>
          <em>Salidas del último mes</em>
        </article>
      </div>
      <div className="table">
        <div className="th">
          <span>Producto</span>
          <span>SKU</span>
          <span>Stock</span>
          <span>Estado</span>
        </div>
        {INV_ROWS.map((row) => (
          <div className="tr" key={row.sku}>
            <span>
              <b>{row.name}</b>
              <small>{row.category}</small>
            </span>
            <span>{row.sku}</span>
            <span>{row.stock}</span>
            <span className={`pill-s ${row.tone}`}>{row.status}</span>
          </div>
        ))}
      </div>

      <div className="inv-extra">
        <div className="card-mini">
          <h5>
            Movimientos por sucursal <span>Últimos 6 meses</span>
          </h5>
          <div className="bars" aria-hidden="true">
            {INV_BARS.map((height, index) => (
              <i key={index} style={{ height: `${height}%` }} />
            ))}
          </div>
          <div className="mini-foot">
            <span>Cercado</span>
            <span>Yanahuara</span>
            <span>Paucarpata</span>
          </div>
        </div>
        <div className="card-mini">
          <h5>
            Reposición sugerida <span>3 alertas</span>
          </h5>
          <ul className="alerts">
            {INV_ALERTS.map(([tone, label, units]) => (
              <li key={label}>
                <i className={tone} aria-hidden="true" /> {label} <b>{units}</b>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}

function SlideLanding() {
  return (
    <div className="land-page">
      <div className="land-nav">
        <span className="shop-logo">
          <i aria-hidden="true" /> Café Volcán
        </span>
        <span className="links">
          <span>Carta</span>
          <span>Nosotros</span>
          <span>Local</span>
        </span>
        <span className="cta-mini">
          Reservar <SiteIcon name="arrow" />
        </span>
      </div>
      <div className="land">
        <div className="land-copy">
          <span className="eyebrow">
            <i aria-hidden="true" /> Landing de alta conversión
          </span>
          <h3>Reserva tu mesa y prueba café de altura.</h3>
          <p>
            Tostado en Arequipa, atención en barra y delivery en 30 minutos. Página pensada para
            convertir visitas en reservas confirmadas.
          </p>
          <div className="row">
            <span className="pill a">
              Reservar por WhatsApp <SiteIcon name="arrow" />
            </span>
            <span className="pill b">Ver carta</span>
          </div>
          <div className="metrics">
            <div>
              <b>4.8%</b>
              <small>Conversión</small>
            </div>
            <div>
              <b>1.9s</b>
              <small>Carga móvil</small>
            </div>
            <div>
              <b>+128</b>
              <small>Reservas / mes</small>
            </div>
          </div>
          <div className="land-social">
            <span className="avatars" aria-hidden="true">
              <span className="av av-fa">FA</span>
              <span className="av av-ap">AP</span>
              <span className="av av-rs">RS</span>
            </span>
            12 reservas confirmadas hoy
          </div>
        </div>
        <div className="book">
          <h4>
            Elige fecha y hora <span>Diciembre</span>
          </h4>
          <div className="cal" aria-hidden="true">
            {CAL_DAYS.map((day) => (
              <i
                key={day}
                className={[3, 9, 10, 23].includes(day) ? 'on' : day === 17 ? 'sel' : undefined}
              >
                {day}
              </i>
            ))}
          </div>
          <div className="slots">
            <span>09:00</span>
            <span className="on">11:30</span>
            <span>13:00</span>
            <span>16:30</span>
            <span>19:00</span>
          </div>
          <div className="go">Confirmar reserva</div>
        </div>
      </div>
      <div className="land-strip">
        <div>
          <b>4.8 / 5 en Google</b>
          <small>+320 reseñas reales</small>
        </div>
        <div>
          <b>Abierto hoy</b>
          <small>7:00 – 21:00 · Yanahuara</small>
        </div>
        <div>
          <b>1.9 s de carga</b>
          <small>Puntaje móvil 98/100</small>
        </div>
      </div>
    </div>
  )
}

const SLIDES = [SlideAnalytics, SlideShop, SlideInventory, SlideLanding] as const

export default function InventoryPreview() {
  const [active, setActive] = useState(0)
  const [stopped, setStopped] = useState(false)
  const [hover, setHover] = useState(false)
  const touchX = useRef<number | null>(null)

  useEffect(() => {
    if (stopped || hover) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return
    const timer = window.setInterval(() => {
      if (!document.hidden) setActive((current) => (current + 1) % SLIDES.length)
    }, 5600)
    return () => window.clearInterval(timer)
  }, [stopped, hover])

  function go(to: number) {
    setActive((to + SLIDES.length) % SLIDES.length)
  }

  return (
    <div className="showcase">
      <p className="cap">
        <i aria-hidden="true" /> Vista previa interactiva (Carrusel automático)
      </p>

      <div
        className="stage"
        onPointerEnter={(event) => setHover(event.pointerType === 'mouse')}
        onPointerLeave={() => setHover(false)}
      >
        <button
          className="arrow prev"
          type="button"
          aria-label="Diapositiva anterior"
          onClick={() => go(active - 1)}
        >
          <SiteIcon name="left" />
        </button>

        <div
          className="win"
          role="group"
          aria-roledescription="carrusel"
          aria-label="Previsualizaciones de producto"
          onTouchStart={(event) => {
            touchX.current = event.touches[0].clientX
          }}
          onTouchEnd={(event) => {
            if (touchX.current === null) return
            const dx = event.changedTouches[0].clientX - touchX.current
            if (Math.abs(dx) > 45) go(active + (dx < 0 ? 1 : -1))
            touchX.current = null
          }}
        >
          <div className="slides">
            {SLIDES.map((Slide, index) => (
              <div
                key={SLIDE_LABELS[index]}
                className={index === active ? 'slide on' : 'slide'}
                aria-label={SLIDE_LABELS[index]}
                aria-hidden={index !== active}
              >
                <Slide />
              </div>
            ))}
          </div>
        </div>

        <button
          className="arrow next"
          type="button"
          aria-label="Diapositiva siguiente"
          onClick={() => go(active + 1)}
        >
          <SiteIcon name="right" />
        </button>
      </div>

      <div className="controls">
        <span className="count">
          {active + 1} / {SLIDES.length}
        </span>
        <div className="dots" role="group" aria-label="Elegir diapositiva">
          {SLIDES.map((_, index) => (
            <button
              key={index}
              type="button"
              aria-label={`Diapositiva ${index + 1}`}
              aria-current={index === active ? 'true' : undefined}
              onClick={() => go(index)}
            />
          ))}
        </div>
        <button
          className="play-btn"
          type="button"
          aria-label={stopped ? 'Reanudar carrusel' : 'Pausar carrusel'}
          aria-pressed={stopped}
          onClick={() => setStopped((value) => !value)}
        >
          <SiteIcon name="pause" className="i-pause" />
          <SiteIcon name="play" className="i-play" />
        </button>
      </div>
      <p className="foot-cap">
        <i aria-hidden="true" /> Vista previa interactiva (Carrusel automático)
      </p>
    </div>
  )
}
