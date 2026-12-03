import { Reveal } from '@/components/Reveal'
import { proofNumbers } from '@/lib/site-config'

export function ProofNumbers() {
  return (
    <section aria-label="Números da Harmenza" className="bg-background">
      <Reveal className="mx-auto grid max-w-6xl grid-cols-1 gap-4 px-4 py-12 sm:grid-cols-3 sm:px-6">
        {proofNumbers.map((item) => (
          <div key={item.label} className="rounded-2xl border border-border bg-card p-6 shadow-sm">
            <p className="text-4xl font-bold tracking-tight text-primary">{item.value}</p>
            <p className="mt-2 text-base text-muted-foreground">{item.label}</p>
          </div>
        ))}
      </Reveal>
    </section>
  )
}
