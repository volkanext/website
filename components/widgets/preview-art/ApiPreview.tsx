import { Volcano } from 'lucide-react'

// Izquierda (116) -> centro (160)
const LEFT_RAILS = [
  'M116 44C138 44 140 110 160 110',
  'M116 110C132 110 144 110 160 110',
  'M116 176C138 176 140 110 160 110'
] as const

// Derecha (284) -> centro (240)
const RIGHT_RAILS = [
  'M284 44C262 44 260 110 240 110',
  'M284 110C268 110 256 110 240 110',
  'M284 176C262 176 260 110 240 110'
] as const

const LEFT_NODES = [
  { label: 'Pagos', top: 'top-[11.5%]', delay: '0s' },
  { label: 'WhatsApp', top: 'top-[41.5%]', delay: '3s' },
  { label: 'SUNAT', top: 'top-[71.5%]', delay: '6s' }
] as const

const RIGHT_NODES = [
  { label: 'Correo', top: 'top-[11.5%]', delay: '1.5s' },
  { label: 'Mapas', top: 'top-[41.5%]', delay: '4.5s' },
  { label: 'ERP', top: 'top-[71.5%]', delay: '7.5s' }
] as const

const STEP_INTERVAL = '1.5s'
const CYCLE = '9s'

export default function ApiPreview() {
  return (
    <div className="pv-api relative flex min-h-0 flex-1 items-center justify-center p-5 sm:p-6 lg:p-7">
      <div className="relative h-full w-full max-w-[620px]">
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full"
          viewBox="0 0 400 220"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            {/* Izquierda -> centro (punta brillante hacia la derecha) */}
            <linearGradient
              id="api-beam-left"
              gradientUnits="userSpaceOnUse"
              x1="116"
              y1="0"
              x2="160"
              y2="0"
            >
              <stop offset="0%" stopColor="#f97316" stopOpacity="0" />
              <stop offset="35%" stopColor="#f97316" stopOpacity="0.9" />
              <stop offset="85%" stopColor="#fde047" stopOpacity="1" />
              <stop offset="100%" stopColor="#fde047" stopOpacity="0" />
            </linearGradient>

            {/* Derecha -> centro (punta brillante hacia la izquierda) */}
            <linearGradient
              id="api-beam-right"
              gradientUnits="userSpaceOnUse"
              x1="284"
              y1="0"
              x2="240"
              y2="0"
            >
              <stop offset="0%" stopColor="#f97316" stopOpacity="0" />
              <stop offset="35%" stopColor="#f97316" stopOpacity="0.9" />
              <stop offset="85%" stopColor="#fde047" stopOpacity="1" />
              <stop offset="100%" stopColor="#fde047" stopOpacity="0" />
            </linearGradient>
          </defs>

          {LEFT_RAILS.map((d, index) => (
            <g key={d}>
              <path
                d={d}
                fill="none"
                stroke="rgba(255,255,255,0.12)"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              <path
                className="pv-api-beam"
                d={d}
                pathLength={100}
                stroke="url(#api-beam-left)"
                style={{ animationDelay: LEFT_NODES[index].delay, animationDuration: CYCLE }}
              />
            </g>
          ))}

          {RIGHT_RAILS.map((d, index) => (
            <g key={d}>
              <path
                d={d}
                fill="none"
                stroke="rgba(255,255,255,0.12)"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              <path
                className="pv-api-beam"
                d={d}
                pathLength={100}
                stroke="url(#api-beam-right)"
                style={{ animationDelay: RIGHT_NODES[index].delay, animationDuration: CYCLE }}
              />
            </g>
          ))}
        </svg>

        <div className="pointer-events-none absolute top-1/2 left-1/2 h-[36%] w-[26%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange-500/10 blur-3xl" />

        {LEFT_NODES.map(({ label, top, delay }) => (
          <span
            key={label}
            className={`pv-api-node absolute left-[2%] z-10 flex h-[17%] w-[26%] items-center justify-center rounded-lg border border-white/10 bg-gradient-to-b from-[#19191e] to-[#121215] px-2 py-1 text-[10px] font-medium whitespace-nowrap text-zinc-200 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] sm:px-3.5 sm:py-2 sm:text-xs md:text-[13px] ${top}`}
            style={{ animationDelay: delay, animationDuration: CYCLE }}
          >
            <span
              className="pv-api-dot absolute top-1/2 right-0 size-1.5 translate-x-1/2 -translate-y-1/2 rounded-full bg-orange-500 md:size-2"
              style={{ animationDelay: delay, animationDuration: CYCLE }}
            />
            {label}
          </span>
        ))}

        <span
          aria-label="API"
          className="pv-api-volcano absolute top-1/2 left-1/2 z-10 flex h-[32%] w-[20%] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-2xl border border-orange-500/80 bg-gradient-to-b from-[#24170e] to-[#140d08] text-center shadow-[0_0_28px_-4px_rgba(249,115,22,0.45)]"
          style={{ animationDelay: '1.15s', animationDuration: STEP_INTERVAL }}
        >
          <span
            className="pv-api-ripple absolute inset-2 rounded-xl border border-amber-400/60"
            style={{ animationDelay: '1.15s', animationDuration: STEP_INTERVAL }}
          />
          <Volcano
            className="relative size-8 text-orange-400 drop-shadow-[0_0_10px_rgba(249,115,22,0.75)] sm:size-10 md:size-10"
            strokeWidth={1.8}
          />
        </span>

        {RIGHT_NODES.map(({ label, top, delay }) => (
          <span
            key={label}
            className={`pv-api-node absolute right-[2%] z-10 flex h-[17%] w-[26%] items-center justify-center rounded-lg border border-white/10 bg-gradient-to-b from-[#19191e] to-[#121215] px-2 py-1 text-[10px] font-medium whitespace-nowrap text-zinc-200 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] sm:px-3.5 sm:py-2 sm:text-xs md:text-[13px] ${top}`}
            style={{ animationDelay: delay, animationDuration: CYCLE }}
          >
            <span
              className="pv-api-dot absolute top-1/2 left-0 size-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange-500 md:size-2"
              style={{ animationDelay: delay, animationDuration: CYCLE }}
            />
            {label}
          </span>
        ))}
      </div>
    </div>
  )
}
