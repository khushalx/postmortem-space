import { z } from 'zod'
import type { PostmortemData } from './types'

export const severitySchema = z.enum(['NOMINAL', 'ANOMALY', 'CRITICAL', 'LOSS_OF_SIGNAL'])

export const prioritySchema = z.enum(['IMMEDIATE', 'SHORT_TERM', 'LONG_TERM'])

export const timelineEntrySchema = z.object({
  timestamp: z.string(),
  event: z.string(),
  severity: severitySchema,
})

export const missionOverviewSchema = z.object({
  launchDate: z.string(),
  vehicleDesignation: z.string(),
  missionObjective: z.string(),
  failureDate: z.string(),
  failurePhase: z.string(),
})

export const causalChainSchema = z.object({
  primaryCause: z.string(),
  contributingCauses: z.array(z.string()),
  latentFactors: z.array(z.string()),
})

export const contributingFactorSchema = z.object({
  category: z.string(),
  description: z.string(),
})

export const recommendationSchema = z.object({
  id: z.string(),
  priority: prioritySchema,
  action: z.string(),
})

export const postmortemDataSchema: z.ZodType<PostmortemData> = z.object({
  missionName: z.string(),
  reportId: z.string(),
  classification: z.string(),
  reportDate: z.string(),
  agency: z.string(),
  boardMembers: z.array(z.string()),
  executiveSummary: z.string(),
  missionOverview: missionOverviewSchema,
  timeline: z.array(timelineEntrySchema),
  causalChain: causalChainSchema,
  contributingFactors: z.array(contributingFactorSchema),
  recommendations: z.array(recommendationSchema),
})
