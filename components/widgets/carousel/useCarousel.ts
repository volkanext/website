'use client'

import { type TouchEvent, useEffect, useRef, useState } from 'react'
import { CAROUSEL_CONFIG } from './carousel.config'

const slideCount = CAROUSEL_CONFIG.slides.length

export function useCarousel() {
  const [active, setActive] = useState(0)
  const [stopped, setStopped] = useState(false)
  const [hover, setHover] = useState(false)
  const touchX = useRef<number | null>(null)

  useEffect(() => {
    if (stopped || hover) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return
    const timer = window.setInterval(() => {
      if (!document.hidden) setActive((current) => (current + 1) % slideCount)
    }, CAROUSEL_CONFIG.intervalMs)
    return () => window.clearInterval(timer)
  }, [stopped, hover])

  function go(to: number) {
    setActive((to + slideCount) % slideCount)
  }

  function onTouchStart(event: TouchEvent<HTMLDivElement>) {
    touchX.current = event.touches[0].clientX
  }

  function onTouchEnd(event: TouchEvent<HTMLDivElement>) {
    if (touchX.current === null) return
    const dx = event.changedTouches[0].clientX - touchX.current
    if (Math.abs(dx) > CAROUSEL_CONFIG.swipeThresholdPx) go(active + (dx < 0 ? 1 : -1))
    touchX.current = null
  }

  return { active, stopped, hover, setHover, setStopped, go, onTouchStart, onTouchEnd }
}
