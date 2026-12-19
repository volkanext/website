'use client'

import Link from 'next/link'
import { useState } from 'react'
import Logo from '../ui/Logo'
import Button from '../ui/Button'
import { usePathname } from 'next/navigation'
import { ctaNavigation, mainNavigation } from '@/data/navigation'

export default function Navbar() {
  const pathname = usePathname()
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50">
      <div className="border-white/10 shadow backdrop-blur-2xl backdrop-saturate-150">
        <div className="mx-auto grid w-full max-w-7xl grid-cols-[1fr_auto] items-center px-8 py-3 max-[640px]:px-5 lg:grid-cols-[auto_1fr_auto]">
          <div className="justify-self-start">
            <Logo />
          </div>
          <nav
            aria-label="Navegación principal"
            className="hidden items-center gap-6 justify-self-center rounded-full border border-white/8 p-1 lg:flex"
          >
            {mainNavigation.map((item) => {
              const isActive = pathname === item.href

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative inline-flex items-center rounded-xl px-4 py-3 text-base transition-colors ${
                    isActive
                      ? 'bg-zinc-100 font-semibold text-zinc-900'
                      : 'font-medium text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-4 bottom-1.5 h-0.5 rounded-full bg-orange-600"
                    />
                  )}
                </Link>
              )
            })}
          </nav>

          <div className="flex justify-self-end">
            <div className="hidden lg:flex">
              <Button href={ctaNavigation.href}>{ctaNavigation.label}</Button>
            </div>
            <button
              type="button"
              aria-label={isMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setIsMenuOpen((isOpen) => !isOpen)}
              className="inline-flex size-11 items-center justify-center rounded-xl border border-zinc-200 bg-white text-zinc-900 transition-colors hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600 lg:hidden"
            >
              <svg
                aria-hidden="true"
                className="size-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
              >
                {isMenuOpen ? (
                  <path d="m6 6 12 12M18 6 6 18" />
                ) : (
                  <>
                    <path d="M4 7h16" />
                    <path d="M4 12h16" />
                    <path d="M4 17h16" />
                  </>
                )}
              </svg>
            </button>
          </div>

          <div
            id="mobile-navigation"
            className={`${isMenuOpen ? 'grid' : 'hidden'} col-span-full gap-3 border-t border-zinc-200/80 py-4 lg:hidden`}
          >
            <nav aria-label="Navegación móvil" className="grid gap-1">
              {mainNavigation.map((item) => {
                const isActive = pathname === item.href

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={() => setIsMenuOpen(false)}
                    className={`rounded-xl px-4 py-3 text-base transition-colors ${
                      isActive
                        ? 'bg-zinc-100 font-semibold text-zinc-900'
                        : 'font-medium text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900'
                    }`}
                  >
                    {item.label}
                  </Link>
                )
              })}
            </nav>
            <Button href={ctaNavigation.href} onClick={() => setIsMenuOpen(false)}>
              {ctaNavigation.label}
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}
