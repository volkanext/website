'use client'

import { SiteIcon } from '@/components/ui/SiteIcon'
import { CAROUSEL_CONFIG } from './carousel.config'
import { useCarousel } from './useCarousel'

const { slides } = CAROUSEL_CONFIG

export default function InventoryCarousel() {
  const { active, stopped, setHover, setStopped, go, onTouchStart, onTouchEnd } = useCarousel()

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
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          <div className="slides">
            {slides.map(({ label, Component }, index) => (
              <div
                key={label}
                className={index === active ? 'slide on' : 'slide'}
                aria-label={label}
                aria-hidden={index !== active}
              >
                <Component />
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
          {active + 1} / {slides.length}
        </span>
        <div className="dots" role="group" aria-label="Elegir diapositiva">
          {slides.map((_, index) => (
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
    </div>
  )
}
