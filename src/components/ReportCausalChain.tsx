import type { CausalChain } from '@/lib/types'

interface Props {
  chain: CausalChain
}

export default function ReportCausalChain({ chain }: Props) {
  return (
    <div className="space-y-5">
      <div>
        <p className="mb-2 font-mono text-[10px] font-bold uppercase tracking-[0.25em] text-doc-secondary">
          Latent Factors
        </p>
        <div className="flex flex-wrap gap-2">
          {chain.latentFactors.map((factor) => (
            <div
              key={factor}
              className="border border-dashed border-doc-border px-[14px] py-[10px] font-mono text-[12px] leading-relaxed text-doc-text"
            >
              {factor}
            </div>
          ))}
        </div>
      </div>

      <div className="text-center font-mono text-xl text-doc-secondary">↓</div>

      <div>
        <p className="mb-2 font-mono text-[10px] font-bold uppercase tracking-[0.25em] text-doc-secondary">
          Contributing Causes
        </p>
        <div className="flex flex-wrap gap-2">
          {chain.contributingCauses.map((cause) => (
            <div
              key={cause}
              className="border border-doc-border px-[14px] py-[10px] font-mono text-[12px] leading-relaxed text-doc-text"
            >
              {cause}
            </div>
          ))}
        </div>
      </div>

      <div className="text-center font-mono text-xl text-doc-secondary">↓</div>

      <div>
        <p className="mb-2 font-mono text-[10px] font-bold uppercase tracking-[0.25em] text-doc-secondary">
          Primary Cause
        </p>
        <div className="bg-[var(--sev-critical)] px-[14px] py-[10px] font-mono text-[12px] font-bold leading-relaxed text-white">
          {chain.primaryCause}
        </div>
      </div>
    </div>
  )
}
