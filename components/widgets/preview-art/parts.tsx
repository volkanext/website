import type { ReactNode } from 'react'

export const times = (n: number, fn: (i: number) => ReactNode) =>
  Array.from({ length: n }, (_, i) => fn(i))

export function TopBar() {
  return (
    <div className="pv-top">
      <b />
      <span />
      <span />
      <em />
    </div>
  )
}

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="pv-app">
      <aside>
        <b />
        <i />
        <i />
        <i />
        <i />
      </aside>
      <div>
        <div className="pv-kpis">
          <span />
          <span />
          <span />
        </div>
        {children}
      </div>
    </div>
  )
}
