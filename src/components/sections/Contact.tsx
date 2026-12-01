import { ArrowUpRight, Mail, Phone } from 'lucide-react'
import { ContactForm } from '@/components/sections/ContactForm'
import { GithubIcon, LinkedinIcon } from '@/components/icons/BrandIcons'
import { Reveal } from '@/components/shared/Reveal'
import { SectionTitle } from '@/components/shared/SectionTitle'
import { profile } from '@/data'
import type { IconComponent } from '@/types'

const channels: {
  label: string
  value: string
  href: string | null
  icon: IconComponent
  external: boolean
}[] = [
  {
    label: 'Correo',
    value: profile.email,
    href: null,
    icon: Mail,
    external: false,
  },
  {
    label: 'Teléfono',
    value: profile.phone,
    href: `https://wa.me/${profile.phone.replace(/\D/g, '')}`,
    icon: Phone,
    external: true,
  },
  {
    label: 'GitHub',
    value: profile.github.replace('https://', ''),
    href: profile.github,
    icon: GithubIcon,
    external: true,
  },
  {
    label: 'LinkedIn',
    value: profile.linkedin.replace('https://www.', ''),
    href: profile.linkedin,
    icon: LinkedinIcon,
    external: true,
  },
]

export function Contact() {
  return (
    <section id="contacto" className="relative py-24 sm:py-32">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute bottom-0 left-1/2 h-72 w-[36rem] -translate-x-1/2 rounded-full bg-violet/10 blur-[120px]" />
      </div>

      <div className="relative mx-auto max-w-6xl px-6">
        <Reveal>
          <SectionTitle
            eyebrow="Contacto"
            title="Hablemos"
            description="¿Tienes un proyecto o una idea? Escríbeme y te responderé lo antes posible."
          />
        </Reveal>

        <div className="mt-14 grid gap-10 lg:grid-cols-2 lg:gap-14">
          <Reveal className="space-y-4">
            {channels.map((channel) => {
              const Wrapper = channel.href ? 'a' : 'div'
              return (
                <Wrapper
                  key={channel.label}
                  {...(channel.href
                    ? {
                        href: channel.href,
                        ...(channel.external
                          ? {
                              target: '_blank',
                              rel: 'noopener noreferrer',
                            }
                          : {}),
                      }
                    : {})}
                  className="glass group flex items-center gap-4 rounded-2xl p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/50 hover:shadow-[0_0_24px_-8px_var(--glow-violet)]"
                >
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-primary/30 bg-primary/10 text-violet transition-colors group-hover:text-neon">
                    <channel.icon className="size-5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-xs tracking-widest text-muted-foreground uppercase">
                      {channel.label}
                    </span>
                    <span className="mt-0.5 block truncate text-sm">
                      {channel.value}
                    </span>
                  </span>
                  {channel.href && (
                    <ArrowUpRight className="size-4 shrink-0 text-muted-foreground transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-neon" />
                  )}
                </Wrapper>
              )
            })}

            <p className="pt-2 text-sm leading-relaxed text-muted-foreground">
              También puedes descargar mi{' '}
              <a
                href={profile.cvUrl}
                download
                className="text-neon underline-offset-4 hover:underline"
              >
                CV
              </a>{' '}
              para conocer mi perfil en detalle.
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
