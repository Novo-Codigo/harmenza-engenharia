import { MessageCircle } from 'lucide-react'
import { siteConfig } from '@/lib/site-config'

export function WhatsAppButton() {
  return (
    <a
      href={siteConfig.contact.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed right-4 bottom-4 z-50 inline-flex h-14 items-center justify-center gap-2 rounded-full bg-primary px-4 text-sm font-semibold text-primary-foreground shadow-lg transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:right-6 sm:bottom-6 sm:px-5"
    >
      <MessageCircle className="size-6 shrink-0" aria-hidden="true" />
      <span className="sr-only sm:not-sr-only">Falar no WhatsApp</span>
    </a>
  )
}
