import type { Metadata } from 'next'
import { ContactDetails } from '@/components/ContactDetails'
import { ContactForm } from '@/components/ContactForm'
import { MapEmbed } from '@/components/MapEmbed'
import { PageIntro } from '@/components/PageIntro'
import { contactPage, pageIntros, pageSeo } from '@/lib/site-config'

export const metadata: Metadata = {
  title: pageSeo.contato.title,
  description: pageSeo.contato.description,
}

export default function ContatoPage() {
  return (
    <>
      <PageIntro {...pageIntros.contato} />
      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-3 lg:gap-12 lg:py-20">
        <div className="rounded-3xl border border-border bg-card p-6 shadow-sm sm:p-10 lg:col-span-2">
          <h2 className="mb-8 text-2xl font-bold tracking-tight text-primary">{contactPage.formTitle}</h2>
          <ContactForm />
        </div>
        <ContactDetails />
      </section>
      <section aria-label="Mapa da localização" className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
        <MapEmbed />
      </section>
    </>
  )
}
