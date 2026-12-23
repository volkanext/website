import { type ComponentProps } from 'react'

type CardProps = ComponentProps<'article'>

export default function Card({ children, className = '', ...props }: CardProps) {
  return (
    <article
      {...props}
      className={`rounded-[20px] border border-white/10 bg-[#111113]/90 p-7 shadow-[inset_0_1px_0_rgba(255,255,255,0.04),0_24px_48px_-28px_rgba(0,0,0,0.85)] transition-colors hover:border-white/20 ${className}`}
    >
      {children}
    </article>
  )
}
