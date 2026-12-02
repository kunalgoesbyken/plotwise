import { ArrowRightIcon } from '@phosphor-icons/react/ssr'
import Link from 'next/link'
import type { ReactNode } from 'react'
import { cn } from '@/ui/cn'

const BASE = 'group inline-flex items-center rounded-full font-medium tracking-tight transition-colors'
const PRIMARY = 'h-12 justify-between gap-3 bg-foreground pr-1.5 pl-6 text-base text-background hover:bg-foreground/85'
const QUIET = 'justify-center border border-foreground/30 hover:bg-foreground hover:text-background'
const QUIET_SIZES = {
  default: 'h-12 px-6 text-base max-sm:px-4',
  compact: 'h-10 px-5 text-sm',
}

type Props = { href: string; children: ReactNode; className?: string } & ({ quiet?: false; size?: never } | { quiet: true; size?: keyof typeof QUIET_SIZES })

export function PillLink({ href, children, className, quiet, size = 'default' }: Props) {
  if (quiet) {
    return (
      <Link href={href} className={cn(BASE, QUIET, QUIET_SIZES[size], className)}>
        {children}
      </Link>
    )
  }
  return (
    <Link href={href} className={cn(BASE, PRIMARY, className)}>
      {children}
      <span className="grid size-9 place-items-center rounded-full bg-background text-foreground transition-transform group-hover:translate-x-0.5">
        <ArrowRightIcon aria-hidden="true" weight="bold" className="size-4" />
      </span>
    </Link>
  )
}
