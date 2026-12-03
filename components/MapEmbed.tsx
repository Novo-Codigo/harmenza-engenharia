import { siteConfig } from '@/lib/site-config'

export function MapEmbed() {
  return (
    <div className="overflow-hidden rounded-3xl border border-border bg-muted shadow-sm">
      <iframe
        src={siteConfig.contact.mapEmbedSrc}
        title={`Mapa com a localização da ${siteConfig.name}`}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="block h-80 w-full border-0 lg:h-96"
      />
    </div>
  )
}
