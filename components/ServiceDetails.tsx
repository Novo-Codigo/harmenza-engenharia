import Image from 'next/image'
import { Check } from 'lucide-react'
import { Reveal } from '@/components/Reveal'
import { SectionHeading } from '@/components/SectionHeading'
import { sectionCopy, serviceDetails } from '@/lib/site-config'
import { cn } from '@/lib/utils'

export function ServiceDetails() {
  return (
    <section aria-labelledby="detalhes-titulo" className="bg-background">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="pt-16 lg:pt-24">
          <SectionHeading
            id="detalhes-titulo"
            eyebrow={sectionCopy.details.eyebrow}
            title={sectionCopy.details.title}
            description={sectionCopy.details.description}
          />
        </div>

        <div className="mt-12 flex flex-col gap-16 pb-16 lg:gap-24 lg:pb-24">
          {serviceDetails.map((detail, index) => {
            const isReversed = index % 2 === 1

            return (
              <article key={detail.id} id={detail.id} className="scroll-mt-20">
                <Reveal className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
                  <div
                    className={cn(
                      'relative aspect-4/3 overflow-hidden rounded-3xl bg-muted',
                      isReversed && 'lg:order-last',
                    )}
                  >
                    <Image
                      src={detail.image.src}
                      alt={detail.image.alt}
                      fill
                      sizes="(min-width: 1024px) 50vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                  <div className={cn('flex flex-col gap-5', isReversed && 'lg:order-first')}>
                    <p className="text-sm font-semibold uppercase tracking-widest text-warm">{detail.eyebrow}</p>
                    <h3 className="text-balance text-2xl font-bold tracking-tight text-primary sm:text-3xl">
                      {detail.title}
                    </h3>
                    <p className="text-pretty text-lg leading-relaxed text-muted-foreground">{detail.body}</p>
                    <ul className="flex flex-col gap-3">
                      {detail.points.map((point) => (
                        <li key={point} className="flex items-start gap-3 text-base text-foreground">
                          <Check className="mt-1 size-4 shrink-0 text-primary" aria-hidden="true" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
