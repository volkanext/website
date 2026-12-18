'use client'

import { type CSSProperties, useEffect, useState } from 'react'

const CARD_COUNT = 3
const ROTATION_DELAY = 4000

const CARD_LABELS = [
  'Tarjeta 1: E-commerce',
  'Tarjeta 2: Gestor de inventario',
  'Tarjeta 3: Web y landing pages'
] as const

const headClass = 'flex items-center gap-2.5 border-b border-zinc-200 bg-zinc-50 px-[15px] py-3'
const bodyClass = 'flex min-h-0 flex-1 flex-col gap-[11px] p-4'
const thumbClass = 'size-[34px] shrink-0 rounded-[9px] bg-linear-to-br from-zinc-300 to-zinc-500'
const floatClass =
  'pointer-events-none absolute z-20 flex w-max max-w-[calc(100%-4px)] items-center gap-2.5 rounded-[13px] border border-zinc-200 bg-white px-[15px] py-[11px] shadow-[0_4px_20px_-2px_rgba(0,0,0,0.05),0_1px_2px_rgba(24,24,27,0.03)] animate-float motion-reduce:animate-none max-[640px]:gap-2 max-[640px]:rounded-xl max-[640px]:px-[11px] max-[640px]:py-2'

function getPosition(index: number, activeIndex: number) {
  return (index - activeIndex + CARD_COUNT) % CARD_COUNT
}

function cardStyle(position: number): CSSProperties {
  return {
    transform: `translateY(${position * -15}px) scale(${1 - position * 0.048})`,
    opacity: 1 - position * 0.18,
    zIndex: CARD_COUNT - position,
    pointerEvents: position === CARD_COUNT - 1 ? 'none' : undefined
  }
}

function Ping() {
  return (
    <span className="relative size-2 shrink-0 rounded-full bg-emerald-500 after:absolute after:inset-[-4px] after:animate-card-ping after:rounded-full after:border-[1.5px] after:border-emerald-500 after:opacity-[0.55] after:content-[''] motion-reduce:after:animate-none" />
  )
}

function LockIcon() {
  return (
    <svg
      aria-hidden="true"
      className="size-3"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M16 10V7a4 4 0 0 0-8 0v3m-1 0h10a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1v-8a1 1 0 0 1 1-1Z"
      />
    </svg>
  )
}

function RocketIcon() {
  return (
    <svg
      aria-hidden="true"
      className="size-[17px] max-[640px]:size-[14px]"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={1.8}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M5 13c1.6 2.6 4.2 4.6 7 6l2.4-2.4M12 9.5A6.5 6.5 0 0 1 18.5 3c1.7 0 3.1.6 3.9 1.5-1 5-4.5 8.5-9.5 9.5L10.5 12 12 9.5Z"
      />
      <circle cx="15.5" cy="7.5" r="1.5" />
    </svg>
  )
}

function GaugeIcon() {
  return (
    <svg
      aria-hidden="true"
      className="size-[17px] max-[640px]:size-[14px]"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={1.8}
    >
      <path strokeLinecap="round" d="M4 17a8 8 0 1 1 16 0M12 17l4-5" />
    </svg>
  )
}

function WindowDots({ withLock = false }: { withLock?: boolean }) {
  if (withLock) {
    return (
      <span className="shrink-0 text-zinc-500">
        <LockIcon />
      </span>
    )
  }

  return (
    <span className="flex shrink-0 gap-1.25">
      <span className="size-2.25 rounded-full bg-[#E0293F]" />
      <span className="size-2.25 rounded-full bg-[#FFB020]" />
      <span className="size-2.25 rounded-full bg-[#2BB673]" />
    </span>
  )
}

