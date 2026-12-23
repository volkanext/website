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
      <div className="border-b border-white/10 bg-[#0a0a0c]/80 shadow-[0_10px_30px_-16px_rgba(0,0,0,0.9)] backdrop-blur-2xl backdrop-saturate-150">
        <div className="mx-auto grid w-full max-w-7xl grid-cols-[1fr_auto] items-center px-8 py-3 max-[640px]:px-5 lg:grid-cols-[auto_1fr_auto]">
          <div className="justify-self-start">
            <Logo />
          </div>
          <nav
            aria-label="Navegación principal"
            className="hidden items-center gap-1 justify-self-center rounded-full border border-white/10 bg-white/[0.03] p-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] lg:flex"
          >
            {mainNavigation.map((item) => {
              const isActive = pathname === item.href

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative inline-flex items-center rounded-full px-5 py-2.5 text-[0.95rem] transition-colors ${
                    isActive
                      ? 'bg-orange-500/10 font-semibold text-orange-300'
                      : 'font-medium text-zinc-400 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-5 bottom-1.5 h-0.5 rounded-full bg-orange-500 shadow-[0_0_10px_rgba(249,115,22,0.8)]"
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
              className="inline-flex size-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-zinc-100 transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500 lg:hidden"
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
            className={`${isMenuOpen ? 'grid' : 'hidden'} col-span-full gap-3 border-t border-white/10 py-4 lg:hidden`}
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
                        ? 'bg-orange-500/10 font-semibold text-orange-300'
                        : 'font-medium text-zinc-400 hover:bg-white/5 hover:text-white'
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
