import MissionInput from '@/components/MissionInput'
import SampleMissions from '@/components/SampleMissions'
import WireframeOrb from '@/components/WireframeOrb'

export default function Home() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-void px-4">
      <div className="relative z-10 flex w-full flex-col items-center gap-8 text-center">
        <span className="font-mono text-[10px] uppercase tracking-[0.35em] text-muted">
          INCIDENT REVIEW BOARD — CLASSIFICATION SYSTEM
        </span>

        <h1 className="font-mono text-[1.75rem] font-bold tracking-[0.04em] text-primary sm:text-4xl md:text-5xl">
          POSTMORTEM.SPACE
        </h1>

        <p className="max-w-sm font-sans text-sm leading-relaxed text-secondary">
          Enter any space mission designation. The board will convene.
        </p>

        <MissionInput />

        <SampleMissions />
      </div>

      <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-45 md:opacity-70">
        <WireframeOrb size={340} mobileSize={220} />
      </div>
    </main>
  )
}
