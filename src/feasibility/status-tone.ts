import type { CheckStatus } from './checklist'

export const STATUS_TONE: Readonly<Record<CheckStatus, string>> = {
  pass: 'text-muted-foreground',
  fail: 'text-destructive',
  manual: 'text-warning-foreground',
}
