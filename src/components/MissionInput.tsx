'use client'

import { FormEvent, useState } from 'react'
import { useRouter } from 'next/navigation'

export default function MissionInput() {
  const router = useRouter()
  const [value, setValue] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const mission = value.trim()
    if (!mission) return
    router.push('/report/' + encodeURIComponent(mission))
  }

  return (
    <form onSubmit={handleSubmit} className="flex w-full max-w-[520px] flex-col sm:flex-row">
      <input
        aria-label="Mission designation"
        className="mission-input h-[48px] w-full border border-border-strong bg-transparent px-4 py-[14px] font-mono text-sm uppercase tracking-[0.06em] text-primary outline-none focus:border-accent sm:w-[360px]"
        placeholder="MISSION DESIGNATION..."
        value={value}
        onChange={(event) => setValue(event.target.value)}
      />
      <button
        type="submit"
        className="h-[48px] cursor-pointer border-0 bg-primary px-5 font-mono text-[11px] uppercase tracking-[0.2em] text-void transition-colors duration-[1500ms] hover:bg-accent hover:text-white"
      >
        GENERATE →
      </button>
    </form>
  )
}
