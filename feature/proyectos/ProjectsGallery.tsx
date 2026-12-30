'use client'

import { useSearchParams } from 'next/navigation'
import { getArchivePage } from './archive'
import Pagination from './Pagination'
import ProjectCard from './ProjectCard'
import YearFilter from './YearFilter'

export default function ProjectsGallery() {
  const searchParams = useSearchParams()

  return (
    <ProjectsArchive
      anio={searchParams.get('anio') ?? ''}
      pagina={searchParams.get('pagina') ?? '1'}
    />
  )
}

export function ProjectsArchive({ anio = '', pagina = '1' }) {
  const { year, page, total, slice, count } = getArchivePage(anio, pagina)

  return (
    <section
      className="sec relative scroll-mt-19.5 border-t border-(--line) pt-6 pb-14 md:pt-7 md:pb-21"
      aria-labelledby="t-arch"
    >
      <h2 className="mb-5 text-2xl font-bold tracking-[-0.03em] sm:text-[28px]" id="t-arch">
        Archivo de proyectos
      </h2>
      <div className="archive-bar flex flex-col gap-3.5 border-b border-dashed border-(--line-2) pb-5 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-x-6 sm:pb-6.5">
        <YearFilter year={year} />
        <p className="text-sm text-(--muted) tabular-nums sm:text-[14.5px]" aria-live="polite">
          {count}
        </p>
      </div>

      <div className="feed fresh" key={`${year}-${page}`}>
        {slice.length ? (
          slice.map((project) => <ProjectCard key={project.id} project={project} />)
        ) : (
          <p className="feed-empty">Aún no hay proyectos publicados.</p>
        )}
      </div>

      <Pagination year={year} page={page} total={total} />
      <p className="mt-6 text-center text-[13.5px] text-pretty text-(--muted-2) sm:mt-6.5">
        Casos, fechas y resultados referenciales de demostración; reemplázalos por tus proyectos
        reales.
      </p>
    </section>
  )
}
