import Image from 'next/image'

type TeamMemberCardProps = {
  name: string
  role: string
  photo: string
}

export function TeamMemberCard({ name, role, photo }: TeamMemberCardProps) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
      <div className="relative aspect-square bg-muted">
        <Image
          src={photo}
          alt={`Retrato de ${name}`}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover"
        />
      </div>
      <div className="flex flex-1 flex-col gap-1 p-5">
        <h2 className="text-lg font-semibold text-primary">{name}</h2>
        <p className="text-sm text-muted-foreground">{role}</p>
      </div>
    </article>
  )
}
