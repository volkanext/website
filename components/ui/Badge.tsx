import Link from 'next/link'
import { type ComponentProps, type ReactNode } from 'react'

type BadgeProps = Omit<ComponentProps<'span'>, 'children'> & {
  children: ReactNode
  showDot?: boolean
  staticStyle?: boolean
  href?: string
}

export default function Badge({
  children,
  className = '',
  showDot = true,
  staticStyle = false,
  href,
  ...props
}: BadgeProps) {
  const content = (
    <>
      {showDot && <i className="dot" aria-hidden="true" />}
      {children}
    </>
  )
  const classes =
    `badge inline-flex items-center gap-2.5 min-h-[33px] rounded-full border border-[var(--line-2)] px-[15px] py-1 pl-[14px] text-[14.5px] font-medium text-[var(--muted)] ${staticStyle ? 'badge-static' : ''} ${className}`.trim()

  if (href) {
    return (
      <Link href={href} className={classes}>
        {content}
      </Link>
    )
  }

  return (
    <span {...props} className={classes}>
      {content}
    </span>
  )
}
