import type { LucideIcon } from 'lucide-react'

export type AboutPillar = {
  title: string
  description: string
  icon: LucideIcon
  iconName: 'users' | 'code' | 'zap' | 'shield'
}

export type AboutParagraph = {
  before: string
  strong: string
  after: string
}

export type TeamArea = {
  id: string
  role: string
  title: string
  description: string
  icon: LucideIcon
  tags: string[]
  variant: 'backend' | 'frontend'
}

export type ProcessStep = {
  time: string
  title: string
  description: string
}
