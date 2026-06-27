import type { PostmortemData } from '@/lib/types'

interface Props {
  data: PostmortemData
}

export default function ReportHeader({ data }: Props) {
  const overviewRows = [
    ['Vehicle', data.missionOverview.vehicleDesignation],
    ['Launch Date', data.missionOverview.launchDate],
    ['Failure Date', data.missionOverview.failureDate],
    ['Failure Phase', data.missionOverview.failurePhase],
    ['Objective', data.missionOverview.missionObjective],
  ]

  return (
    <>
      <div className="flex flex-col gap-2 bg-doc-text px-6 py-3 text-doc-bg sm:flex-row sm:items-center sm:justify-between sm:px-16">
        <p className="font-mono text-[10px] uppercase tracking-[0.3em]">{data.agency}</p>
        <p className="font-mono text-[10px] uppercase tracking-[0.15em]">
          {data.reportId} / {data.reportDate}
        </p>
      </div>

      <div className="px-6 pb-0 pt-12 sm:px-16">
        <div>
          <p className="font-mono text-xl font-bold uppercase tracking-[0.08em]">
            INCIDENT INVESTIGATION REPORT
          </p>
          <h1 className="mt-2 font-mono text-3xl font-bold uppercase tracking-[0.04em]">
            {data.missionName}
          </h1>
        </div>

        <div className="mt-6 h-px w-full bg-doc-border" />

        <div className="grid gap-10 py-8 md:grid-cols-2">
          <div>
            <h2 className="mb-4 font-mono text-[10px] font-bold uppercase tracking-[0.3em] text-doc-secondary">
              Mission Overview
            </h2>
            <dl className="space-y-4">
              {overviewRows.map(([label, value]) => (
                <div key={label}>
                  <dt className="font-mono text-[11px] uppercase tracking-[0.18em] text-doc-secondary">
                    {label}
                  </dt>
                  <dd className="mt-1 font-mono text-[13px] leading-relaxed text-doc-text">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div>
            <h2 className="mb-4 font-mono text-[10px] font-bold uppercase tracking-[0.3em] text-doc-secondary">
              Board Members
            </h2>
            <ul className="space-y-3">
              {data.boardMembers.map((member) => (
                <li key={member} className="font-mono text-[13px] leading-relaxed text-doc-text">
                  {member}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="h-0.5 w-full bg-doc-rule" />
      </div>
    </>
  )
}
