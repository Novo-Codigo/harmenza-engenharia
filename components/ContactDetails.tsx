import { CtaLink } from '@/components/CtaLink'
import { contactPage, siteConfig } from '@/lib/site-config'

const linkClassName =
  'text-lg font-semibold text-primary underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring'

export function ContactDetails() {
  const { contact } = siteConfig

  return (
    <aside className="flex flex-col gap-8 rounded-3xl bg-secondary/60 p-6 sm:p-8">
      <h2 className="text-xl font-bold text-primary">{contactPage.detailsTitle}</h2>
      <dl className="flex flex-col gap-6">
        <div className="flex flex-col gap-1">
          <dt className="text-sm font-medium text-muted-foreground">Telefone</dt>
          <dd>
            <a href={contact.phoneHref} className={linkClassName}>
              {contact.phoneDisplay}
            </a>
          </dd>
        </div>
        <div className="flex flex-col gap-1">
          <dt className="text-sm font-medium text-muted-foreground">E-mail</dt>
          <dd>
            <a href={contact.emailHref} className={linkClassName}>
              {contact.email}
            </a>
          </dd>
        </div>
        <div className="flex flex-col gap-1">
          <dt className="text-sm font-medium text-muted-foreground">Endereço</dt>
          <dd>
            <a
              href={contact.addressHref}
              target="_blank"
              rel="noopener noreferrer"
              className="text-base leading-relaxed font-medium text-primary underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              {contact.address}
              <span className="sr-only"> (abre no Google Maps em nova aba)</span>
            </a>
          </dd>
        </div>
      </dl>
      <CtaLink href={contact.whatsappHref} label="Chamar no WhatsApp" className="w-full" />
    </aside>
  )
}
