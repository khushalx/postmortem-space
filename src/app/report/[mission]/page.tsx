import PostmortemReport from '@/components/PostmortemReport'
import { generatePostmortem } from '@/lib/groq'

interface Props {
  params: { mission: string }
}

export default async function ReportPage({ params }: Props) {
  const missionName = decodeURIComponent(params.mission)
  const data = await generatePostmortem(missionName)

  return (
    <main className="min-h-screen px-4 py-16" style={{ background: 'var(--bg-void)' }}>
      <PostmortemReport data={data} />
    </main>
  )
}
