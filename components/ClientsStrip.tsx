import { clientsStrip } from '@/lib/site-config'

export function ClientsStrip() {
  return (
    <section aria-labelledby="clientes-titulo" className="border-y border-border bg-secondary/50">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <h2 id="clientes-titulo" className="text-center text-sm font-medium text-muted-foreground">
          {clientsStrip.title}
        </h2>
        <ul className="mt-6 flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
          {clientsStrip.names.map((name) => (
            <li key={name} className="text-xl font-bold tracking-tight text-primary/80 sm:text-2xl">
              {name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
