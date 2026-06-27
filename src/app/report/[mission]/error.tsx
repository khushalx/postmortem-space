'use client'

interface Props {
  reset: () => void
}

export default function ReportError({ reset }: Props) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-void px-4 text-center">
      <div className="flex max-w-xl flex-col items-center gap-6 font-mono">
        <p className="text-[10px] uppercase tracking-[0.35em] text-muted">
          REPORT STATUS: STRUCTURE VALIDATION FAILED
        </p>
        <div className="space-y-3">
          <h1 className="text-3xl font-bold uppercase tracking-[0.08em] text-primary sm:text-4xl">
            INCIDENT REVIEW FAILED
          </h1>
          <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-secondary">
            BOARD RETURNED INVALID STRUCTURE
          </p>
          <p className="text-[13px] uppercase leading-[1.8] tracking-[0.12em] text-muted">
            THE AUTOMATED REVIEW BOARD COULD NOT VERIFY THE REPORT FORMAT.
          </p>
        </div>
        <button
          type="button"
          className="border border-border-strong bg-transparent px-5 py-3 font-mono text-[10px] uppercase tracking-[0.2em] text-secondary transition-colors duration-[1500ms] hover:border-accent hover:text-primary"
          onClick={reset}
        >
          RETRY REVIEW
        </button>
      </div>
    </main>
  )
}
