import { Reveal } from '@/components/Reveal'
import { SectionHeading } from '@/components/SectionHeading'
import { aboutPage } from '@/lib/site-config'

export function ValuesGrid() {
  return (
    <section aria-labelledby="valores-titulo" className="bg-secondary/40">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
        <Reveal>
          <SectionHeading
            id="valores-titulo"
            eyebrow={aboutPage.valuesHeading.eyebrow}
            title={aboutPage.valuesHeading.title}
          />
        </Reveal>
        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {aboutPage.values.map((value) => (
            <li key={value.title} className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-primary">{value.title}</h3>
              <p className="leading-relaxed text-muted-foreground">{value.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
