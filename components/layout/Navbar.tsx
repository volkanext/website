'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import Logo from '../ui/Logo'
import Button from '../ui/Button'
import { ctaNavigation, mainNavigation } from '@/data/navigation'

const revealedElements = new WeakSet<Element>()

export default function Navbar() {
  const pathname = usePathname()
  const [isMenuOpen, setIsMenuOpen] = useState(false)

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
        <Button href={ctaNavigation.href} showArrow onClick={() => setIsMenuOpen(false)}>
          Cotizar mi proyecto
        </Button>
      </div>
    </header>
  )
}
