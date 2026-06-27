'use client'

import { useRouter } from 'next/navigation'

const sampleMissions = [
  'CHALLENGER',
  'COLUMBIA',
  'BEAGLE 2',
  'MARS OBSERVER',
  'ICARUS-IX',
  'HERMES STATION',
] as const

export default function SampleMissions() {
  const router = useRouter()

  return (
    <div className="flex max-w-2xl flex-wrap items-center justify-center gap-2">
      <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">TRY:</span>
      {sampleMissions.map((mission) => (
        <button
          key={mission}
          type="button"
          className="border border-border-strong bg-transparent px-3 py-2 font-mono text-[10px] uppercase tracking-[0.12em] text-secondary transition-colors duration-[1500ms] hover:border-accent hover:text-primary"
          onClick={() => router.push('/report/' + encodeURIComponent(mission))}
        >
          {mission}
        </button>
      ))}
    </div>
  )
}
