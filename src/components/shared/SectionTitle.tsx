interface SectionTitleProps {
  eyebrow: string
  title: string
  description?: string
}

export function SectionTitle({ eyebrow, title, description }: SectionTitleProps) {
  return (
    <div className="flex flex-col items-center text-center">
      <p className="flex items-center gap-3 text-xs tracking-[0.35em] text-neon uppercase">
        <span className="h-px w-6 bg-gradient-to-r from-transparent to-neon" />
        {eyebrow}
        <span className="h-px w-6 bg-gradient-to-l from-transparent to-neon" />
      </p>
      <h2 className="mt-4 font-heading text-3xl font-bold text-gradient sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 max-w-2xl text-pretty text-muted-foreground">
          {description}
        </p>
      )}
    </div>
  )
}
