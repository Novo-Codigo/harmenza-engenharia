import type { Metadata } from 'next'
import { CareerForm } from '@/components/CareerForm'
import { PageIntro } from '@/components/PageIntro'
import { careerPage, pageIntros, pageSeo } from '@/lib/site-config'

export const metadata: Metadata = {
  title: pageSeo.trabalheConosco.title,
  description: pageSeo.trabalheConosco.description,
}

export default function TrabalheConoscoPage() {
  return (
    <>
      <PageIntro {...pageIntros.trabalheConosco} />
      <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:py-20">
        <div className="rounded-3xl border border-border bg-card p-6 shadow-sm sm:p-10">
          <h2 className="mb-8 text-2xl font-bold tracking-tight text-primary">{careerPage.formTitle}</h2>
          <CareerForm />
        </div>
      </section>
    </>
  )
}
