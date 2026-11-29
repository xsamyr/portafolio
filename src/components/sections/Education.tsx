import { Award, BookOpen, GraduationCap } from 'lucide-react'
import { Reveal } from '@/components/shared/Reveal'
import { SectionTitle } from '@/components/shared/SectionTitle'
import { education } from '@/data'
import type { EducationType, IconComponent } from '@/types'

const typeConfig: Record<
  EducationType,
  { label: string; icon: IconComponent }
> = {
  degree: { label: 'Titulación', icon: GraduationCap },
  course: { label: 'Curso', icon: BookOpen },
  certification: { label: 'Certificación', icon: Award },
}

export function Education() {
  return (
    <section id="formacion" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <SectionTitle
            eyebrow="Formación"
            title="Trayectoria académica"
            description="Mi formación como Ingeniero Informático y cursos o certificaciones cuando haya información verificable."
          />
        </Reveal>

        <div className="relative mx-auto mt-14 max-w-3xl">
          <div
            aria-hidden
            className="absolute top-2 bottom-2 left-5 w-px bg-gradient-to-b from-violet via-neon/40 to-transparent"
          />

          {education.map((entry, index) => {
            const config = typeConfig[entry.type]
            return (
              <Reveal
                key={entry.id}
                delay={index * 0.1}
                className="relative mb-10 pl-12 last:mb-0 sm:pl-16"
              >
                <span
                  aria-hidden
                  className="absolute top-1.5 left-[14px] size-3 rounded-full border-2 border-background bg-violet shadow-[0_0_12px_var(--glow-violet)]"
                />

                <article className="glass rounded-2xl p-6 transition-all duration-300 hover:border-primary/40 hover:shadow-[0_0_24px_-8px_var(--glow-violet)]">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-[0.65rem] tracking-widest text-neon uppercase">
                      <config.icon className="size-3" />
                      {config.label}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {entry.period}
                    </span>
                  </div>

                  <h3 className="mt-4 font-heading text-lg font-semibold">
                    {entry.title}
                  </h3>
                  <p className="mt-1 text-sm text-neon">{entry.institution}</p>
                  {entry.description && (
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {entry.description}
                    </p>
                  )}
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
