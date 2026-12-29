'use client'

import { Fragment, useEffect, useState } from 'react'
import { Check } from 'lucide-react'
import { SiteIcon, type SiteIconName } from '@/components/ui/SiteIcon'

type FlowStep = {
  icon: SiteIconName
  title: string
  subtitle: string
}

const FLOW_STEPS: readonly FlowStep[] = [
  { icon: 'monitor', title: 'Cliente', subtitle: 'Request HTTPS' },
  { icon: 'plug', title: 'API REST', subtitle: 'Node · Express' },
  { icon: 'db', title: 'Datos', subtitle: 'PostgreSQL' },
  { icon: 'rocket', title: 'Deploy', subtitle: 'Docker · CI/CD' }
]

const FLOW_META = ['Backups programados', 'Deploy sin cortes', 'Logs y monitoreo'] as const
const STEP_INTERVAL_MS = 2000

export default function BackendVisual() {
  const [activeStep, setActiveStep] = useState(0)

  useEffect(() => {
    const timer = window.setInterval(() => {
      if (!document.hidden) {
        setActiveStep((current) => (current + 1) % (FLOW_STEPS.length + 1))
      }
    }, STEP_INTERVAL_MS)
    return () => window.clearInterval(timer)
  }, [])

  return (
    <div className="visual h-auto min-h-[232px]" aria-hidden="true">
      <div className="flow">
        <div className="flex w-full flex-col items-center gap-2 lg:flex-row lg:justify-center lg:gap-0">
          {FLOW_STEPS.map((step, index) => {
            const isDone = index < activeStep
            const isActive = index === activeStep
            const stateClass = isActive
              ? 'border-orange-500/70'
              : isDone
                ? 'border-orange-500/25'
                : 'border-white/10'
            const iconClass = isActive
              ? 'text-orange-400 drop-shadow-[0_0_8px_rgba(251,146,60,0.7)]'
              : isDone
                ? 'text-emerald-400'
                : 'text-zinc-500'

            return (
              <Fragment key={step.title}>
                <div
                  data-active={isActive}
                  className={`flow-beam relative flex w-full min-w-0 items-center gap-3 rounded-xl border bg-[#121215] px-4 py-3 transition-colors duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] lg:w-auto lg:flex-1 lg:gap-1.5 lg:px-2 lg:py-2.5 ${stateClass}`}
                >
                  <span className="relative grid size-9 shrink-0 place-items-center rounded-lg border border-white/5 bg-white/[0.03] lg:size-6">
                    <SiteIcon
                      name={step.icon}
                      className={`transition-[color,filter] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${iconClass}`}
                    />
                    <span
                      className={`absolute -right-1.5 -bottom-1.5 grid size-4 place-items-center rounded-full bg-emerald-500 text-zinc-950 shadow transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] lg:-right-1 lg:-bottom-1 lg:size-3.5 ${
                        isDone ? 'scale-100 opacity-100' : 'scale-75 opacity-0'
                      }`}
                    >
                      <Check className="size-2.5" strokeWidth={3} />
                    </span>
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[13px] leading-tight font-semibold text-zinc-100 lg:text-[11px]">
                      {step.title}
                    </span>
                    <span className="block text-[11px] leading-tight text-zinc-500 transition-colors duration-700 lg:text-[9.5px]">
                      {step.subtitle}
                    </span>
                  </span>
                </div>
                {index < FLOW_STEPS.length - 1 && (
                  <span className="relative mx-auto h-3 w-[1.5px] shrink-0 overflow-hidden rounded-full bg-zinc-800 lg:mx-0 lg:h-[1.5px] lg:w-2.5">
                    <span
                      className={`absolute inset-0 bg-orange-500/80 transition-opacity duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isDone ? 'opacity-100' : 'opacity-0'
                      }`}
                    />
                    <span
                      className={`absolute inset-0 transition-opacity duration-500 ${
                        isActive ? 'opacity-100' : 'opacity-0'
                      }`}
                    >
                      <span className="flow-spark" />
                    </span>
                  </span>
                )}
              </Fragment>
            )
          })}
        </div>
      </div>
      <div className="flow-meta">
        {FLOW_META.map((item) => (
          <span key={item}>{item}</span>
        ))}
      </div>
    </div>
  )
}
