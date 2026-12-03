import Image from 'next/image'
import { Reveal } from '@/components/Reveal'
import { cn } from '@/lib/utils'

type TextImageBlockProps = {
  title: string
  body: string
  image: { src: string; alt: string }
  reversed?: boolean
}

export function TextImageBlock({ title, body, image, reversed = false }: TextImageBlockProps) {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
      <Reveal className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div className={cn('relative aspect-4/3 overflow-hidden rounded-3xl bg-muted', reversed && 'lg:order-last')}>
          <Image src={image.src} alt={image.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
        </div>
        <div className={cn('flex flex-col gap-5', reversed && 'lg:order-first')}>
          <h2 className="text-balance text-3xl font-bold tracking-tight text-primary sm:text-4xl">{title}</h2>
          <p className="text-pretty text-lg leading-relaxed text-muted-foreground">{body}</p>
        </div>
      </Reveal>
    </section>
  )
}
