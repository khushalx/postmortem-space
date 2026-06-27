export type Severity = 'NOMINAL' | 'ANOMALY' | 'CRITICAL' | 'LOSS_OF_SIGNAL'
export type Priority = 'IMMEDIATE' | 'SHORT_TERM' | 'LONG_TERM'

export interface TimelineEntry {
  timestamp: string
  event: string
  severity: Severity
}

export interface MissionOverview {
  launchDate: string
  vehicleDesignation: string
  missionObjective: string
  failureDate: string
  failurePhase: string
}

export interface CausalChain {
  primaryCause: string
  contributingCauses: string[]
  latentFactors: string[]
}

export interface ContributingFactor {
  category: string
  description: string
}

export interface Recommendation {
  id: string
  priority: Priority
  action: string
}

export interface PostmortemData {
  missionName: string
  reportId: string
  classification: string
  reportDate: string
  agency: string
  boardMembers: string[]
  executiveSummary: string
  missionOverview: MissionOverview
  timeline: TimelineEntry[]
  causalChain: CausalChain
  contributingFactors: ContributingFactor[]
  recommendations: Recommendation[]
}
