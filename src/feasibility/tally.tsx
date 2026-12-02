import type { Design } from '@/designs'
import { t } from '@/text/messages'
import { cn } from '@/ui/cn'
import { tally } from './checklist'
import { STATUS_TONE } from './status-tone'

type TallyProps = { checks: Design['checks']; onShowChecks: () => void; className?: string }

export function Tally({ checks, onShowChecks, className }: TallyProps) {
  const counts = tally(checks)
  return (
    <span className={cn('flex flex-col text-xs leading-snug', className)}>
      <span className={STATUS_TONE.pass}>{t('tally.pass', { count: counts.pass })}</span>
      {counts.fail > 0 && <span className={cn('font-medium', STATUS_TONE.fail)}>{t('tally.fail', { count: counts.fail })}</span>}
      {counts.manual > 0 && (
        <button
          type="button"
          onClick={onShowChecks}
          className={cn('min-h-11 w-fit text-left underline decoration-current/40 decoration-dotted underline-offset-3 hover:decoration-solid lg:min-h-0', STATUS_TONE.manual)}
        >
          {t('tally.manual', { count: counts.manual })}
        </button>
      )}
    </span>
  )
}
