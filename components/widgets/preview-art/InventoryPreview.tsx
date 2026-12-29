import { AppShell, times } from './parts'

export default function InventoryPreview() {
  return (
    <AppShell>
      <div className="pv-rows">
        {times(4, (i) => (
          <p key={i}>
            <i />
            <i />
            <u className={i === 1 ? 'warn' : 'ok'} />
          </p>
        ))}
      </div>
    </AppShell>
  )
}
