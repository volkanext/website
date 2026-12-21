import { type ComponentProps } from 'react'

type CardProps = ComponentProps<'article'>

export default function Card({ children, className = '', ...props }: CardProps) {
  return (
    <article
      {...props}
      className={`rounded-[20px] border border-zinc-200 bg-white p-7 shadow-[0_1px_3px_rgba(24,24,27,0.06)] transition-shadow hover:shadow-md ${className}`}
    >
      {children}
    </article>
  )
}
