'use client'

import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { SiteIcon } from '@/components/widgets/inventory-preview/InventoryPreview'
import { sortedProjects } from '@/data/projects'
import ProjectCard from './ProjectCard'

const PROYECTOS_POR_PAGINA = 3
const YEARS = Array.from(new Set(sortedProjects.map((project) => project.fecha.slice(0, 4))))

function archiveHref(year: string, page: number) {
  const params = new URLSearchParams()
  if (year) params.set('anio', year)
  if (page > 1) params.set('pagina', String(page))
  const query = params.toString()
  return `/proyectos${query ? `?${query}` : ''}`
}

export default function ProjectsGallery() {
  const searchParams = useSearchParams()
  const yearParam = searchParams.get('anio') ?? ''
  const year = YEARS.includes(yearParam) ? yearParam : ''
  const list = year
    ? sortedProjects.filter((project) => project.fecha.startsWith(year))
    : sortedProjects
  const total = Math.max(1, Math.ceil(list.length / PROYECTOS_POR_PAGINA))
  const parsedPage = Number.parseInt(searchParams.get('pagina') ?? '1', 10)
  const page = Math.min(total, Math.max(1, Number.isNaN(parsedPage) ? 1 : parsedPage))
  const from = (page - 1) * PROYECTOS_POR_PAGINA
  const slice = list.slice(from, from + PROYECTOS_POR_PAGINA)

  return (
    <section className="sec archive" aria-labelledby="t-arch">
      <h2 className="sr" id="t-arch">
        Archivo de proyectos
      </h2>
      <div className="archive-bar">
        <nav className="seg-nav" aria-label="Filtrar proyectos por año">
          <Link href={archiveHref('', 1)} aria-current={!year ? 'true' : undefined}>
            Todos
          </Link>
          {YEARS.map((item) => (
            <Link
              key={item}
              href={archiveHref(item, 1)}
              aria-current={year === item ? 'true' : undefined}
            >
              {item}
            </Link>
          ))}
        </nav>
        <p className="archive-count" aria-live="polite">
          {list.length
            ? `Proyectos ${from + 1}${slice.length > 1 ? `–${from + slice.length}` : ''} de ${list.length}`
            : ''}
        </p>
      </div>

      <div className="feed fresh" key={`${year}-${page}`} tabIndex={-1}>
        {slice.length ? (
          slice.map((project) => <ProjectCard key={project.id} project={project} />)
        ) : (
          <p className="feed-empty">Aún no hay proyectos publicados.</p>
        )}
      </div>

      <nav className="pages" aria-label="Páginas de proyectos" hidden={total < 2}>
        {page > 1 ? (
          <Link href={archiveHref(year, page - 1)} rel="prev" aria-label="Página anterior">
            <SiteIcon name="left" />
            <span className="word">Anterior</span>
          </Link>
        ) : (
          <span className="off" aria-hidden="true">
            <SiteIcon name="left" />
            <span className="word">Anterior</span>
          </span>
        )}
        {Array.from({ length: total }, (_, index) => (
          <Link
            key={index}
            href={archiveHref(year, index + 1)}
            aria-label={`Página ${index + 1}`}
            aria-current={index + 1 === page ? 'page' : undefined}
          >
            {index + 1}
          </Link>
        ))}
        {page < total ? (
          <Link href={archiveHref(year, page + 1)} rel="next" aria-label="Página siguiente">
            <span className="word">Siguiente</span>
            <SiteIcon name="right" />
          </Link>
        ) : (
          <span className="off" aria-hidden="true">
            <span className="word">Siguiente</span>
            <SiteIcon name="right" />
          </span>
        )}
      </nav>
      <p className="demo-note">
        Casos, fechas y resultados referenciales de demostración; reemplázalos por tus proyectos
        reales.
      </p>
    </section>
  )
}
