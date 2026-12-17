
import { z } from 'zod';

export const taskTypes = [
  'chat',
  'classification',
  'summarization',
  'code_generation',
  'rag',
  'agentic',
] as const;

export const qualityRequirements = [
  'frontier',
  'good_enough',
  'cheapest',
] as const;

export const providers = [
  'OpenAI',
  'Anthropic',
  'Google',
  'Mistral',
  'DeepSeek',
  'Groq',
  'Together',
] as const;

const workloadSchema = z.object({
  name: z.string().trim().min(1).max(100),

  provider: z.enum(providers),

  model: z.string().trim().min(1).max(100),

  monthlyRequests: z.number()
    .int()
    .min(1)
    .max(1_000_000_000),

  avgInputTokens: z.number()
    .int()
    .min(0)
    .max(10_000_000),

  avgOutputTokens: z.number()
    .int()
    .min(0)
    .max(10_000_000),

  taskType: z.enum(taskTypes),

  quality: z.enum(qualityRequirements),

  repeatedPrefixPercent: z.number()
    .min(0)
    .max(100),

  batchablePercent: z.number()
    .min(0)
    .max(100),
}).strict();

export const intakeResponseSchema = z.object({
  workloads: z.array(workloadSchema).min(1).max(50),
}).strict();

export type IntakeResponse = z.infer<typeof intakeResponseSchema>;

export type IntakeWorkload = z.infer<typeof workloadSchema>;

/**
 * Validates structured output returned by an AI intake model.
 * Invalid or unexpected fields are rejected.
 */
export function validateIntakeResponse(input: unknown) {
  return intakeResponseSchema.safeParse(input);
}
