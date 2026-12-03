import Image from 'next/image'
import { CtaLink } from '@/components/CtaLink'
import { Reveal } from '@/components/Reveal'
import { aboutBlock } from '@/lib/site-config'

export function AboutBlock() {
  return (
    <section aria-labelledby="sobre-titulo" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
      <Reveal className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="relative aspect-4/3 overflow-hidden rounded-3xl bg-muted">
          <Image
            src={aboutBlock.image.src}
            alt={aboutBlock.image.alt}
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
        <div className="flex flex-col items-start gap-6">
          <h2 id="sobre-titulo" className="text-balance text-3xl font-bold tracking-tight text-primary sm:text-4xl">
            {aboutBlock.title}
          </h2>
          <p className="text-pretty text-lg leading-relaxed text-muted-foreground">{aboutBlock.body}</p>
          <CtaLink href={aboutBlock.cta.href} label={aboutBlock.cta.label} variant="outline" />
        </div>
      </Reveal>
    </section>
  )
}
