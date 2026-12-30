'use client'

import { type ComponentProps, type PointerEvent } from 'react'

type CardProps = ComponentProps<'article'>

export default function Card({ children, className = '', ...props }: CardProps) {
  function handlePointerMove(event: PointerEvent<HTMLElement>) {
    const rect = event.currentTarget.getBoundingClientRect()
    event.currentTarget.style.setProperty('--mx', `${event.clientX - rect.left}px`)
    event.currentTarget.style.setProperty('--my', `${event.clientY - rect.top}px`)
  }

  return (
    <article
      {...props}
      onPointerMove={handlePointerMove}
      className={`card rounded-[14px] border border-(--c-bd) ${className}`.trim()}
    >
      {children}
    </article>
  )
}
