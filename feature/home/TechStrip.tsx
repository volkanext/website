import BrandMark from '@/components/ui/BrandMark'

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

export default function TechStrip() {
  return (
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
  )
}
