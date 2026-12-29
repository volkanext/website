'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { mainNavigation } from '@/data/navigation'

function Chevron({ direction }: { direction: 'left' | 'right' }) {
  return (
    <svg className="ic" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor">
      <path
        d={direction === 'left' ? 'm15 18-6-6 6-6' : 'm9 18 6-6-6-6'}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export default function PagePager() {
  const pathname = usePathname()
  const index = mainNavigation.findIndex((item) => item.href === pathname)
  const currentIndex = index >= 0 ? index : 0
  const prev = mainNavigation[currentIndex - 1]
  const next = mainNavigation[currentIndex + 1]

  return (
    <nav
      className="pager mt-11 grid items-center gap-4 border-t border-dashed border-(--line-2) px-0.5 pt-7 pb-3"
      aria-label="Página anterior y siguiente"
    >
      {prev ? (
        <Link className="pager-link prev" href={prev.href}>
          <span className="circle">
            <Chevron direction="left" />
          </span>
          <span>
            <small>Anterior</small>
            <b>{prev.label}</b>
          </span>
        </Link>
      ) : (
        <span />
      )}
      <div className="pager-mid flex flex-col items-center gap-2.5">
        <span className="count text-[12.5px] tracking-[0.04em] text-(--muted) tabular-nums">
          {currentIndex + 1} / {mainNavigation.length}
        </span>
        <span className="dots flex">
          {mainNavigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              data-route={item.href}
              aria-label={item.label}
              aria-current={item.href === pathname ? 'page' : undefined}
            />
          ))}
        </span>
      </div>
      {next ? (
        <Link className="pager-link next" href={next.href}>
          <span>
            <small>Siguiente</small>
            <b>{next.label}</b>
          </span>
          <span className="circle">
            <Chevron direction="right" />
          </span>
        </Link>
      ) : (
        <span />
      )}
    </nav>
  )
}
