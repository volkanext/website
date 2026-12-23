import { ArrowRight } from 'lucide-react'
import Badge from '@/components/ui/Badge'
import Card from '@/components/ui/Card'
import { teamAreas } from '@/data/about'

const TEAM_TITLE_ID = 'team-title'

const BACKEND_NODES = ['Cliente', 'API REST', 'Base de Datos', 'Deploy'] as const
const BACKEND_META = ['Uptime 99.9%', 'Backups diarios', 'Deploy sin downtime'] as const
const FRONTEND_CHIPS = ['Todos', 'Web', 'Mobile', '+2'] as const
const DEVICE_CLASSES = ['h-10 w-7', 'h-12 w-8', 'h-9 w-6'] as const

function BackendVisual() {
  return (
    <div className="mt-6 rounded-2xl border border-white/8 bg-white/[0.02] p-4" aria-hidden="true">
      <div className="flex flex-wrap items-center gap-2">
        {BACKEND_NODES.map((node, index) => (
          <div key={node} className="flex items-center gap-2">
            <span className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-[#17171a] px-3 py-2 text-xs font-semibold text-zinc-300">
              <span
                className={`size-2 rounded-full ${index === 3 ? 'bg-orange-500' : 'bg-emerald-500'}`}
              />
              {node}
            </span>
            {index < BACKEND_NODES.length - 1 && <ArrowRight className="size-3.5 text-zinc-600" />}
          </div>
        ))}
      </div>

      <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-[0.7rem] font-medium text-zinc-500">
        {BACKEND_META.map((item) => (
          <span key={item} className="inline-flex items-center gap-1.5">
            <span className="size-1.5 rounded-full bg-orange-400" />
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}

function FrontendVisual() {
  return (
    <div className="mt-6 rounded-2xl border border-white/8 bg-white/[0.02] p-4" aria-hidden="true">
      <div className="flex items-center gap-2">
        <span className="rounded-lg bg-linear-to-r from-orange-500 to-orange-600 px-3 py-1.5 text-xs font-semibold text-white shadow-[0_4px_14px_rgba(249,115,22,0.3)]">
          Comprar ahora
        </span>
        <span className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-semibold text-zinc-300">
          Ver más
        </span>
        <span className="ml-auto flex h-5 w-9 items-center rounded-full bg-orange-500 p-0.5">
          <span className="ml-auto size-4 rounded-full bg-white" />
        </span>
      </div>

      <div className="mt-3 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-xs text-zinc-500">
        tu@correo.com
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        {FRONTEND_CHIPS.map((chip, index) => (
          <span
            key={chip}
            className={`rounded-full px-3 py-1 text-xs font-medium ${
              index === 0
                ? 'bg-orange-500 text-white'
                : 'border border-white/10 bg-white/5 text-zinc-400'
            }`}
          >
            {chip}
          </span>
        ))}
      </div>

      <div className="mt-3 flex items-end gap-1.5">
        {DEVICE_CLASSES.map((deviceClass) => (
          <span
            key={deviceClass}
            className={`${deviceClass} rounded-t-md border border-white/10 bg-white/10`}
          />
        ))}
        <span className="ml-2 text-[0.7rem] text-zinc-500">Responsive · 3 breakpoints</span>
      </div>
    </div>
  )
}

export default function TeamBento() {
  return (
    <section className="py-10" aria-labelledby={TEAM_TITLE_ID}>
      <div className="mx-auto max-w-3xl text-center">
        <Badge>El equipo</Badge>
        <h2
          id={TEAM_TITLE_ID}
          className="mt-5 text-3xl leading-tight font-bold tracking-tight text-white sm:text-4xl"
        >
          Un equipo compacto,{' '}
          <span className="bg-linear-to-r from-amber-300 via-orange-400 to-orange-500 bg-clip-text text-transparent">
            cero intermediarios
          </span>
        </h2>
        <p className="mt-4 text-base leading-relaxed text-zinc-400">
          Dos áreas, dos especialistas. Las personas que hablan contigo son las mismas que
          programan.
        </p>
      </div>

      <div className="mt-10 grid gap-5 lg:grid-cols-2">
        {teamAreas.map((area) => {
          const Icon = area.icon

          return (
            <Card key={area.id} className="flex flex-col">
              <div className="flex items-center gap-4">
                <span className="grid size-12 shrink-0 place-items-center rounded-xl border border-orange-500/25 bg-orange-500/10 text-orange-400">
                  <Icon aria-hidden="true" className="size-5" strokeWidth={1.8} />
                </span>
                <div>
                  <p className="text-xs font-semibold tracking-widest text-orange-400 uppercase">
                    {area.role}
                  </p>
                  <h3 className="mt-1 text-lg leading-tight font-semibold text-white">
                    {area.title}
                  </h3>
                </div>
              </div>

              {area.variant === 'backend' ? <BackendVisual /> : <FrontendVisual />}

              <p className="mt-5 text-sm leading-6 text-zinc-400">{area.description}</p>

              <div className="mt-auto flex flex-wrap gap-2 pt-5">
                {area.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-medium text-zinc-400"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </Card>
          )
        })}
      </div>
    </section>
  )
}
