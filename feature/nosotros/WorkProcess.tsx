import { processSteps } from '@/data/about'

export default function WorkProcess() {
  return (
    <section className="sec">
      <div className="sec-head reveal">
        <h2 className="sec-title">
          Un proceso claro, <span>de la idea al lanzamiento.</span>
        </h2>
      </div>
      <ol className="steps reveal">
        {processSteps.map((step) => (
          <li key={step.title}>
            <em>{step.time}</em>
            <h3>{step.title}</h3>
            <p>{step.description}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}
