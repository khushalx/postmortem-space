import WireframeOrb from '@/components/WireframeOrb'

const sequenceItems = [
  { label: 'BOARD CONVENING', delay: '0s' },
  { label: 'ANALYZING CAUSAL CHAIN', delay: '1.8s' },
  { label: 'COMPILING RECOMMENDATIONS', delay: '3.6s' },
]

export default function Loading() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-10 bg-void px-6 text-center">
      <p className="animate-terminal-blink font-mono text-[11px] uppercase tracking-[0.3em] text-secondary">
        RETRIEVING INCIDENT RECORD...
      </p>

      <div className="h-px w-full max-w-md bg-border-subtle">
        <hr className="m-0 h-px animate-line-reveal border-0 bg-secondary" />
      </div>

      <div className="w-[13ch] overflow-hidden">
        <p className="animate-text-reveal overflow-hidden whitespace-nowrap font-mono text-5xl text-muted">
          IRB-????-????
        </p>
      </div>

      <div className="flex flex-col gap-3">
        {sequenceItems.map((item) => (
          <p
            key={item.label}
            className="animate-sequence-fade font-mono text-[10px] uppercase tracking-[0.25em] text-muted opacity-0"
            style={{ animationDelay: item.delay }}
          >
            {item.label}
          </p>
        ))}
      </div>

      <div className="opacity-60">
        <WireframeOrb size={180} />
      </div>
    </main>
  )
}
