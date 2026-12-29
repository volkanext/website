const STATS = [
  {
    label: 'Equipo de',
    value: '2',
    unit: '',
    note: 'desarrolladores full-stack que atienden tu proyecto'
  },
  {
    label: 'Landing lista en',
    value: '1–2',
    unit: 'sem.',
    note: 'según contenido y número de secciones'
  },
  {
    label: 'E-commerce o sistema en',
    value: '4–8',
    unit: 'sem.',
    note: 'con demos semanales durante el desarrollo'
  },
  {
    label: 'Propuesta en',
    value: '24–48',
    unit: 'h',
    note: 'hábiles desde que nos cuentas tu idea'
  }
] as const

export default function StatsSection() {
  return (
    <section className="sec" aria-label="Volkanext en cifras">
      <div className="stats reveal">
        {STATS.map((stat) => (
          <div className="stat" key={stat.label}>
            <span>{stat.label}</span>
            <b>
              {stat.value}
              {stat.unit && <em>{stat.unit}</em>}
            </b>
            <p>{stat.note}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
