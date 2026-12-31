import { PreviewArt } from './PreviewArt'
import type { LucideIcon } from 'lucide-react'
import type { PreviewKind } from '@/types/service'

export function Shot({
  url = '',
  kind,
  icon
}: {
  url?: string
  kind: PreviewKind
  icon?: LucideIcon
}) {
  return (
    <figure className="shot">
      <div className="shot-bar">
        <span className="lights" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span>{url}</span>
      </div>
      <div className={kind === 'api' ? 'pv p-0' : 'pv'} aria-hidden="true">
        <PreviewArt kind={kind} icon={icon} />
      </div>
    </figure>
  )
}
