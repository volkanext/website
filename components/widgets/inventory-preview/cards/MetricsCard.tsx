import { memo } from 'react'
import { metrics } from '@/data/inventory-preview'
import Ping from '../shared/Ping'
import WindowHead from '../shared/WindowHead'

function MetricBar({
  label,
  value,
  width,
  delay
}: {
  label: string
  value: string
  width: string
  delay: string
}) {
  return (
    <div className="rounded-xl border border-white/8 bg-white/[0.03] px-3.25 py-3">
      <div className="mb-2 flex items-baseline justify-between">
        <span className="text-[0.76rem] text-zinc-400">{label}</span>
        <b className="font-mono text-[1.02rem] font-bold tracking-[-0.01em] text-zinc-100">
          {value}
        </b>
      </div>
      <div className="h-1.75 overflow-hidden rounded-full bg-white/8">
        <span
          className="relative block h-full overflow-hidden rounded-full bg-linear-to-r from-orange-400 to-orange-600 after:absolute after:inset-0 after:animate-shine after:bg-linear-to-r after:from-transparent after:via-white/45 after:to-transparent after:content-[''] motion-reduce:after:animate-none"
          style={{ width, animationDelay: delay }}
        />
      </div>
    </div>
  )
}

const MetricsCard = memo(function MetricsCard(_props: { isActive: boolean }) {
  return (
    <>
      <WindowHead title="https://volkanext.com" withLock />
      <div className="flex min-h-0 flex-1 flex-col gap-2.75 p-4">
        <MetricBar label="Conversión" value="4.8%" width="62%" delay="0s" />
        <MetricBar label="Tiempo de carga" value="0.6s" width="88%" delay="-1.3s" />

        <div className="mt-0.5 grid grid-cols-4 gap-1.75">
          {metrics.map((metric) => (
            <span
              key={metric.label}
              className="flex flex-col gap-px rounded-[9px] border border-white/8 bg-white/[0.03] px-1 py-1.75 text-center text-[0.72rem] leading-tight font-semibold text-zinc-200"
            >
              <b className="text-[0.56rem] font-bold tracking-[0.08em] text-zinc-500 uppercase">
                {metric.label}
              </b>
              {metric.value}
            </span>
          ))}
        </div>

        <div className="mt-auto flex items-center gap-2 pt-3.5 text-[0.74rem] text-zinc-400">
          <Ping delay="-1.6s" />
          <span>
            Core Web Vitals en verde{' '}
            <em className="font-semibold text-orange-400 not-italic">· 100/100</em>
          </span>
        </div>
      </div>
    </>
  )
})

export default MetricsCard
