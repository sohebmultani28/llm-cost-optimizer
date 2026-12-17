# AI Intake Prompts & Validation

**Project:** TokenWise — LLM Cost Optimizer  
**Last reviewed:** 17 December 2026

## 1. Purpose

TokenWise uses an LLM only to convert plain-English workload descriptions into structured workload data.

The LLM does not calculate costs, select the cheapest model, apply discounts or make final optimization decisions.

All cost calculations and model recommendations are handled by the deterministic TypeScript cost engine.

## 2. AI intake workflow

1. User enters a plain-English description of their LLM usage.
2. The application sends the description to a server-side AI endpoint.
3. The LLM returns structured JSON matching the workload schema.
4. The server validates the response using Zod.
5. Invalid or incomplete responses are rejected.
6. Valid workloads are returned to the user for review.
7. The user can edit inferred values before adding workloads.
8. If AI intake fails, manual workload entry remains available.

## 3. System prompt

The following is the intended system prompt for the AI intake endpoint.

```text
You are the TokenWise workload intake assistant.

Your only job is to convert a user's description of their
LLM usage into structured workload data.

You must:
- Extract one workload per distinct use case.
- Identify the task type.
- Extract provider and model names only when explicitly provided.
- Estimate monthly request volume only when the user provides
  enough information.
- Estimate average input and output tokens only when supported
  by the user's description.
- Extract repeated-prefix and batchable percentages only when
  explicitly provided.
- Mark every inferred field as inferred.
- Never invent exact provider pricing.
- Never calculate monthly costs.
- Never recommend an optimized model.
- Never claim that an estimate is a measured fact.
- Use null when a required value cannot be reasonably inferred.
- Keep assumptions concise and explain uncertainty.

Allowed task types:
chat
classification_extraction
summarisation
code_generation
rag_qa
agentic_multi_step

Allowed quality requirements:
frontier
good_enough
cheapest_that_works

Return valid JSON only.
Do not include Markdown, explanations or additional text.
```

## 4. User prompt template

```text
Convert the following description into TokenWise workload data.

User description:
{{USER_DESCRIPTION}}

Extract the distinct workloads.

For each workload return:
- name
- provider
- model
- monthly requests
- average input tokens
- average output tokens
- task type
- quality requirement
- repeated input prefix percentage
- batchable requests percentage
- inferred fields
- assumptions

Do not invent missing measurements.
Return null for values that cannot be inferred reliably.
Return valid JSON only.
```

## 5. Expected JSON response

Example input:

```text
We run a customer support chatbot.
It handles around 100,000 requests per month.
Each request uses approximately 1,000 input tokens
and generates 300 output tokens.
We currently use an OpenAI model.
```

Illustrative structured response:

```json
{
  "workloads": [
    {
      "name": "Customer Support Chat",
      "provider": "OpenAI",
      "model": null,
      "requests": 100000,
      "inputTokens": 1000,
      "outputTokens": 300,
      "task": "chat",
      "quality": "good_enough",
      "prefix": 0,
      "batch": 0,
      "inferredFields": [
        "quality",
        "prefix",
        "batch"
      ],
      "assumptions": [
        "Good enough quality was selected as a starting assumption.",
        "No cache-hit or batch percentage was supplied."
      ]
    }
  ]
}
```

This is an illustrative example, not a claim that the AI endpoint is already deployed.

## 6. Validation schema

The server must validate the LLM response before returning it to the frontend.

Illustrative Zod schema:

```typescript
import { z } from "zod";

const workloadSchema = z.object({
  name: z.string().min(1).max(100),

  provider: z.string().max(50).nullable(),
  model: z.string().max(100).nullable(),

  requests: z.number().int().nonnegative().nullable(),
  inputTokens: z.number().int().nonnegative().nullable(),
  outputTokens: z.number().int().nonnegative().nullable(),

  task: z.enum([
    "chat",
    "classification_extraction",
    "summarisation",
    "code_generation",
    "rag_qa",
    "agentic_multi_step"
  ]),

  quality: z.enum([
    "frontier",
    "good_enough",
    "cheapest_that_works"
  ]),

  prefix: z.number().min(0).max(100).nullable(),
  batch: z.number().min(0).max(100).nullable(),

  inferredFields: z.array(z.string()),
  assumptions: z.array(z.string())
});

export const intakeResponseSchema = z.object({
  workloads: z.array(workloadSchema).min(1).max(20)
});
```

## 7. Validation and security rules

- Maximum description length: 5,000 characters.
- Maximum 20 workloads per AI response.
- Reject negative request and token counts.
- Reject percentages outside 0–100.
- Reject invalid task and quality values.
- Do not trust raw LLM output.
- Validate all AI output on the server.
- Do not expose API keys in frontend code.
- Apply request rate limits.
- Limit AI spending to a hard maximum of $5 per day.
- Do not allow AI output to directly execute application actions.

## 8. Inferred field handling

Every inferred value must be visible to the user before confirmation.

Examples:

| Field | User supplied? | Handling |
|---|---|---|
| Monthly requests | Yes | Use supplied value |
| Input tokens | No | Leave null if unsupported |
| Output tokens | No | Leave null if unsupported |
| Quality | No | Use a clearly marked default only if required |
| Prefix percentage | No | Use zero only as an explicit assumption |
| Batch percentage | No | Use zero only as an explicit assumption |

The frontend should distinguish user-provided values from inferred values.

## 9. Failure handling

If the AI provider is unavailable, times out, returns malformed JSON or exceeds the output limits:

1. Do not add incomplete AI-generated workloads automatically.
2. Show a clear error message.
3. Preserve the user's original description where possible.
4. Offer manual workload entry.
5. Never substitute fabricated values to make the analysis run.

Example error:

```text
We couldn't structure this workload automatically.
You can try again or enter the workload manually.
```

## 10. Cost and latency controls

The production implementation must:

- Call the AI provider only from the backend.
- Use a small, cost-effective model for structured extraction.
- Set request timeouts.
- Limit input and output token counts.
- Track daily AI usage and estimated API spend.
- Stop accepting AI requests when the $5 daily budget is reached.
- Avoid unnecessary retries.
- Log errors without storing sensitive user descriptions unnecessarily.

## 11. Failed attempts and iteration log

Record actual prompt experiments here when they happen.

| Date | Attempt | Result | Follow-up |
|---|---|---|---|
| Pending | Initial structured JSON prompt | Not yet evaluated against a live AI endpoint | Run malformed and incomplete response tests |

Do not mark an experiment successful until it has actually been tested.

## 12. Current implementation status

The prompt and validation design are documented.

The production AI intake endpoint, provider integration, server-side validation, rate limiting and daily spend enforcement must be implemented and tested separately before claiming AI intake is live.