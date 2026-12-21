'use client'

import { useState } from 'react'
import { projectFilters, projects, type ProjectFilter } from '@/data/projects'
import ProjectCard from './ProjectCard'

function isVisible(filterId: ProjectFilter['id'], category: string) {
  return filterId === 'all' || filterId === category
}

export default function ProjectsGallery() {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter['id']>('all')
  const visibleProjects = projects.filter((project) => isVisible(activeFilter, project.category))

  return (
    <section aria-label="Portafolio de proyectos">
      <div
        role="group"
        aria-label="Filtrar proyectos"
        className="flex flex-wrap justify-center gap-2 rounded-2xl border border-zinc-200 bg-white/70 p-2"
      >
        {projectFilters.map((filter) => {
          const isActive = filter.id === activeFilter

          return (
            <button
              key={filter.id}
              type="button"
              aria-pressed={isActive}
              onClick={() => setActiveFilter(filter.id)}
              className={`rounded-xl px-4 py-2 text-sm font-semibold whitespace-nowrap transition-colors ${
                isActive
                  ? 'bg-linear-to-r from-orange-500 to-red-600 text-white shadow-sm'
                  : 'text-zinc-600 hover:bg-orange-50 hover:text-orange-700'
              }`}
            >
              {filter.label}
            </button>
          )
        })}
      </div>

      <p className="sr-only" aria-live="polite">
        {visibleProjects.length} proyectos
      </p>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {visibleProjects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  )
}
