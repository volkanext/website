import { type ComponentProps, type ReactNode } from 'react'

type BadgeProps = Omit<ComponentProps<'span'>, 'children'> & {
  children: ReactNode
  showDot?: boolean
}

export default function Badge({ children, className, showDot = true, ...props }: BadgeProps) {
  return (
    <span
      {...props}
      className={`text-md inline-flex items-center gap-2.5 rounded-full border border-orange-100 bg-orange-50/80 px-4 py-1.5 font-bold tracking-wider text-orange-700 uppercase ${className ?? ''}`}
    >
      {showDot && (
        <span
          aria-hidden="true"
          className="relative flex h-2.5 w-2.5 items-center justify-center rounded-full bg-orange-500/20"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-orange-600" />
        </span>
      )}
      {children}
    </span>
  )
}
