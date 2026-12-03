import type { Metadata } from 'next'
import { CtaBanner } from '@/components/CtaBanner'
import { MissionVisionCards } from '@/components/MissionVisionCards'
import { PageIntro } from '@/components/PageIntro'
import { TextImageBlock } from '@/components/TextImageBlock'
import { ValuesGrid } from '@/components/ValuesGrid'
import { aboutPage, ctaBanners, pageIntros, pageSeo } from '@/lib/site-config'

export const metadata: Metadata = {
  title: pageSeo.sobre.title,
  description: pageSeo.sobre.description,
}

export default function SobrePage() {
  return (
    <>
      <PageIntro {...pageIntros.sobre} />
      <MissionVisionCards />
      <ValuesGrid />
      {aboutPage.textBlocks.map((block, index) => (
        <TextImageBlock key={block.title} {...block} reversed={index % 2 === 1} />
      ))}
      <section className="pb-16 lg:pb-20">
        <CtaBanner {...ctaBanners.sobre} />
      </section>
    </>
  )
}
