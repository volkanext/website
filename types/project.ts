export type ProjectStatus = 'desplegado' | 'en-desarrollo'

export interface Project {
  id: string
  type: string
  title: string
  description: string
  stack: string[]
  result: string
  fecha: string
  url: string
  imagen?: string
  estado: ProjectStatus
}
