import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Reveal } from '@/components/Reveal'
import { SectionHeading } from '@/components/SectionHeading'
import { sectionCopy, services } from '@/lib/site-config'

export function ServicesCards() {
  return (
    <section id="servicos" aria-labelledby="servicos-titulo" className="scroll-mt-20 bg-secondary/40">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
        <Reveal>
          <SectionHeading
            id="servicos-titulo"
            eyebrow={sectionCopy.services.eyebrow}
            title={sectionCopy.services.title}
            description={sectionCopy.services.description}
          />
        </Reveal>
        <ul className="mt-12 grid gap-6 md:grid-cols-3">
          {services.map((service) => (
            <li key={service.id}>
              <Link
                href={service.href}
                className="group flex h-full flex-col gap-4 rounded-2xl border border-border bg-card p-6 shadow-sm transition-colors hover:border-primary/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                <h3 className="text-xl font-semibold text-primary">{service.title}</h3>
                <p className="leading-relaxed text-muted-foreground">{service.summary}</p>
                <p className="rounded-xl bg-accent/70 px-4 py-3 text-sm font-medium leading-relaxed text-accent-foreground">
                  {service.benefit}
                </p>
                <span className="mt-auto inline-flex items-center gap-2 text-sm font-semibold text-primary">
                  Ver detalhes
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
