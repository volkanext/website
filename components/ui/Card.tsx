'use client'

import type { ComponentProps } from 'react'
import { trackSpotlight } from '@/lib/spotlight'

type CardProps = ComponentProps<'article'>

export default function Card({ children, className = '', ...props }: CardProps) {
  return (
    <article
      {...props}
      onPointerMove={trackSpotlight}
      className={`card rounded-[14px] border border-(--c-bd) ${className}`.trim()}
    >
      {children}
    </article>
  )
}
