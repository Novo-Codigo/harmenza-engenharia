import type { Metadata } from 'next'
import { PageIntro } from '@/components/PageIntro'
import { ProjectCard } from '@/components/ProjectCard'
import { pageIntros, pageSeo, projects } from '@/lib/site-config'

export const metadata: Metadata = {
  title: pageSeo.projetos.title,
  description: pageSeo.projetos.description,
}

export default function ProjetosPage() {
  return (
    <>
      <PageIntro {...pageIntros.projetos} />
      <section aria-label="Lista de projetos" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <li key={project.id}>
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
