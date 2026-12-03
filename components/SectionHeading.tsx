import { cn } from '@/lib/utils'

type SectionHeadingProps = {
  id: string
  eyebrow?: string
  title: string
  description?: string
  className?: string
}

export function SectionHeading({ id, eyebrow, title, description, className }: SectionHeadingProps) {
  return (
    <div className={cn('flex max-w-2xl flex-col gap-3', className)}>
      {eyebrow && <p className="text-sm font-semibold uppercase tracking-widest text-warm">{eyebrow}</p>}
      <h2 id={id} className="text-balance text-3xl font-bold tracking-tight text-primary sm:text-4xl">
        {title}
      </h2>
      {description && <p className="text-pretty text-lg leading-relaxed text-muted-foreground">{description}</p>}
    </div>
  )
}
