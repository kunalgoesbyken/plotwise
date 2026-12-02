import type { ComponentProps } from 'react'
import { cn } from './cn'

export function TextLink({ className, ...props }: ComponentProps<'a'>) {
  return (
    <a
      className={cn('inline-flex min-h-11 items-center underline decoration-foreground/25 underline-offset-3 transition-colors hover:decoration-foreground lg:min-h-0', className)}
      {...props}
    />
  )
}
