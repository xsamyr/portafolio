import {
  ArrowLeftRight,
  Atom,
  Boxes,
  Braces,
  Code,
  Database,
  FileCode2,
  FileType2,
  GitBranch,
  Globe,
  Hexagon,
  Layers,
  Palette,
  RefreshCw,
  Server,
  Shapes,
  Terminal,
  Wind,
} from 'lucide-react'
import { GithubIcon } from '@/components/icons/BrandIcons'
import type { SkillCategory } from '@/types'

export const skillCategories: SkillCategory[] = [
  {
    id: 'frontend',
    title: 'Frontend',
    icon: Code,
    skills: [
      { name: 'HTML', icon: Braces },
      { name: 'CSS', icon: Palette },
      { name: 'JavaScript', icon: FileCode2 },
      { name: 'TypeScript', icon: FileType2 },
      { name: 'React', icon: Atom },
      { name: 'Next.js', icon: Layers },
      { name: 'Tailwind CSS', icon: Wind },
    ],
  },
  {
    id: 'librerias',
    title: 'Librerías',
    icon: Boxes,
    skills: [
      { name: 'Redux Toolkit', icon: RefreshCw },
      { name: 'Zustand', icon: Boxes },
      { name: 'TanStack Query', icon: Globe },
      { name: 'Axios', icon: ArrowLeftRight },
      { name: 'shadcn/ui', icon: Shapes },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    icon: Server,
    skills: [
      { name: 'Node.js', icon: Hexagon },
      { name: 'Express', icon: Terminal },
      { name: 'NestJS', icon: Server },
    ],
  },
  {
    id: 'bases-de-datos',
    title: 'Bases de datos',
    icon: Database,
    skills: [
      { name: 'PostgreSQL', icon: Database },
      { name: 'MySQL', icon: Database },
      { name: 'MariaDB', icon: Database },
      { name: 'SQL Server', icon: Database },
    ],
  },
  {
    id: 'herramientas',
    title: 'Herramientas',
    icon: GitBranch,
    skills: [
      { name: 'Git', icon: GitBranch },
      { name: 'GitHub', icon: GithubIcon },
      { name: 'VS Code', icon: Code },
    ],
  },
]
