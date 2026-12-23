import { type ComponentProps, type ReactNode } from 'react'

type BadgeProps = Omit<ComponentProps<'span'>, 'children'> & {
  children: ReactNode
  showDot?: boolean
}

export default function Badge({ children, className, showDot = true, ...props }: BadgeProps) {
  return (
    <span
      {...props}
      className={`inline-flex items-center gap-2.5 rounded-full border border-orange-500/30 bg-orange-500/10 px-4 py-1.5 text-xs font-semibold tracking-[0.12em] text-orange-300 uppercase sm:text-sm ${className ?? ''}`}
    >
      {showDot && (
        <span
          aria-hidden="true"
          className="relative flex size-2.5 items-center justify-center rounded-full bg-orange-500/25"
        >
          <span className="size-1.5 rounded-full bg-orange-400 shadow-[0_0_8px_rgba(251,146,60,0.9)]" />
        </span>
      )}
      {children}
    </span>
  )
}
