import { CtaLink } from '@/components/CtaLink'
import { Reveal } from '@/components/Reveal'

type CtaItem = { label: string; href: string }

type CtaBannerProps = {
  title: string
  description: string
  primary: CtaItem
  secondary?: CtaItem
}

export function CtaBanner({ title, description, primary, secondary }: CtaBannerProps) {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
      <Reveal className="flex flex-col gap-8 rounded-3xl bg-primary px-6 py-10 text-primary-foreground sm:px-10 md:flex-row md:items-center md:justify-between lg:px-14">
        <div className="flex max-w-2xl flex-col gap-3">
          <h2 className="text-balance text-2xl font-bold sm:text-3xl">{title}</h2>
          <p className="text-pretty text-base leading-relaxed text-primary-foreground/85">{description}</p>
        </div>
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row md:flex-col lg:flex-row">
          <CtaLink href={primary.href} label={primary.label} className="w-full sm:w-auto" />
          {secondary && (
            <CtaLink href={secondary.href} label={secondary.label} variant="inverse" className="w-full sm:w-auto" />
          )}
        </div>
      </Reveal>
    </section>
  )
}
