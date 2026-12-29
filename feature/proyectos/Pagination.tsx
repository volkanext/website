import Link from 'next/link'
import { SiteIcon } from '@/components/ui/SiteIcon'
import { archiveHref } from './archive'

type PaginationProps = { year: string; page: number; total: number }

export default function Pagination({ year, page, total }: PaginationProps) {
  return (
    <nav
      className="pages mt-8 flex flex-wrap items-center justify-center gap-1.5 sm:mt-8.5 sm:gap-2"
      aria-label="Páginas de proyectos"
      hidden={total < 2}
    >
      {page > 1 ? (
        <Link href={archiveHref(year, page - 1)} rel="prev" aria-label="Página anterior">
          <SiteIcon name="left" />
          <span className="hidden sm:inline">Anterior</span>
        </Link>
      ) : (
        <span className="off" aria-hidden="true">
          <SiteIcon name="left" />
          <span className="hidden sm:inline">Anterior</span>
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
          <span className="hidden sm:inline">Siguiente</span>
          <SiteIcon name="right" />
        </Link>
      ) : (
        <span className="off" aria-hidden="true">
          <span className="hidden sm:inline">Siguiente</span>
          <SiteIcon name="right" />
        </span>
      )}
    </nav>
  )
}
