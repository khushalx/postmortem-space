import type { Severity, TimelineEntry } from '@/lib/types'

interface Props {
  entries: TimelineEntry[]
}

const severityStyles: Record<Severity, { shape: string; text: string }> = {
  NOMINAL: {
    shape: 'timeline-dot h-2 w-2 bg-[var(--sev-nominal)]',
    text: '',
  },
  ANOMALY: {
    shape: 'timeline-dot h-2.5 w-2.5 bg-[var(--sev-anomaly)]',
    text: '',
  },
  CRITICAL: {
    shape: 'timeline-dot h-3 w-3 bg-[var(--sev-critical)]',
    text: '',
  },
  LOSS_OF_SIGNAL: {
    shape: 'h-3 w-3 bg-[var(--sev-los)]',
    text: 'bg-doc-text px-2 py-1 text-doc-bg',
  },
}

export default function ReportTimeline({ entries }: Props) {
  return (
    <div className="relative">
      <div className="absolute bottom-3 left-[125px] top-3 hidden w-px bg-doc-border sm:block" />
      <div className="space-y-5">
        {entries.map((entry, index) => {
          const styles = severityStyles[entry.severity]

          return (
            <div key={`${entry.timestamp}-${index}`} className="grid grid-cols-[1fr] gap-3 sm:grid-cols-[120px_24px_1fr] sm:gap-0">
              <time className="font-mono text-[11px] tabular-nums text-doc-secondary sm:pr-4 sm:text-right">
                {entry.timestamp}
              </time>
              <div className="relative hidden items-start justify-center pt-1 sm:flex">
                <span className={styles.shape} aria-label={entry.severity.replaceAll('_', ' ')} />
              </div>
              <p className={`font-mono text-[13px] leading-relaxed text-doc-text sm:pl-4 ${styles.text}`}>
                {entry.event}
              </p>
            </div>
          )
        })}
      </div>
    </div>
  )
}
