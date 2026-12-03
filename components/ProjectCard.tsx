'use client'

import Image from 'next/image'
import { useState } from 'react'
import type { Project } from '@/lib/site-config'

export function ProjectCard({ project }: { project: Project }) {
  const [isExpanded, setIsExpanded] = useState(false)
  const detailsId = `${project.id}-detalhes`

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
      <figure className="flex flex-1 flex-col">
        <div className="relative aspect-4/3 bg-muted">
          <Image
            src={project.image}
            alt={project.alt}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
        <figcaption className="flex flex-col gap-1 px-6 pt-5">
          <span className="text-lg font-semibold text-primary">{project.scope}</span>
          <span className="text-sm text-muted-foreground">
            {project.client} · {project.city}
          </span>
        </figcaption>
      </figure>
      <div className="flex flex-col gap-4 px-6 pt-3 pb-6">
        <p id={detailsId} hidden={!isExpanded} className="text-base leading-relaxed text-muted-foreground">
          {project.description}
        </p>
        <button
          type="button"
          aria-expanded={isExpanded}
          aria-controls={detailsId}
          onClick={() => setIsExpanded((current) => !current)}
          className="inline-flex h-11 items-center justify-center rounded-xl border border-border text-sm font-semibold text-primary transition-colors hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          {isExpanded ? 'Ver menos' : 'Ver mais'}
        </button>
      </div>
    </article>
  )
}
