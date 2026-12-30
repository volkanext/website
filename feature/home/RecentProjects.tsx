import Link from 'next/link'
import { SiteIcon } from '@/components/ui/SiteIcon'
import { sortedProjects } from '@/data/projects'
import ProjectCard from '@/feature/proyectos/ProjectCard'

export default function RecentProjects() {
  return (
    <section className="sec">
      <div className="sec-head reveal">
        <h2 className="sec-title">
          Proyectos recientes, <span>construidos desde cero con tecnologias modernas.</span>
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
  )
}
