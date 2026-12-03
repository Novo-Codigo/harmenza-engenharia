import type { Metadata } from 'next'
import { CtaBanner } from '@/components/CtaBanner'
import { PageIntro } from '@/components/PageIntro'
import { TeamMemberCard } from '@/components/TeamMemberCard'
import { ctaBanners, pageIntros, pageSeo, teamMembers } from '@/lib/site-config'

export const metadata: Metadata = {
  title: pageSeo.equipe.title,
  description: pageSeo.equipe.description,
}

export default function EquipePage() {
  return (
    <>
      <PageIntro {...pageIntros.equipe} />
      <section aria-label="Membros da equipe" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {teamMembers.map((member) => (
            <li key={member.id}>
              <TeamMemberCard name={member.name} role={member.role} photo={member.photo} />
            </li>
          ))}
        </ul>
      </section>
      <section className="pb-16 lg:pb-20">
        <CtaBanner {...ctaBanners.equipe} />
      </section>
    </>
  )
}
