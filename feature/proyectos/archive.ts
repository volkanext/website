import { sortedProjects } from '@/data/projects'

const PER_PAGE = 3

export const YEARS = Array.from(new Set(sortedProjects.map((project) => project.fecha.slice(0, 4))))

export function archiveHref(year: string, page: number) {
  const params = new URLSearchParams()
  if (year) params.set('anio', year)
  if (page > 1) params.set('pagina', String(page))
  const query = params.toString()
  return `/proyectos${query ? `?${query}` : ''}`
}

export function getArchivePage(yearParam: string, pageParam: string) {
  const year = YEARS.includes(yearParam) ? yearParam : ''
  const list = year
    ? sortedProjects.filter((project) => project.fecha.startsWith(year))
    : sortedProjects
  const total = Math.max(1, Math.ceil(list.length / PER_PAGE))
  const parsed = Number.parseInt(pageParam, 10)
  const page = Math.min(total, Math.max(1, Number.isNaN(parsed) ? 1 : parsed))
  const from = (page - 1) * PER_PAGE
  const slice = list.slice(from, from + PER_PAGE)
  const count = list.length
    ? `Proyectos ${from + 1}${slice.length > 1 ? `–${from + slice.length}` : ''} de ${list.length}`
    : ''

  return { year, page, total, slice, count }
}
