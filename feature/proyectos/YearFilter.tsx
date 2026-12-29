import Link from 'next/link'
import { YEARS, archiveHref } from './archive'

export default function YearFilter({ year }: { year: string }) {
  return (
    <nav
      className="seg-nav flex max-w-full scrollbar-none gap-0.5 overflow-x-auto rounded-xl border border-(--c-bd) bg-(--c-bg-soft) p-1"
      aria-label="Filtrar proyectos por año"
    >
      <Link
        className="inline-flex min-h-9.5 flex-none items-center rounded-[9px] px-3.5 text-sm font-medium text-(--muted) sm:px-4 sm:text-[14.5px]"
        href={archiveHref('', 1)}
        aria-current={!year ? 'true' : undefined}
      >
        Todos
      </Link>
      {YEARS.map((item) => (
        <Link
          key={item}
          className="inline-flex min-h-9.5 flex-none items-center rounded-[9px] px-3.5 text-sm font-medium text-(--muted) sm:px-4 sm:text-[14.5px]"
          href={archiveHref(item, 1)}
          aria-current={year === item ? 'true' : undefined}
        >
          {item}
        </Link>
      ))}
    </nav>
  )
}
