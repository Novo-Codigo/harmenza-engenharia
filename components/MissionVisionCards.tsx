import { Reveal } from '@/components/Reveal'
import { aboutPage } from '@/lib/site-config'

export function MissionVisionCards() {
  return (
    <section aria-label="Missão e visão" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
      <ul className="grid gap-6 md:grid-cols-2">
        {aboutPage.pillars.map((pillar) => (
          <li key={pillar.title}>
            <Reveal className="h-full rounded-3xl border border-border bg-card p-8 shadow-sm lg:p-10">
              <h2 className="text-2xl font-bold tracking-tight text-primary">{pillar.title}</h2>
              <p className="mt-4 text-pretty text-lg leading-relaxed text-muted-foreground">{pillar.text}</p>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  )
}