function EcommerceCard() {
  return (
    <>
      <div className={headClass}>
        <WindowDots />
        <span className="overflow-hidden font-mono text-[0.76rem] tracking-[0.02em] text-ellipsis whitespace-nowrap text-zinc-500">
          tienda-online.pe
        </span>
      </div>
      <div className={bodyClass}>
        <div className="flex items-center gap-2.75 rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2.5">
          <span className="size-8.5 shrink-0 rounded-[9px] bg-linear-to-br from-orange-300 to-orange-500" />
          <span className="min-w-0 flex-1">
            <b className="block truncate text-[0.82rem] leading-tight tracking-[-0.01em]">
              Casaca Andina
            </b>
            <em className="text-[0.7rem] text-zinc-500 not-italic">Algodón · Talla M</em>
          </span>
          <span className="font-mono text-[0.86rem] font-bold whitespace-nowrap text-zinc-900">
            S/ 240.00
          </span>
        </div>

        <div className="relative flex min-h-16 flex-1 items-center gap-2.5 overflow-hidden rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2">
          <svg
            viewBox="0 0 220 64"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="h-11 w-full"
          >
            <defs>
              <linearGradient id="scGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#FF7A1A" stopOpacity="0.3" />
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
          <span className="absolute top-2 right-2.5 rounded-full border border-orange-200 bg-orange-50 px-2 py-0.75 font-mono text-[0.72rem] font-bold whitespace-nowrap text-orange-700">
            +34% ventas
          </span>
        </div>

        <div className="flex items-center gap-2.5 rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2.25">
          <Ping />
          <span>
            <b className="block text-[0.78rem] leading-tight">Nueva venta confirmada</b>
            <em className="text-[0.68rem] text-zinc-500 not-italic">Hace 2s</em>
          </span>
        </div>
      </div>
    </>
  )
}

function InventoryCard() {
  return (
    <>
      <div className={headClass}>
        <WindowDots />
        <span className="overflow-hidden font-mono text-[0.76rem] tracking-[0.02em] text-ellipsis whitespace-nowrap text-zinc-500">
          inventario-sync
        </span>
      </div>
      <div className={bodyClass}>
        <div className="flex items-center gap-[9px] rounded-[11px] border border-zinc-200 bg-zinc-50 px-3 py-[9px] text-[0.76rem] text-zinc-800">
          <Ping />
          <span>
            <b className="font-semibold">Sincronización en tiempo real</b>{' '}
            <em className="text-zinc-500 not-italic">• 1,240 SKUs</em>
          </span>
        </div>
        <ul className="flex flex-1 flex-col justify-center gap-2">
          <li className="flex items-center gap-[11px] rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-[9px]">
            <span className={thumbClass} />
            <span className="min-w-0 flex-1">
              <b className="block truncate text-[0.82rem] leading-tight">Polo básico</b>
              <em className="text-[0.7rem] text-zinc-500 not-italic">84 unidades</em>
            </span>
            <span className="rounded-full border border-emerald-200 bg-emerald-50 px-[9px] py-1 text-[0.68rem] font-bold tracking-[0.02em] whitespace-nowrap text-emerald-700">
              En stock
            </span>
          </li>
          <li className="flex items-center gap-[11px] rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-[9px]">
            <span className="size-[34px] shrink-0 rounded-[9px] bg-linear-to-br from-orange-400/55 to-orange-400/20" />
            <span className="min-w-0 flex-1">
              <b className="block truncate text-[0.82rem] leading-tight">Casaca Andina</b>
              <em className="text-[0.7rem] text-zinc-500 not-italic">6 unidades</em>
            </span>
            <span className="rounded-full border border-orange-200 bg-orange-50 px-[9px] py-1 text-[0.68rem] font-bold tracking-[0.02em] whitespace-nowrap text-orange-700">
              Stock bajo
            </span>
          </li>
          <li className="flex items-center gap-[11px] rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-[9px]">
            <span className="size-[34px] shrink-0 rounded-[9px] bg-linear-to-br from-[#E0293F]/50 to-[#E0293F]/15" />
            <span className="min-w-0 flex-1">
              <b className="block truncate text-[0.82rem] leading-tight">Zapatilla urbana</b>
              <em className="text-[0.7rem] text-zinc-500 not-italic">52 unidades</em>
            </span>
            <span className="rounded-full border border-emerald-200 bg-emerald-50 px-[9px] py-1 text-[0.68rem] font-bold tracking-[0.02em] whitespace-nowrap text-emerald-700">
              En stock
            </span>
          </li>
        </ul>
      </div>
    </>
  )
}

