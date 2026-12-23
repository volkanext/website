'use client'

import { type CSSProperties, useEffect, useState } from 'react'
import MetricsCard from './cards/MetricsCard'
import InventoryCard from './cards/InventoryCard'
import EcommerceCard from './cards/EcommerceCard'

const ROTATION_DELAY = 4000

const CARD_LABELS = [
  'Tarjeta 1: E-commerce',
  'Tarjeta 2: Gestor de inventario',
  'Tarjeta 3: Web y landing pages'
] as const

const CARD_MOTION = [
  { duration: '6.4s', delay: '0s' },
  { duration: '7.6s', delay: '-1.8s' },
  { duration: '5.8s', delay: '-3.6s' }
] as const

const floatClass =
  'pointer-events-none absolute z-20 flex w-max max-w-[calc(100%-4px)] items-center gap-2.5 rounded-[13px] border border-white/10 bg-[#141416]/95 px-[15px] py-[11px] text-zinc-100 shadow-[0_16px_34px_-12px_rgba(0,0,0,0.85)] backdrop-blur-md animate-float motion-reduce:animate-none max-[640px]:gap-2 max-[640px]:rounded-xl max-[640px]:px-[11px] max-[640px]:py-2'

function getPosition(index: number, activeIndex: number, total: number) {
  return (index - activeIndex + total) % total
}

function cardStyle(position: number, total: number): CSSProperties {
  return {
    transform: `translateY(${position * -15}px) scale(${1 - position * 0.048})`,
    opacity: 1 - position * 0.18,
    zIndex: total - position,
    pointerEvents: position === total - 1 ? 'none' : undefined
  }
}

function RocketIcon() {
  return (
    <svg
      aria-hidden="true"
      className="size-4.25 max-[640px]:size-3.5"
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
      className="size-4.25 max-[640px]:size-3.5"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={1.8}
    >
      <path strokeLinecap="round" d="M4 17a8 8 0 1 1 16 0M12 17l4-5" />
    </svg>
  )
}

const CARDS = [EcommerceCard, InventoryCard, MetricsCard] as const

export default function InventoryPreview() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const [isVisible, setIsVisible] = useState(true)
  const [reduceMotion, setReduceMotion] = useState(false)

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setReduceMotion(media.matches)
    sync()
    media.addEventListener('change', sync)
    return () => media.removeEventListener('change', sync)
  }, [])

  useEffect(() => {
    const handleVisibilityChange = () => setIsVisible(!document.hidden)

    document.addEventListener('visibilitychange', handleVisibilityChange)
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange)
  }, [])

  useEffect(() => {
    if (isPaused || !isVisible || reduceMotion) return

    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % CARDS.length)
    }, ROTATION_DELAY)

    return () => window.clearInterval(timer)
  }, [isPaused, isVisible, reduceMotion])

  const goTo = (index: number) => {
    setActiveIndex(((index % CARDS.length) + CARDS.length) % CARDS.length)
  }

  const dotAnimationState = isPaused || !isVisible || reduceMotion ? 'paused' : 'running'

  return (
    <section className="min-w-0">
      <div
        className="relative mt-10 max-w-full min-w-0 max-[640px]:pb-13 md:mt-0"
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
          className="pointer-events-none absolute inset-[4%_2%_12%_6%] rounded-full bg-[radial-gradient(closest-side,rgba(249,115,22,0.22)_0%,rgba(249,115,22,0.1)_45%,rgba(249,115,22,0)_78%)] blur-[56px]"
        />

        <div className="relative z-10">
          <div
            aria-label="Ejemplos de lo que construimos"
            className="relative mx-3 h-107 max-[640px]:mx-1 max-[640px]:h-99"
            style={{ perspective: '1200px' }}
          >
            {CARDS.map((Card, index) => {
              const position = getPosition(index, activeIndex, CARDS.length)
              const motion = CARD_MOTION[index]

              return (
                <article
                  key={CARD_LABELS[index]}
                  id={`hero-card-${index}`}
                  role="tabpanel"
                  aria-hidden={position === 0 ? undefined : true}
                  aria-labelledby={`hero-tab-${index}`}
                  className={`absolute inset-x-0 top-8 bottom-5.5 flex overflow-hidden rounded-[18px] border bg-[#101012] text-zinc-100 shadow-[0_28px_60px_-22px_rgba(0,0,0,0.95),0_0_0_1px_rgba(255,255,255,0.03)] transition-[transform,opacity,border-color] duration-[550ms] ease-[cubic-bezier(.22,.8,.3,1)] will-change-[transform,opacity] max-[640px]:top-6.5 max-[640px]:bottom-5 ${
                    position === 0 ? 'border-orange-500/25' : 'border-white/10'
                  }`}
                  style={cardStyle(position, CARDS.length)}
                >
                  <div
                    className="flex min-h-0 w-full flex-1 animate-card-idle flex-col motion-reduce:animate-none"
                    style={{ animationDuration: motion.duration, animationDelay: motion.delay }}
                  >
                    <Card isActive={position === 0} />
                  </div>
                </article>
              )
            })}
          </div>

          <div
            role="tablist"
            aria-label="Cambiar tarjeta"
            className="mt-8.5 flex justify-center gap-2 max-[640px]:mt-6.5"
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
                  className={`relative h-1.5 overflow-hidden rounded-full border-0 p-0 transition-[width,background-color] duration-300 ${
                    isActive ? 'w-11 bg-orange-500/25' : 'w-6.5 bg-white/10 hover:bg-white/20'
                  }`}
                >
                  <span
                    key={`${isActive ? 'active' : 'inactive'}-${activeIndex}`}
                    className={`absolute inset-0 rounded-full bg-linear-to-r from-orange-400 to-orange-600 ${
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
            style={{ animationDelay: '-2.2s', animationDuration: '4.8s' }}
          >
            <span className="grid size-8.5 shrink-0 place-items-center rounded-[9px] border border-orange-400/40 bg-linear-to-br from-orange-500 to-orange-600 text-white shadow-[0_0_18px_rgba(249,115,22,0.45)] max-[640px]:size-6.5">
              <RocketIcon />
            </span>
            <span className="min-w-0">
              <span className="block text-[0.82rem] leading-tight font-semibold max-[640px]:text-[0.72rem]">
                Deploy listo
              </span>
              <span className="text-[0.72rem] text-zinc-400 max-[640px]:text-[0.62rem]">
                producción en 1 clic
              </span>
            </span>
          </div>

          <div
            className={`${floatClass} -bottom-4 -left-3.5 max-[640px]:right-0 max-[640px]:bottom-0 max-[640px]:left-auto`}
            style={{ animationDelay: '-0.8s', animationDuration: '5.6s' }}
          >
            <span className="grid size-8.5 shrink-0 place-items-center rounded-[9px] border border-orange-400/40 bg-linear-to-br from-orange-500 to-orange-600 text-white shadow-[0_0_18px_rgba(249,115,22,0.45)] max-[640px]:size-6.5">
              <GaugeIcon />
            </span>
            <span className="min-w-0">
              <span className="block text-[0.82rem] leading-tight font-semibold max-[640px]:text-[0.72rem]">
                Rendimiento 98
              </span>
              <span className="text-[0.72rem] text-zinc-400 max-[640px]:text-[0.62rem]">
                Core Web Vitals
              </span>
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
