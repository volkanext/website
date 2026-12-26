'use client'

import Link from 'next/link'
import { useEffect, useState, useSyncExternalStore } from 'react'
import { usePathname } from 'next/navigation'
import Logo from '../ui/Logo'
import Button from '../ui/Button'
import { ctaNavigation, mainNavigation } from '@/data/navigation'

type Theme = 'dark' | 'light'

const THEME_EVENT = 'vk-theme-change'
const THEME_SCRIPT = `try{var t=localStorage.getItem('vk-theme');if(t)document.documentElement.setAttribute('data-theme',t)}catch(e){}`
const revealedElements = new WeakSet<Element>()

export function ThemeScript() {
  return (
    <script
      type={typeof window === 'undefined' ? 'text/javascript' : 'text/plain'}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }}
    />
  )
}

function subscribeToTheme(callback: () => void) {
  window.addEventListener(THEME_EVENT, callback)
  return () => window.removeEventListener(THEME_EVENT, callback)
}

function getThemeSnapshot(): Theme {
  return document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark'
}

function getServerThemeSnapshot(): Theme {
  return 'dark'
}

function ThemeButton({ theme, onToggle }: { theme: Theme; onToggle: () => void }) {
  const nextLabel = theme === 'dark' ? 'Modo claro' : 'Modo oscuro'

  return (
    <button
      className="theme-btn"
      type="button"
      onClick={onToggle}
      aria-label={`Cambiar a ${nextLabel.toLowerCase()}`}
    >
      <svg
        className="ic i-sun"
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
      >
        <circle cx="12" cy="12" r="4" strokeWidth="1.8" />
        <path
          d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
      <svg
        className="ic i-moon"
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
      >
        <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" strokeWidth="1.8" strokeLinejoin="round" />
      </svg>
      <span className="theme-label">{nextLabel}</span>
    </button>
  )
}

export default function Navbar() {
  const pathname = usePathname()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const theme = useSyncExternalStore(subscribeToTheme, getThemeSnapshot, getServerThemeSnapshot)

  useEffect(() => {
    const root = document.documentElement
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (!('IntersectionObserver' in window) || !('animate' in Element.prototype) || reduced) {
      root.classList.remove('anim')
      return
    }

    const elements = Array.from(document.querySelectorAll<HTMLElement>('.reveal')).filter(
      (element) => !revealedElements.has(element)
    )
    root.classList.add('anim')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.animate(
              [
                { opacity: 0, transform: 'translateY(18px)' },
                { opacity: 1, transform: 'none' }
              ],
              { duration: 600, easing: 'cubic-bezier(.22, .8, .24, 1)', fill: 'forwards' }
            )
            revealedElements.add(entry.target)
            observer.unobserve(entry.target)
          }
        })
      },
      { rootMargin: '0px 0px -40px 0px', threshold: 0.05 }
    )
    elements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [pathname])

  function toggleTheme() {
    const next: Theme = theme === 'dark' ? 'light' : 'dark'
    document.documentElement.setAttribute('data-theme', next)
    try {
      localStorage.setItem('vk-theme', next)
    } catch {
      // almacenamiento no disponible
    }
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', next === 'dark' ? '#09090b' : '#ffffff')
    window.dispatchEvent(new Event(THEME_EVENT))
  }

  return (
    <header className="hdr">
      <div className="hdr-inner">
        <Logo />

        <nav className="nav" aria-label="Navegación principal">
          {mainNavigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={pathname === item.href ? 'page' : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hdr-actions">
          <ThemeButton theme={theme} onToggle={toggleTheme} />
          <Button href={ctaNavigation.href}>{ctaNavigation.label}</Button>
          <button
            type="button"
            className="menu-btn"
            aria-label={isMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      <div id="mobile-navigation" className="mobile-nav" hidden={!isMenuOpen}>
        <nav aria-label="Navegación móvil">
          {mainNavigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={pathname === item.href ? 'page' : undefined}
              onClick={() => setIsMenuOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <ThemeButton theme={theme} onToggle={toggleTheme} />
        <Button href={ctaNavigation.href} showArrow onClick={() => setIsMenuOpen(false)}>
          Cotizar mi proyecto
        </Button>
      </div>
    </header>
  )
}
