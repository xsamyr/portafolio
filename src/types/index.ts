import type { ComponentType, SVGProps } from 'react'

export type IconComponent = ComponentType<SVGProps<SVGSVGElement>>

export interface SocialLink {
  label: string
  href: string
  icon: IconComponent
}

export interface Profile {
  name: string
  shortName: string
  initials: string
  role: string
  headline: string
  description: string
  email: string
  phone: string
  github: string
  linkedin: string
  cvUrl: string
  about: string[]
}

export interface Skill {
  name: string
  icon: IconComponent
}

export interface SkillCategory {
  id: string
  title: string
  icon: IconComponent
  skills: Skill[]
}

export interface Project {
  id: string
  title: string
  description: string
  technologies: string[]
  image: string | null
  demoUrl: string | null
  repoUrl: string | null
}

export type EducationType = 'degree' | 'course' | 'certification'

export interface EducationEntry {
  id: string
  type: EducationType
  title: string
  institution: string
  period: string
  description?: string
}