function MetricsCard() {
  return (
    <>
      <div className={headClass}>
        <WindowDots withLock />
        <span className="overflow-hidden font-mono text-[0.76rem] tracking-[0.02em] text-ellipsis whitespace-nowrap text-zinc-500">
          https://volkanext.com
        </span>
      </div>
      <div className="flex min-h-0 flex-1 flex-col gap-2.75 p-4">
        <div className="rounded-xl border border-zinc-200 bg-zinc-50 px-[13px] py-3">
          <div className="mb-2 flex items-baseline justify-between">
            <span className="text-[0.76rem] text-zinc-500">Conversión</span>
            <b className="font-mono text-[1.02rem] font-bold tracking-[-0.01em]">4.8%</b>
          </div>
          <div className="h-[7px] overflow-hidden rounded-full bg-orange-100">
            <span
              className="relative block h-full overflow-hidden rounded-full bg-linear-to-r from-orange-500 to-red-600 after:absolute after:inset-0 after:animate-shine after:bg-linear-to-r after:from-transparent after:via-white/45 after:to-transparent after:content-[''] motion-reduce:after:animate-none"
              style={{ width: '62%' }}
            />
          </div>
        </div>

        <div className="rounded-xl border border-zinc-200 bg-zinc-50 px-[13px] py-3">
          <div className="mb-2 flex items-baseline justify-between">
            <span className="text-[0.76rem] text-zinc-500">Tiempo de carga</span>
            <b className="font-mono text-[1.02rem] font-bold tracking-[-0.01em]">0.6s</b>
          </div>
          <div className="h-[7px] overflow-hidden rounded-full bg-orange-100">
            <span
              className="relative block h-full overflow-hidden rounded-full bg-linear-to-r from-orange-500 to-red-600 after:absolute after:inset-0 after:animate-shine after:bg-linear-to-r after:from-transparent after:via-white/45 after:to-transparent after:content-[''] motion-reduce:after:animate-none"
              style={{ width: '88%' }}
            />
          </div>
        </div>

        <div className="mt-0.5 grid grid-cols-4 gap-[7px]">
          {[
            ['LCP', '1.1s'],
            ['CLS', '0.01'],
            ['SEO', '100'],
            ['Lighthouse', '98']
          ].map(([label, value]) => (
            <span
              key={label}
              className="flex flex-col gap-px rounded-[9px] border border-zinc-200 bg-zinc-50 px-1 py-[7px] text-center text-[0.72rem] leading-tight font-semibold text-zinc-800"
            >
              <b className="text-[0.56rem] font-bold tracking-[0.08em] text-zinc-500 uppercase">
                {label}
              </b>
              {value}
            </span>
          ))}
        </div>

        <div className="mt-auto flex items-center gap-2 pt-[14px] text-[0.74rem] text-zinc-500">
          <Ping />
          <span>
            Core Web Vitals en verde{' '}
            <em className="font-semibold text-orange-700 not-italic">· 100/100</em>
          </span>
        </div>
      </div>
    </>
  )
}

const CARD_CONTENT = [
  <EcommerceCard key="ecommerce" />,
  <InventoryCard key="inventory" />,
  <MetricsCard key="metrics" />
]

