import Link from 'next/link'
import { cn } from '@/lib/utils'

type CtaLinkProps = {
  href: string
  label: string
  variant?: 'primary' | 'outline' | 'inverse'
  className?: string
}

const baseClassName =
  'inline-flex h-12 items-center justify-center gap-2 rounded-xl px-6 text-base font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring'

const variantClassName = {
  primary: 'bg-warm text-warm-foreground hover:bg-warm/90',
  outline: 'border border-primary text-primary hover:bg-secondary',
  inverse: 'border border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10',
}

export function CtaLink({ href, label, variant = 'primary', className }: CtaLinkProps) {
  const classes = cn(baseClassName, variantClassName[variant], className)

  if (/^https?:\/\//.test(href)) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {label}
      </a>
    )
  }

  return (
    <Link href={href} className={classes}>
      {label}
    </Link>
  )
}
