import Badge from '@/components/ui/Badge'
import Card from '@/components/ui/Card'
import { processSteps } from '@/data/about'

const PROCESS_TITLE_ID = 'process-title'

export default function WorkProcess() {
  return (
    <section className="py-10" aria-labelledby={PROCESS_TITLE_ID}>
      <div className="mx-auto max-w-3xl text-center">
        <Badge>Cómo trabajamos</Badge>
        <h2
          id={PROCESS_TITLE_ID}
          className="mt-5 text-3xl leading-tight font-bold tracking-tight text-white sm:text-4xl"
        >
          Un proceso claro, de la idea al lanzamiento
        </h2>
      </div>

      <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {processSteps.map((step, index) => (
          <li key={step.title}>
            <Card className="flex h-full flex-col">
              <span className="text-xs font-semibold tracking-wider text-orange-400 uppercase">
                {step.time}
              </span>
              <span className="mt-4 grid size-10 place-items-center rounded-full border border-orange-500/25 bg-orange-500/10 text-lg font-bold text-orange-400">
                {index + 1}
              </span>
              <h3 className="mt-4 text-lg font-semibold text-white">{step.title}</h3>
              <p className="mt-2 text-sm leading-6 text-zinc-400">{step.description}</p>
            </Card>
          </li>
        ))}
      </ol>
    </section>
  )
}
