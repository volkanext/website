'use client'

import Link from 'next/link'
import Logo from '../ui/Logo'
import Button from '../ui/Button'
import { usePathname } from 'next/navigation'
import { ctaNavigation, mainNavigation } from '@/data/navigation'

export default function Navbar() {
  const pathname = usePathname()

  return (
    <header className="sticky top-0 z-50">
      <div className="border-white/10 shadow backdrop-blur-2xl backdrop-saturate-150">
        <div className="mx-auto grid w-full max-w-7xl grid-cols-[1fr_auto] items-center px-8 py-3 max-[640px]:px-5 lg:grid-cols-[1fr_auto_1fr]">
          <Logo />
          <nav className="hidden items-center gap-4 rounded-full border border-white/8 p-1 lg:flex">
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

          <div className="flex justify-end">
            <Button href={ctaNavigation.href}>{ctaNavigation.label}</Button>
          </div>
        </div>
      </div>
    </header>
  )
}
