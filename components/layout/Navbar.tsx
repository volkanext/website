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

    const observeReveal = (element: Element) => {
      if (!element.classList.contains('reveal') || revealedElements.has(element)) return
      observer.observe(element)
    }

    const scanReveals = (node: ParentNode) => {
      if (node instanceof Element) observeReveal(node)
      node.querySelectorAll('.reveal').forEach(observeReveal)
    }

    scanReveals(document)

    const mutationObserver = new MutationObserver((mutations) => {
      for (const mutation of mutations) {
        mutation.addedNodes.forEach((node) => {
          if (node instanceof Element) scanReveals(node)
        })
      }
    })

    mutationObserver.observe(document.body, { childList: true, subtree: true })

    return () => {
      mutationObserver.disconnect()
      observer.disconnect()
    }
  }, [pathname])

  return (
    <header className="sticky top-0 z-40 border-b border-transparent bg-zinc-950/82 backdrop-blur-lg">
      <div className="mx-auto flex w-[calc(100%-(var(--gutter)*2))] max-w-(--max) items-center justify-between gap-3 px-[calc(var(--pad)+1px)] py-3.5 sm:gap-5 sm:py-4">
        <div className="shrink-0">
          <Logo />
        </div>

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

        <div className="flex items-center gap-2 sm:gap-3">
          <div className="hidden sm:block">
            <Button href={ctaNavigation.href}>{ctaNavigation.label}</Button>
          </div>
          <button
            type="button"
            className="menu-btn shrink-0"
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
