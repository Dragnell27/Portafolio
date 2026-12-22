import type { LucideIcon } from 'lucide-react'

export interface NavItem {
  id: string
  label: string
  href: string
}

export type TechCategory = 'Backend' | 'Frontend' | 'Bases de datos' | 'Herramientas y ecosistema'

export interface Technology {
  name: string
  category: TechCategory
  icon: string
}

export interface Specialty {
  id: string
  icon: LucideIcon
  name: string
  description: string
  relatedTech?: string[]
  note?: string
}

export interface AboutHighlight {
  icon: LucideIcon
  title: string
  description: string
}

export interface ProjectLink {
  label: string
  href: string
}

export interface Project {
  id: string
  index: string
  tag: string
  name: string
  type: string
  description: string
  features: string[]
  technologies: string[]
  role: string
  highlights: string[]
  links: ProjectLink[]
  image: string
  imageIsMockup: boolean
  layout: 'image-left' | 'image-right' | 'image-wide'
}

export interface Experience {
  id: string
  company: string
  role: string
  period: string
  description: string
  responsibilities: string[]
  technologies: string[]
}

export interface SocialLink {
  label: string
  href: string
  icon: LucideIcon
}
