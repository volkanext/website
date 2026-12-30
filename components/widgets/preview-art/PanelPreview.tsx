import { AppShell } from './parts'

export default function PanelPreview() {
  return (
    <AppShell>
      <div className="pv-chart">
        {[38, 52, 46, 70, 58, 82, 66, 92].map((h) => (
          <i key={h} style={{ ['--h' as string]: `${h}%` }} />
        ))}
      </div>
    </AppShell>
  )
}
