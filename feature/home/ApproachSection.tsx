import Link from 'next/link'
import Button from '@/components/ui/Button'
import { BrandMark } from '@/components/ui/Logo'
import { SiteIcon } from '@/components/widgets/inventory-preview/InventoryPreview'
import { sortedProjects } from '@/data/projects'
import ProjectCard from '@/feature/proyectos/ProjectCard'

const HOME_TECH = [
  ['react', 'React'],
  ['nextjs', 'Next.js'],
  ['typescript', 'TypeScript'],
  ['node', 'Node.js'],
  ['express', 'Express'],
  ['tailwind', 'Tailwind CSS'],
  ['postgres', 'PostgreSQL'],
  ['mongodb', 'MongoDB'],
  ['docker', 'Docker']
] as const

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

export default function ApproachSection() {
  return (
    <>
      <section className="stack">
        <p>Tecnología moderna y probada en cada proyecto</p>
        <ul className="tech">
          {HOME_TECH.map(([brand, label]) => (
            <li key={brand}>
              <BrandMark name={brand} /> {label}
            </li>
          ))}
        </ul>
      </section>

      <section className="sec">
        <div className="sec-head reveal">
          <h2 className="sec-title">
            Trabajo reciente, <span>con lo que construimos y con qué.</span>
          </h2>
        </div>
        <div className="latest reveal">
          {sortedProjects.slice(0, 2).map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
        <div className="sec-more reveal">
          <Link className="btn btn-glass" href="/proyectos">
            Ver todos los proyectos <SiteIcon name="arrow" />
          </Link>
        </div>
      </section>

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

      <section className="sec cta-final">
        <h2 className="reveal">Construyamos el software que tu negocio merece.</h2>
        <p className="reveal">
          Cuéntanos qué necesitas y recibe una propuesta con alcance, tiempos y precio. Sin
          compromiso.
        </p>
        <div className="hero-actions reveal">
          <Button href="/contacto" size="lg" showArrow>
            Cotizar mi proyecto
          </Button>
          <Button href="/nosotros" variant="secondary" size="lg">
            Conocer al equipo
          </Button>
        </div>
      </section>
    </>
  )
}
