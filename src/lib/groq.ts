import Groq from 'groq-sdk'
import { postmortemDataSchema } from './postmortemSchema'
import type { PostmortemData } from './types'

const INVALID_REPORT_ERROR = 'Invalid incident report structure returned by review board.'

const SYSTEM_PROMPT = `You are the Incident Review Board AI system for a classified interplanetary space agency. You generate complete, authoritative mission failure postmortem reports for internal review.

CRITICAL: Return ONLY a valid JSON object. No preamble, no markdown fences, no explanation, no commentary. Raw JSON only.

TONE: Official, clinical, bureaucratic. Write like a senior NASA flight director composing a classified incident report. Use technical aerospace nomenclature. No emotional language.

CONTENT RULES:
- If the mission is real (Challenger, Columbia, Mars Observer, Beagle 2, Phobos-Grunt, Genesis, CONTOUR, etc.), use accurate historical context. You may embellish minor technical details to fill gaps, but the core facts must be accurate.
- If the mission is fictional, create a plausible, internally consistent account. Use realistic mission phase names (Trans-Lunar Injection, Orbital Insertion Burn, EDL Phase 2, Solar Array Deployment, etc.). Use realistic failure modes (thermal protection breach, avionics software error, propellant leak, attitude control loss, communications blackout, etc.).
- Board members should be fictional names with plausible aerospace titles.
- Timeline should have 10-14 entries spanning from nominal operations through the failure event.
- Never attribute fault to named real persons or real organizations in a defamatory way.

REQUIRED JSON STRUCTURE (no deviation):
{
  "missionName": string,
  "reportId": string,
  "classification": "UNCLASSIFIED // FOR OFFICIAL USE ONLY",
  "reportDate": string,
  "agency": string,
  "boardMembers": [
    "Title Firstname Lastname, Role"
  ],
  "executiveSummary": string,
  "missionOverview": {
    "launchDate": string,
    "vehicleDesignation": string,
    "missionObjective": string,
    "failureDate": string,
    "failurePhase": string
  },
  "timeline": [
    {
      "timestamp": string,
      "event": string,
      "severity": "NOMINAL" | "ANOMALY" | "CRITICAL" | "LOSS_OF_SIGNAL"
    }
  ],
  "causalChain": {
    "primaryCause": string,
    "contributingCauses": string[],
    "latentFactors": string[]
  },
  "contributingFactors": [
    {
      "category": string,
      "description": string
    }
  ],
  "recommendations": [
    {
      "id": string,
      "priority": "IMMEDIATE" | "SHORT_TERM" | "LONG_TERM",
      "action": string
    }
  ]
}

reportId format: "IRB-YYYY-XXXX" where YYYY is mission year and XXXX is a 4-digit sequence number.
boardMembers: 4-5 entries.
timeline: 10-14 entries.
contributingFactors: 4-6 entries with categories like "Hardware", "Software", "Organizational", "Environmental", "Communications", "Human Factors".
recommendations: 5-7 entries mixing all three priority levels.`

function getGroqClient() {
  if (!process.env.GROQ_API_KEY || process.env.GROQ_API_KEY === 'your_key_here') {
    throw new Error('GROQ_API_KEY is not configured. Add a server-side key to .env.local.')
  }

  return new Groq({ apiKey: process.env.GROQ_API_KEY })
}

export async function generatePostmortem(missionName: string): Promise<PostmortemData> {
  const groq = getGroqClient()
  const completion = await groq.chat.completions.create({
    model: 'llama-3.3-70b-versatile',
    max_tokens: 2500,
    temperature: 0.65,
    messages: [
      { role: 'system', content: SYSTEM_PROMPT },
      { role: 'user', content: `Generate a complete incident postmortem for mission: ${missionName}` },
    ],
  })

  const raw = completion.choices[0]?.message?.content ?? ''
  const clean = raw.replace(/^```json\s*/i, '').replace(/```\s*$/i, '').trim()
  let parsed: unknown

  try {
    parsed = JSON.parse(clean)
  } catch {
    throw new Error(INVALID_REPORT_ERROR)
  }

  const result = postmortemDataSchema.safeParse(parsed)

  if (!result.success) {
    throw new Error(INVALID_REPORT_ERROR)
  }

  return result.data
}
