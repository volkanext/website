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
  const classes = `badge ${staticStyle ? 'badge-static' : ''} ${className}`.trim()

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
