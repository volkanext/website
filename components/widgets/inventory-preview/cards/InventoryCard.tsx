import { memo } from 'react'
import { inventoryItems, type InventoryItem } from '@/data/inventory-preview'
import Ping from '../shared/Ping'
import WindowHead from '../shared/WindowHead'

const bodyClass = 'flex min-h-0 flex-1 flex-col gap-[11px] p-4'

const thumbnailClasses = {
  zinc: 'bg-linear-to-br from-zinc-500 to-zinc-700',
  orange: 'bg-linear-to-br from-orange-400/70 to-orange-500/30',
  red: 'bg-linear-to-br from-[#E0293F]/65 to-[#E0293F]/20'
} satisfies Record<InventoryItem['thumbnailTone'], string>

const InventoryCard = memo(function InventoryCard(_props: { isActive: boolean }) {
  return (
    <>
      <WindowHead title="inventario-sync" />
      <div className={bodyClass}>
        <div className="flex items-center gap-2.25 rounded-[11px] border border-white/8 bg-white/[0.03] px-3 py-2.25 text-[0.76rem] text-zinc-300">
          <Ping delay="-0.9s" />
          <span>
            <b className="font-semibold text-zinc-100">Sincronización en tiempo real</b>{' '}
            <em className="text-zinc-500 not-italic">• 1,240 SKUs</em>
          </span>
        </div>
        <ul className="flex flex-1 flex-col justify-center gap-2">
          {inventoryItems.map((item) => (
            <li
              key={item.name}
              className="flex items-center gap-2.75 rounded-xl border border-white/8 bg-white/[0.03] px-3 py-2.25"
            >
              <span
                className={`size-8.5 shrink-0 rounded-[9px] ${thumbnailClasses[item.thumbnailTone]}`}
              />
              <span className="min-w-0 flex-1">
                <b className="block truncate text-[0.82rem] leading-tight text-zinc-100">
                  {item.name}
                </b>
                <em className="text-[0.7rem] text-zinc-500 not-italic">{item.stock}</em>
              </span>
              <span
                className={`rounded-full border px-2.25 py-1 text-[0.68rem] font-bold tracking-[0.02em] whitespace-nowrap ${
                  item.tone === 'ok'
                    ? 'border-emerald-500/25 bg-emerald-500/10 text-emerald-400'
                    : 'border-orange-500/30 bg-orange-500/10 text-orange-300'
                }`}
              >
                {item.status}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </>
  )
})

export default InventoryCard
