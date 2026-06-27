import type { ReactNode } from 'react'

interface Props {
  title: string
  children: ReactNode
}

export default function ReportSection({ title, children }: Props) {
  return (
    <section className="mt-10">
      <h2 className="mb-3 border-b border-doc-border pb-1 font-mono text-[10px] font-bold uppercase tracking-[0.3em] text-doc-text">
        {title}
      </h2>
      {children}
    </section>
  )
}
