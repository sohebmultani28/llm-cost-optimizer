
import { describe, expect, it } from 'vitest';
import { validateIntakeResponse } from './intakeSchema';

describe('LLM intake response validation', () => {
  it('accepts a valid structured workload response', () => {
    const validResponse = {
      workloads: [
        {
          name: 'Customer Support Chat',
          provider: 'OpenAI',
          model: 'GPT-6 Sol',
          monthlyRequests: 100000,
          avgInputTokens: 800,
          avgOutputTokens: 300,
          taskType: 'chat',
          quality: 'good_enough',
          repeatedPrefixPercent: 40,
          batchablePercent: 20,
        },
      ],
    };

    const result = validateIntakeResponse(validResponse);

    expect(result.success).toBe(true);
  });

  it('rejects invalid task types and out-of-range numeric values', () => {
    const invalidResponse = {
      workloads: [
        {
          name: 'Invalid Workload',
          provider: 'OpenAI',
          model: 'GPT-6 Sol',
          monthlyRequests: -100,
          avgInputTokens: 800,
          avgOutputTokens: 300,
          taskType: 'unknown_task',
          quality: 'good_enough',
          repeatedPrefixPercent: 150,
          batchablePercent: 20,
        },
      ],
    };

    const result = validateIntakeResponse(invalidResponse);

    expect(result.success).toBe(false);
  });
});
