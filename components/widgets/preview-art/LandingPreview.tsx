import type { LucideIcon } from 'lucide-react'
import { TopBar } from './parts'

export default function LandingPreview({ icon: Icon }: { icon?: LucideIcon }) {
  return (
    <>
      <TopBar />
      <div className="pv-land">
        <div>
          <small />
          <i className="w90 big" />
          <i className="w70 big" />
          <i className="w60" />
          <u />
        </div>
        <s>{Icon ? <Icon className="" strokeWidth={1.8} aria-hidden="true" /> : null}</s>
      </div>
    </>
  )
}
