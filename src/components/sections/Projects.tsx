import { ProjectCard } from '@/components/shared/ProjectCard'
import { Reveal } from '@/components/shared/Reveal'
import { SectionTitle } from '@/components/shared/SectionTitle'
import { projects } from '@/data'

export function Projects() {
  return (
    <section id="proyectos" className="relative py-24 sm:py-32">
      <div
        aria-hidden
        className="absolute top-0 right-0 h-80 w-80 rounded-full bg-neon/10 blur-[120px]"
      />

      <div className="relative mx-auto max-w-6xl px-6">
        <Reveal>
          <SectionTitle
            eyebrow="Proyectos"
            title="Trabajos destacados"
            description="Proyectos desarrollados con foco en interfaces cuidadas, código limpio y buenas prácticas."
          />
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              delay={(index % 3) * 0.1}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
