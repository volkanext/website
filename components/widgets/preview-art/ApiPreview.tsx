import { Volcano } from 'lucide-react'

const LEFT_RAILS = [
  'M116 44C138 44 140 110 160 110',
  'M116 110C132 110 144 110 160 110',
  'M116 176C138 176 140 110 160 110'
] as const

const RIGHT_RAILS = [
  'M240 110C260 110 262 44 284 44',
  'M240 110C256 110 268 110 284 110',
  'M240 110C260 110 262 176 284 176'
] as const

const LEFT_NODES = [
  { label: 'Pagos', top: 'top-[11.5%]' },
  { label: 'WhatsApp', top: 'top-[41.5%]' },
  { label: 'SUNAT', top: 'top-[71.5%]' }
] as const

const RIGHT_NODES = [
  { label: 'Correo', top: 'top-[11.5%]' },
  { label: 'Mapas', top: 'top-[41.5%]' },
  { label: 'ERP', top: 'top-[71.5%]' }
] as const

const DELAYS = ['0s', '0.55s', '1.1s', '1.45s', '2s', '2.55s'] as const

export default function ApiPreview() {
  const allRails = [...LEFT_RAILS, ...RIGHT_RAILS]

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
            <linearGradient
              id="api-beam"
              gradientUnits="userSpaceOnUse"
              x1="116"
              y1="0"
              x2="284"
              y2="0"
            >
              <stop offset="0%" stopColor="#f97316" stopOpacity="0" />
              <stop offset="28%" stopColor="#f97316" stopOpacity="0.95" />
              <stop offset="65%" stopColor="#fbbf24" stopOpacity="1" />
              <stop offset="100%" stopColor="#fbbf24" stopOpacity="0" />
            </linearGradient>
          </defs>

          {allRails.map((d, index) => (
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
                stroke="url(#api-beam)"
                style={{ animationDelay: DELAYS[index] }}
              />
            </g>
          ))}
        </svg>

        {LEFT_NODES.map(({ label, top }) => (
          <span
            key={label}
            className={`absolute left-[2%] z-10 flex h-[17%] w-[26%] items-center justify-center rounded-lg border border-white/10 bg-[#141417] px-2 py-1 text-[10px] font-medium whitespace-nowrap text-zinc-200 sm:px-3.5 sm:py-2 sm:text-xs md:text-[13px] ${top}`}
          >
            <span className="absolute top-1/2 right-0 size-1.5 translate-x-1/2 -translate-y-1/2 rounded-full bg-orange-500 shadow-[0_0_6px_#f97316] md:size-2" />
            {label}
          </span>
        ))}

        <span
          aria-label="API"
          className="absolute top-1/2 left-1/2 z-10 flex h-[32%] w-[20%] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center gap-1 rounded-2xl border border-orange-500/80 bg-[#1a130d] text-center shadow-[0_0_28px_-4px_rgba(249,115,22,0.45)]"
        >
          <Volcano
            className="size-8 text-orange-400 drop-shadow-[0_0_10px_rgba(249,115,22,0.75)] sm:size-10 md:size-10"
            strokeWidth={1.8}
          />
        </span>

        {RIGHT_NODES.map(({ label, top }) => (
          <span
            key={label}
            className={`absolute right-[2%] z-10 flex h-[17%] w-[26%] items-center justify-center rounded-lg border border-white/10 bg-[#141417] px-2 py-1 text-[10px] font-medium whitespace-nowrap text-zinc-200 sm:px-3.5 sm:py-2 sm:text-xs md:text-[13px] ${top}`}
          >
            <span className="absolute top-1/2 left-0 size-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange-500 shadow-[0_0_6px_#f97316] md:size-2" />
            {label}
          </span>
        ))}
      </div>
    </div>
  )
}
