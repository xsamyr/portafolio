import { ArrowUp } from 'lucide-react'
import { profile, socialLinks } from '@/data'

const year = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="border-t border-border py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-8 px-6 sm:flex-row sm:justify-between">
        <div className="text-center sm:text-left">
          <p className="font-heading font-semibold">
            {profile.name}
            <span className="mx-2 text-neon">·</span>
            {profile.role}
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            {profile.headline}
          </p>
        </div>

        <ul className="flex items-center gap-3">
          {socialLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                {...(link.href.startsWith('http')
                  ? { target: '_blank', rel: 'noopener noreferrer' }
                  : {})}
                aria-label={link.label}
                className="glass flex size-9 items-center justify-center rounded-full text-muted-foreground transition-all duration-300 hover:border-primary/50 hover:text-foreground hover:shadow-[0_0_16px_-4px_var(--glow-violet)]"
              >
                <link.icon className="size-4" />
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-5">
          <p className="text-xs text-muted-foreground">
            © {year} {profile.name}. Todos los derechos reservados.
          </p>
          <a
            href="#inicio"
            aria-label="Volver al inicio"
            className="glass flex size-9 items-center justify-center rounded-full text-muted-foreground transition-all duration-300 hover:border-primary/50 hover:text-neon"
          >
            <ArrowUp className="size-4" />
          </a>
        </div>
      </div>
    </footer>
  )
}
