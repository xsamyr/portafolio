import { Code2, GraduationCap, Sparkles } from 'lucide-react'
import { Reveal } from '@/components/shared/Reveal'
import { SectionTitle } from '@/components/shared/SectionTitle'
import { profile } from '@/data'

const highlights = [
  {
    icon: GraduationCap,
    label: 'Formación',
    value: profile.headline,
  },
  {
    icon: Code2,
    label: 'Enfoque',
    value: 'Interfaces modernas y funcionales',
  },
  {
    icon: Sparkles,
    label: 'Filosofía',
    value: 'Aprendizaje continuo',
  },
]

export function About() {
  return (
    <section id="sobre-mi" className="relative py-24 sm:py-32">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute top-1/4 -left-32 h-72 w-72 rounded-full bg-violet/10 blur-[100px]" />
      </div>

      <div className="relative mx-auto max-w-6xl px-6">
        <Reveal>
          <SectionTitle
            eyebrow="Sobre mí"
            title="Ingeniero Informático con enfoque full stack"
          />
        </Reveal>

        <div className="mt-14 grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <div className="space-y-5">
            {profile.about.map((paragraph, index) => (
              <Reveal key={index} delay={index * 0.08}>
                <p className="text-pretty leading-relaxed text-muted-foreground">
                  {paragraph}
                </p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.2}>
            <div className="glass relative rounded-2xl p-8">
              <div
                aria-hidden
                className="absolute -top-px -left-px h-8 w-8 border-t-2 border-l-2 border-primary/60 rounded-tl-2xl"
              />
              <div
                aria-hidden
                className="absolute -right-px -bottom-px h-8 w-8 border-r-2 border-b-2 border-neon/60 rounded-br-2xl"
              />

              <div className="flex items-center gap-5">
                <div className="glow-violet flex size-20 shrink-0 items-center justify-center rounded-2xl border border-primary/40 bg-gradient-to-br from-primary/30 to-neon/20">
                  <span className="font-heading text-3xl font-bold text-gradient">
                    {profile.initials}
                  </span>
                </div>
                <div>
                  <p className="font-heading text-xl font-semibold">
                    {profile.name}
                  </p>
                  <p className="text-sm text-neon">{profile.role}</p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {profile.headline}
                  </p>
                </div>
              </div>

              <ul className="mt-8 space-y-4">
                {highlights.map((highlight) => (
                  <li key={highlight.label} className="flex items-start gap-3">
                    <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg border border-primary/30 bg-primary/10 text-violet">
                      <highlight.icon className="size-4" />
                    </span>
                    <div>
                      <p className="text-xs tracking-widest text-muted-foreground uppercase">
                        {highlight.label}
                      </p>
                      <p className="mt-0.5 text-sm">{highlight.value}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
