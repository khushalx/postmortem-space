'use client'

import ReportCausalChain from '@/components/ReportCausalChain'
import ReportHeader from '@/components/ReportHeader'
import ReportSection from '@/components/ReportSection'
import ReportTimeline from '@/components/ReportTimeline'
import type { ContributingFactor, PostmortemData, Priority } from '@/lib/types'

interface Props {
  data: PostmortemData
}

const categoryBorders: Record<string, string> = {
  Hardware: 'border-l-[var(--accent-blue)]',
  Software: 'border-l-[var(--sev-anomaly)]',
  Organizational: 'border-l-doc-secondary',
  Environmental: 'border-l-[var(--sev-nominal)]',
  Communications: 'border-l-[var(--border-strong)]',
  'Human Factors': 'border-l-[var(--sev-critical)]',
}

const priorityStyles: Record<Priority, string> = {
  IMMEDIATE: 'bg-[var(--sev-critical)] text-white',
  SHORT_TERM: 'bg-[var(--sev-anomaly)] text-white',
  LONG_TERM: 'bg-[#2d6a4a] text-white',
}

function getCategoryBorder(factor: ContributingFactor) {
  return categoryBorders[factor.category] ?? 'border-l-doc-border'
}

export default function PostmortemReport({ data }: Props) {
  return (
    <article className="report-document">
      <div className="bg-doc-bg text-doc-text">
        <ReportHeader data={data} />

        <div className="px-6 py-10 font-mono sm:px-16 sm:py-12">
          <div className="mb-8 flex justify-end">
            <button
              type="button"
              className="print-report-button border border-doc-rule bg-transparent px-3 py-2 font-mono text-[10px] uppercase tracking-[0.2em] text-doc-text transition-colors duration-[1500ms] hover:bg-doc-text hover:text-doc-bg"
              onClick={() => window.print()}
            >
              PRINT REPORT
            </button>
          </div>

          <ReportSection title="Executive Summary">
            <p className="font-mono text-[13px] leading-[1.8] text-doc-text">{data.executiveSummary}</p>
          </ReportSection>

          <ReportSection title="Timeline Of Events">
            <ReportTimeline entries={data.timeline} />
          </ReportSection>

          <ReportSection title="Causal Chain Analysis">
            <ReportCausalChain chain={data.causalChain} />
          </ReportSection>

          <ReportSection title="Contributing Factors">
            <dl className="space-y-6">
              {data.contributingFactors.map((factor) => (
                <div key={`${factor.category}-${factor.description}`}>
                  <dt className="mb-2 inline-block border border-doc-border px-2 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-doc-text">
                    {factor.category}
                  </dt>
                  <dd
                    className={`border-l-2 pl-4 font-mono text-[13px] leading-relaxed text-doc-text ${getCategoryBorder(
                      factor,
                    )}`}
                  >
                    {factor.description}
                  </dd>
                </div>
              ))}
            </dl>
          </ReportSection>

          <ReportSection title="Recommendations">
            <ol className="space-y-5">
              {data.recommendations.map((recommendation) => (
                <li key={recommendation.id} className="font-mono text-[13px] leading-relaxed text-doc-text">
                  <div className="mb-1 flex flex-wrap items-center gap-2">
                    <span className="font-bold">{recommendation.id}</span>
                    <span
                      className={`px-2 py-1 text-[10px] font-bold uppercase tracking-[0.15em] ${priorityStyles[recommendation.priority]}`}
                    >
                      {recommendation.priority.replace('_', ' ')}
                    </span>
                  </div>
                  <p>{recommendation.action}</p>
                </li>
              ))}
            </ol>
          </ReportSection>
        </div>

        <footer className="flex flex-col gap-2 bg-doc-text px-6 py-3 text-doc-bg sm:flex-row sm:items-center sm:justify-between sm:px-16">
          <p className="font-mono text-[10px] uppercase tracking-[0.25em]">
            THIS DOCUMENT IS APPROVED FOR PUBLIC RELEASE
          </p>
          <p className="font-mono text-[10px] uppercase tracking-[0.15em]">{data.reportId}</p>
        </footer>
      </div>
    </article>
  )
}
