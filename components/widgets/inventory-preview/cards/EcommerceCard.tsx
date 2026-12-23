import { memo } from 'react'
import Ping from '../shared/Ping'
import WindowHead from '../shared/WindowHead'

const panelClass = 'rounded-xl border border-white/8 bg-white/[0.03] px-3 py-2.5'
const bodyClass = 'flex min-h-0 flex-1 flex-col gap-[11px] p-4'

const EcommerceCard = memo(function EcommerceCard({ isActive }: { isActive: boolean }) {
  return (
    <>
      <WindowHead title="tienda-online.pe" />
      <div className={bodyClass}>
        <div className={`${panelClass} flex items-center gap-2.75`}>
          <span className="size-8.5 shrink-0 rounded-[9px] bg-linear-to-br from-orange-300 to-orange-500 shadow-[0_0_16px_rgba(249,115,22,0.25)]" />
          <span className="min-w-0 flex-1">
            <span className="block truncate text-[0.82rem] leading-tight font-semibold tracking-[-0.01em] text-zinc-100">
              Casaca Andina
            </span>
            <em className="text-[0.7rem] text-zinc-500 not-italic">Algodón · Talla M</em>
          </span>
          <span className="font-mono text-[0.86rem] font-bold whitespace-nowrap text-white">
            S/ 240.00
          </span>
        </div>

        <div className="relative flex min-h-16 flex-1 items-center gap-2.5 overflow-hidden rounded-xl border border-white/8 bg-white/[0.02] px-3 py-2">
          <svg
            viewBox="0 0 220 64"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="h-11 w-full"
          >
            <defs>
              <linearGradient id="scGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#FF7A1A" stopOpacity="0.35" />
                <stop offset="1" stopColor="#FF7A1A" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M2 52 L32 46 L60 50 L90 38 L120 42 L150 26 L180 30 L218 10"
              fill="none"
              stroke="#FF7A1A"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M2 52 L32 46 L60 50 L90 38 L120 42 L150 26 L180 30 L218 10 L218 64 L2 64 Z"
              fill="url(#scGrad)"
            />
            <circle cx="218" cy="10" r="3.6" fill="#FF7A1A" />
          </svg>
          <span
            className={`absolute top-2 right-2.5 rounded-full border border-orange-500/30 bg-orange-500/15 px-2 py-0.75 font-mono text-[0.72rem] font-bold whitespace-nowrap text-orange-300 transition-transform duration-500 ${
              isActive ? 'scale-100' : 'scale-95'
            }`}
          >
            +34% ventas
          </span>
        </div>

        <div className={`${panelClass} flex items-center gap-2.5`}>
          <Ping delay="0s" />
          <span>
            <span className="block text-[0.78rem] leading-tight font-semibold text-zinc-100">
              Nueva venta confirmada
            </span>
            <em className="text-[0.68rem] text-zinc-500 not-italic">Hace 2s</em>
          </span>
        </div>
      </div>
    </>
  )
})

export default EcommerceCard
