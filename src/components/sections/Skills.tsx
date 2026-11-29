import { Reveal } from '@/components/shared/Reveal'
import { SectionTitle } from '@/components/shared/SectionTitle'
import { skillCategories } from '@/data'

export function Skills() {
  return (
    <section id="tecnologias" className="relative py-24 sm:py-32">
      <div
        aria-hidden
        className="tech-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)]"
      />

      <div className="relative mx-auto max-w-6xl px-6">
        <Reveal>
          <SectionTitle
            eyebrow="Tecnologías"
            title="Stack tecnológico"
            description="Herramientas y tecnologías que utilizo para construir aplicaciones web modernas."
          />
        </Reveal>

        <div className="mt-14 space-y-12">
          {skillCategories.map((category) => (
            <Reveal key={category.id}>
              <div className="mb-5 flex items-center gap-3">
                <span className="flex size-9 items-center justify-center rounded-lg border border-primary/30 bg-primary/10 text-violet">
                  <category.icon className="size-4" />
                </span>
                <h3 className="font-heading font-semibold">
                  {category.title}
                </h3>
                <span className="h-px flex-1 bg-gradient-to-r from-border to-transparent" />
              </div>

              <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
                {category.skills.map((skill) => (
                  <li key={skill.name}>
                    <div className="glass group flex flex-col items-center gap-3 rounded-xl p-5 transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-[0_0_22px_-6px_var(--glow-violet)]">
                      <skill.icon
                        className="size-6 text-muted-foreground transition-colors duration-300 group-hover:text-neon"
                        strokeWidth={1.5}
                      />
                      <span className="text-center text-sm transition-colors group-hover:text-foreground">
                        {skill.name}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
