import Image from 'next/image'
import { ExternalLink, FolderGit2 } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { buttonVariants } from '@/components/ui/button'
import { GithubIcon } from '@/components/icons/BrandIcons'
import { Reveal } from '@/components/shared/Reveal'
import { cn } from '@/lib/utils'
import type { Project } from '@/types'

interface ProjectCardProps {
  project: Project
  delay?: number
}

export function ProjectCard({ project, delay = 0 }: ProjectCardProps) {
  const hasLinks = project.demoUrl !== null || project.repoUrl !== null

  return (
    <Reveal delay={delay} className="h-full">
      <article className="glass group flex h-full flex-col overflow-hidden rounded-2xl transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-[0_0_28px_-8px_var(--glow-violet)]">
        <div className="relative aspect-video overflow-hidden border-b border-border bg-surface">
          {project.image ? (
            <Image
              src={project.image}
              alt={`Captura del proyecto ${project.title}`}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="tech-grid flex h-full flex-col items-center justify-center gap-3">
              <FolderGit2 className="size-8 text-muted-foreground/50" />
              <span className="text-[0.65rem] tracking-[0.3em] text-muted-foreground/50 uppercase">
                Sin captura
              </span>
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-card/70 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        </div>

        <div className="flex flex-1 flex-col p-6">
          <h3 className="font-heading text-lg font-semibold">
            {project.title}
          </h3>
          <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
            {project.description}
          </p>

          <ul className="mt-4 flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <li key={tech}>
                <Badge
                  variant="secondary"
                  className="border-primary/20 bg-primary/10 text-foreground"
                >
                  {tech}
                </Badge>
              </li>
            ))}
          </ul>

          {hasLinks && (
            <div className="mt-6 flex flex-wrap gap-3">
              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    buttonVariants({ variant: 'default', size: 'sm' }),
                    'gap-1.5',
                  )}
                >
                  Ver demo
                  <ExternalLink className="size-3.5" />
                </a>
              )}
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    buttonVariants({ variant: 'outline', size: 'sm' }),
                    'gap-1.5',
                  )}
                >
                  <GithubIcon className="size-3.5" />
                  Código
                </a>
              )}
            </div>
          )}
        </div>
      </article>
    </Reveal>
  )
}
