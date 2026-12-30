import { Volcano } from 'lucide-react'

const CYCLE = '8s'
const STEP_INTERVAL = '1s'
// El haz llega al volcán en ~0.72s (9% del ciclo de 8s); ahí dispara el pulso/ripple.
const IMPACT_DELAY = '0.72s'

type Node = {
  label: string
  pos: string
  delay: string
  rail: string
  gx1: number
  gy1: number
  gx2: number
  gy2: number
}

const NODES: readonly Node[] = [
  {
    label: 'Webhooks',
    pos: 'left-1/2 top-[7%] @max-[420px]:top-[8%] @max-[300px]:top-[6%]',
    delay: '0s',
    rail: 'M300 48 L300 126',
    gx1: 300,
    gy1: 48,
    gx2: 300,
    gy2: 126
  },
  {
    label: 'Correo',
    pos: 'left-[84%] top-[20%] @max-[420px]:left-[82%] @max-[420px]:top-[23%] @max-[300px]:left-[79%] @max-[300px]:top-[26%]',
    delay: '1s',
    rail: 'M474 86 C430 106 392 140 352 150',
    gx1: 474,
    gy1: 86,
    gx2: 352,
    gy2: 150
  },
  {
    label: 'Mapas',
    pos: 'left-[91%] top-1/2 @max-[420px]:left-[87%] @max-[300px]:left-[84%]',
    delay: '2s',
    rail: 'M514 180 L352 180',
    gx1: 514,
    gy1: 180,
    gx2: 352,
    gy2: 180
  },
  {
    label: 'ERP',
    pos: 'left-[84%] top-[80%] @max-[420px]:left-[82%] @max-[420px]:top-[77%] @max-[300px]:left-[79%] @max-[300px]:top-[74%]',
    delay: '3s',
    rail: 'M474 274 C430 254 392 220 352 210',
    gx1: 474,
    gy1: 274,
    gx2: 352,
    gy2: 210
  },
  {
    label: 'OAuth / JWT',
    pos: 'left-1/2 top-[93%] @max-[420px]:top-[92%] @max-[300px]:top-[94%]',
    delay: '4s',
    rail: 'M300 312 L300 234',
    gx1: 300,
    gy1: 312,
    gx2: 300,
    gy2: 234
  },
  {
    label: 'SUNAT',
    pos: 'left-[16%] top-[80%] @max-[420px]:left-[18%] @max-[420px]:top-[77%] @max-[300px]:left-[21%] @max-[300px]:top-[74%]',
    delay: '5s',
    rail: 'M126 274 C170 254 208 220 248 210',
    gx1: 126,
    gy1: 274,
    gx2: 248,
    gy2: 210
  },
  {
    label: 'WhatsApp',
    pos: 'left-[9%] top-1/2 @max-[420px]:left-[13%] @max-[300px]:left-[16%]',
    delay: '6s',
    rail: 'M86 180 L248 180',
    gx1: 86,
    gy1: 180,
    gx2: 248,
    gy2: 180
  },
  {
    label: 'Pagos',
    pos: 'left-[16%] top-[20%] @max-[420px]:left-[18%] @max-[420px]:top-[23%] @max-[300px]:left-[21%] @max-[300px]:top-[26%]',
    delay: '7s',
    rail: 'M126 86 C170 106 208 140 248 150',
    gx1: 126,
    gy1: 86,
    gx2: 248,
    gy2: 150
  }
]

export default function ApiPreview() {
  return (
    <div className="pv-api relative flex min-h-0 flex-1 items-center justify-center p-3 sm:p-5 lg:p-6">
      <div className="relative h-full min-h-0 w-full max-w-[680px]">
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full"
          viewBox="0 0 600 360"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            {NODES.map((node, index) => (
              <linearGradient
                key={node.label}
                id={`api-beam-${index}`}
                gradientUnits="userSpaceOnUse"
                x1={node.gx1}
                y1={node.gy1}
                x2={node.gx2}
                y2={node.gy2}
              >
                <stop offset="0%" stopColor="#f97316" stopOpacity="0" />
                <stop offset="45%" stopColor="#f97316" stopOpacity="0.95" />
                <stop offset="82%" stopColor="#fb923c" stopOpacity="1" />
                <stop offset="100%" stopColor="#fde047" stopOpacity="1" />
              </linearGradient>
            ))}
          </defs>

          {NODES.map((node, index) => (
            <g key={node.label}>
              <path
                d={node.rail}
                fill="none"
                stroke="rgba(255,255,255,0.1)"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              <path
                className="pv-api-beam"
                d={node.rail}
                pathLength={100}
                stroke={`url(#api-beam-${index})`}
                style={{ animationDelay: node.delay, animationDuration: CYCLE }}
              />
            </g>
          ))}
        </svg>

        <div className="pointer-events-none absolute top-1/2 left-1/2 h-[34%] w-[28%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange-500/15 blur-3xl" />

        {NODES.map((node) => (
          <span
            key={node.label}
            className={`pv-api-node absolute z-10 flex -translate-x-1/2 -translate-y-1/2 items-center gap-2 rounded-xl border border-white/10 bg-gradient-to-b from-[#1a1a20] to-[#111114] px-3 py-1.5 text-xs font-medium whitespace-nowrap text-zinc-200 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] @max-[480px]:gap-1.5 @max-[480px]:px-2 @max-[480px]:py-1 @max-[480px]:text-[10px] @max-[340px]:gap-1 @max-[340px]:px-1.5 @max-[340px]:py-0.5 @max-[340px]:text-[8px] ${node.pos}`}
            style={{ animationDelay: node.delay, animationDuration: CYCLE }}
          >
            <span
              className="pv-api-dot size-2 shrink-0 rounded-full bg-orange-500 @max-[340px]:size-1.5"
              style={{ animationDelay: node.delay, animationDuration: CYCLE }}
            />
            {node.label}
          </span>
        ))}

        <span
          aria-label="API"
          className="pv-api-volcano absolute top-1/2 left-1/2 z-10 flex size-22 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-2xl border border-orange-500/80 bg-gradient-to-b from-[#26170d] to-[#120b07] shadow-[0_0_28px_-4px_rgba(249,115,22,0.45)] sm:size-24 @max-[480px]:size-16 @max-[340px]:size-12 @max-[300px]:size-10"
          style={{ animationDelay: IMPACT_DELAY, animationDuration: STEP_INTERVAL }}
        >
          <span
            className="pv-api-ripple absolute inset-2 rounded-xl border border-amber-400/60 @max-[300px]:inset-1.5"
            style={{ animationDelay: IMPACT_DELAY, animationDuration: STEP_INTERVAL }}
          />
          <Volcano
            className="relative size-9 text-orange-400 drop-shadow-[0_0_10px_rgba(249,115,22,0.75)] sm:size-10 @max-[480px]:size-7 @max-[340px]:size-5 @max-[300px]:size-4"
            strokeWidth={1.8}
          />
        </span>
      </div>
    </div>
  )
}
