'use client'

import { motion, type Variants } from 'motion/react'
import Image from 'next/image'
import { ArrowDown, Download } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
import { GithubIcon, LinkedinIcon } from '@/components/icons/BrandIcons'
import { profile } from '@/data'
import { cn } from '@/lib/utils'

const container: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.15 },
  },
}

const item: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
}

const particles = [
  { left: '8%', top: '24%', delay: 0, size: 3 },
  { left: '18%', top: '68%', delay: 1.2, size: 4 },
  { left: '30%', top: '16%', delay: 2.1, size: 3 },
  { left: '42%', top: '78%', delay: 0.6, size: 2 },
  { left: '55%', top: '30%', delay: 1.8, size: 4 },
  { left: '66%', top: '62%', delay: 2.6, size: 3 },
  { left: '76%', top: '20%', delay: 0.3, size: 2 },
  { left: '86%', top: '55%', delay: 1.5, size: 4 },
  { left: '92%', top: '35%', delay: 2.2, size: 3 },
  { left: '12%', top: '45%', delay: 3, size: 2 },
  { left: '48%', top: '12%', delay: 1.1, size: 3 },
  { left: '70%', top: '85%', delay: 0.9, size: 3 },
]

const socials = [
  { label: 'GitHub', href: profile.github, icon: GithubIcon },
  { label: 'LinkedIn', href: profile.linkedin, icon: LinkedinIcon },
]

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative flex min-h-svh items-center justify-center overflow-hidden px-6 pt-24 pb-20"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="aurora absolute inset-0" />
        <div className="tech-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_25%,transparent_75%)]" />
        <div className="absolute -top-40 left-1/2 h-96 w-[42rem] -translate-x-1/2 rounded-full bg-violet/20 blur-[120px]" />
        <div className="absolute right-0 bottom-0 h-72 w-72 rounded-full bg-neon/10 blur-[100px]" />
        {particles.map((particle, index) => (
          <motion.span
            key={index}
            className="absolute rounded-full bg-violet"
            style={{
              left: particle.left,
              top: particle.top,
              width: particle.size,
              height: particle.size,
            }}
            animate={{ opacity: [0.15, 0.6, 0.15], y: [0, -16, 0] }}
            transition={{
              duration: 7,
              repeat: Infinity,
              delay: particle.delay,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 flex w-full max-w-4xl flex-col items-center text-center"
      >
        <motion.div variants={item} className="mb-6">
          <Image
            src="/samyr.jpeg"
            alt="Foto de Samyr"
            width={128}
            height={128}
            priority
            className="size-28 rounded-full border-2 border-violet/60 object-cover shadow-[0_0_30px_-6px_var(--glow-violet)] sm:size-32"
          />
        </motion.div>

        <motion.p
          variants={item}
          className="mb-3 flex items-center gap-3 text-sm tracking-[0.35em] text-muted-foreground uppercase"
        >
          <span className="h-px w-8 bg-gradient-to-r from-transparent to-violet" />
          Hola, soy
          <span className="h-px w-8 bg-gradient-to-l from-transparent to-neon" />
        </motion.p>

        <motion.h1
          variants={item}
          className="font-heading text-[clamp(2.25rem,7vw,5rem)] leading-[1.05] font-bold tracking-tight text-balance text-gradient uppercase"
        >
          {profile.shortName}
        </motion.h1>

        <motion.div
          variants={item}
          className="mt-5 flex items-center gap-4"
        >
          <span className="h-px w-10 bg-gradient-to-r from-transparent to-neon sm:w-16" />
          <p className="font-heading text-lg text-neon sm:text-2xl">
            {profile.role}
          </p>
          <span className="h-px w-10 bg-gradient-to-l from-transparent to-violet sm:w-16" />
        </motion.div>

        <motion.p
          variants={item}
          className="mt-6 max-w-2xl text-pretty text-base text-muted-foreground sm:text-lg"
        >
          {profile.description}
        </motion.p>

        <motion.div
          variants={item}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href="#proyectos"
            className={cn(
              buttonVariants({ variant: 'default' }),
              'glow-violet h-11 gap-2 px-7',
            )}
          >
            Ver proyectos
            <ArrowDown className="size-4" />
          </a>
          <a
            href={profile.cvUrl}
            download
            className={cn(
              buttonVariants({ variant: 'outline' }),
              'h-11 gap-2 border-primary/40 px-7 hover:border-neon/60 hover:text-neon',
            )}
          >
            <Download className="size-4" />
            Descargar CV
          </a>
        </motion.div>

        <motion.div
          variants={item}
          className="mt-10 flex items-center gap-3"
        >
          {socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.label}
              className="glass flex size-11 items-center justify-center rounded-full text-muted-foreground transition-all duration-300 hover:border-primary/50 hover:text-foreground hover:shadow-[0_0_18px_-4px_var(--glow-violet)]"
            >
              <social.icon className="size-5" />
            </a>
          ))}
        </motion.div>
      </motion.div>

      <motion.a
        href="#sobre-mi"
        aria-label="Ir a la sección Sobre mí"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-muted-foreground transition-colors hover:text-neon"
      >
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown className="size-4" />
        </motion.span>
        <span className="text-[0.65rem] tracking-[0.3em] uppercase">
          Scroll
        </span>
      </motion.a>
    </section>
  )
}
