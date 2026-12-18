import Link from 'next/link'
import { type ComponentProps } from 'react'

type LinkButtonProps = Omit<ComponentProps<typeof Link>, 'className'> & {
  showArrow?: boolean
}

export default function Button({ children, showArrow = true, ...props }: LinkButtonProps) {
  return (
    <Link
      {...props}
      className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-linear-to-r from-orange-500 to-red-600 px-4 py-2.5 text-sm font-semibold whitespace-nowrap text-white shadow-[0_8px_20px_rgba(249,115,22,0.28)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(249,115,22,0.38)] active:translate-y-0"
    >
      {children}
      {showArrow && (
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