export default function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const [isVisible, setIsVisible] = useState(true)

  useEffect(() => {
    const handleVisibilityChange = () => setIsVisible(!document.hidden)

    document.addEventListener('visibilitychange', handleVisibilityChange)
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange)
  }, [])

  useEffect(() => {
    if (isPaused || !isVisible) return

    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % CARD_COUNT)
    }, ROTATION_DELAY)

    return () => window.clearInterval(timer)
  }, [activeIndex, isPaused, isVisible])

  const goTo = (index: number) => {
    setActiveIndex(((index % CARD_COUNT) + CARD_COUNT) % CARD_COUNT)
  }

  const dotAnimationState = isPaused || !isVisible ? 'paused' : 'running'

  return (
    <section className="min-w-0">
      <div
        className="relative mt-10 max-w-full min-w-0 max-[640px]:pb-[52px] lg:mt-0"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onFocus={() => setIsPaused(true)}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
            setIsPaused(false)
          }
        }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-[4%_2%_12%_6%] rounded-full bg-[radial-gradient(closest-side,rgba(234,88,12,0.08)_0%,rgba(234,88,12,0.05)_42%,rgba(234,88,12,0)_74%)] blur-[46px]"
        />

        <div className="relative z-10">
          <div
            aria-label="Ejemplos de lo que construimos"
            className="relative mx-3 h-[428px] max-[640px]:mx-1 max-[640px]:h-[396px]"
            style={{ perspective: '1200px' }}
          >
            {CARD_CONTENT.map((content, index) => {
              const position = getPosition(index, activeIndex)

              return (
                <article
                  key={index}
                  id={`hero-card-${index}`}
                  role="tabpanel"
                  aria-hidden={position === 0 ? undefined : true}
                  aria-labelledby={`hero-tab-${index}`}
                  className="absolute inset-x-0 top-8 bottom-[22px] flex flex-col overflow-hidden rounded-[18px] border border-zinc-200 bg-white text-zinc-900 shadow-[0_14px_34px_-10px_rgba(24,24,27,0.12),0_4px_20px_-2px_rgba(0,0,0,0.05)] transition-[transform,opacity,border-color] duration-[550ms] ease-[cubic-bezier(.22,.8,.3,1)] will-change-[transform,opacity] max-[640px]:top-[26px] max-[640px]:bottom-5"
                  style={cardStyle(position)}
                >
                  {content}
                </article>
              )
            })}
          </div>

          <div
            role="tablist"
            aria-label="Cambiar tarjeta"
            className="mt-[34px] flex justify-center gap-2 max-[640px]:mt-[26px]"
          >
            {CARD_LABELS.map((label, index) => {
              const isActive = index === activeIndex

              return (
                <button
                  key={label}
                  id={`hero-tab-${index}`}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`hero-card-${index}`}
                  aria-label={label}
                  onClick={() => goTo(index)}
                  className={`relative h-[6px] overflow-hidden rounded-full border-0 p-0 transition-[width,background-color] duration-300 ${
                    isActive ? 'w-11 bg-zinc-200' : 'w-[26px] bg-orange-100 hover:bg-zinc-300'
                  }`}
                >
                  <span
                    key={`${isActive ? 'active' : 'inactive'}-${activeIndex}`}
                    className={`absolute inset-0 rounded-full bg-linear-to-r from-orange-500 to-red-600 ${
                      isActive
                        ? 'origin-left animate-dot-fill motion-reduce:scale-x-100 motion-reduce:animate-none'
                        : 'scale-x-0'
                    }`}
                    style={{ animationPlayState: dotAnimationState }}
                  />
                </button>
              )
            })}
          </div>

          <div
            className={`${floatClass} -top-5 -right-3.5 max-[640px]:-top-4 max-[640px]:-right-1.5`}
            style={{ animationDelay: '-2.2s' }}
          >
            <span className="grid size-[34px] shrink-0 place-items-center rounded-[9px] bg-linear-to-br from-orange-500 to-red-600 text-white max-[640px]:size-[26px]">
              <RocketIcon />
            </span>
            <span className="min-w-0">
              <b className="block text-[0.82rem] leading-tight max-[640px]:text-[0.72rem]">
                Deploy listo
              </b>
              <span className="text-[0.72rem] text-zinc-500 max-[640px]:text-[0.62rem]">
                producción en 1 clic
              </span>
            </span>
          </div>

          <div
            className={`${floatClass} -bottom-4 -left-3.5 max-[640px]:right-0 max-[640px]:bottom-0 max-[640px]:left-auto`}
          >
            <span className="grid size-8.5 shrink-0 place-items-center rounded-[9px] bg-linear-to-br from-orange-500 to-red-600 text-white max-[640px]:size-[26px]">
              <GaugeIcon />
            </span>
            <span className="min-w-0">
              <b className="block text-[0.82rem] leading-tight max-[640px]:text-[0.72rem]">
                Rendimiento 98
              </b>
              <span className="text-[0.72rem] text-zinc-500 max-[640px]:text-[0.62rem]">
                Core Web Vitals
              </span>
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
