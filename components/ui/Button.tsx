import Link from 'next/link'
import { type ComponentProps, type ReactNode } from 'react'

type ButtonVariant = 'primary' | 'secondary'

type LinkButtonProps = Omit<ComponentProps<typeof Link>, 'className'> & {
  variant?: ButtonVariant
  size?: 'default' | 'lg'
  showArrow?: boolean
  fullWidth?: boolean
  className?: string
  children: ReactNode
}

export default function Button({
  children,
  variant = 'primary',
  size = 'default',
  showArrow = false,
  fullWidth = false,
  className = '',
  ...props
}: LinkButtonProps) {
  const variantClass = variant === 'primary' ? 'btn-primary' : 'btn-glass'

  return (
    <Link
      {...props}
      className={`btn ${variantClass} ${size === 'lg' ? 'btn-lg' : ''} ${
        fullWidth ? 'btn-block' : ''
      } ${className}`.trim()}
    >
      {children}
      {showArrow && (
        <svg
          className="ic"
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
        >
          <path d="M5 12h14" strokeWidth="1.8" strokeLinecap="round" />
          <path d="m12 5 7 7-7 7" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
    </Link>
  )
}
