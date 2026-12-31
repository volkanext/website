'use client'

import type { ComponentProps } from 'react'
import { trackSpotlight } from '@/lib/spotlight'

export default function SpotlightCell(props: ComponentProps<'div'>) {
  return <div {...props} onPointerMove={trackSpotlight} />
}
