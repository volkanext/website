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
      className={`btn inline-flex items-center justify-center gap-2.5 rounded-[10px] border border-transparent font-semibold tracking-[-0.01em] whitespace-nowrap no-underline ${variantClass} ${
        size === 'lg'
          ? 'btn-lg h-[54px] gap-[13px] rounded-xl px-7 text-[17.5px]'
          : 'h-11 px-[19px] text-[14.5px]'
      } ${fullWidth ? 'btn-block w-full' : ''} ${className}`.trim()}
    >
      {children}
      {showArrow && (
        <svg
          className="ic h-[1.1em] w-[1.1em] flex-none"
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
