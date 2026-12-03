import Image from 'next/image'
import { CtaLink } from '@/components/CtaLink'
import { heroContent, siteConfig } from '@/lib/site-config'

export function Hero() {
  return (
    <section className="bg-background">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 sm:px-6 md:py-16 lg:grid-cols-2 lg:gap-16 lg:py-24">
        <div className="flex flex-col items-start gap-6">
          <span className="inline-flex items-center rounded-full bg-accent px-3 py-1 text-sm font-semibold text-accent-foreground">
            Desde {siteConfig.foundingYear}
          </span>
          <h1 className="text-balance text-4xl font-bold leading-tight tracking-tight text-primary sm:text-5xl">
            {heroContent.title}
          </h1>
          <p className="max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">{heroContent.subtitle}</p>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <CtaLink href={heroContent.primaryCta.href} label={heroContent.primaryCta.label} />
            <CtaLink href={heroContent.secondaryCta.href} label={heroContent.secondaryCta.label} variant="outline" />
          </div>
        </div>
        <div className="relative aspect-4/3 overflow-hidden rounded-3xl bg-muted shadow-sm">
          <Image
            src={heroContent.image.src}
            alt={heroContent.image.alt}
            fill
            priority
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  )
}
