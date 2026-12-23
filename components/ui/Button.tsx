import Link from 'next/link'
import { type ComponentProps } from 'react'

type ButtonVariant = 'primary' | 'secondary'

type LinkButtonProps = Omit<ComponentProps<typeof Link>, 'className'> & {
  variant?: ButtonVariant
  showArrow?: boolean
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'border border-orange-400/30 bg-linear-to-r from-orange-500 to-orange-600 text-white shadow-[0_8px_24px_rgba(249,115,22,0.32)] hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(249,115,22,0.45)] active:translate-y-0',
  secondary:
    'border border-white/10 bg-white/[0.04] text-zinc-100 hover:border-white/20 hover:bg-white/[0.08] active:bg-white/10'
}

export default function Button({
  children,
  variant = 'primary',
  showArrow,
  ...props
}: LinkButtonProps) {
  const shouldShowArrow = showArrow ?? variant === 'primary'

  return (
    <Link
      {...props}
      className={`inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-base font-semibold whitespace-nowrap transition-all duration-200 ${variantClasses[variant]}`}
    >
      {children}
      {shouldShowArrow && (
        <svg
          aria-hidden="true"
          className="size-4"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-6-6 6 6-6 6" />
        </svg>
      )}
    </Link>
  )
}
