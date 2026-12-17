# Automated Tests — TokenWise

**Project:** LLM Cost Optimizer  
**Last updated:** 17 December 2026

## 1. Test setup

TokenWise uses Vitest for automated testing and Zod for structured LLM intake response validation.

Test files:

- `src/utils/costEngine.test.ts`
- `src/utils/intakeSchema.test.ts`

Run all automated tests:

```bash
npm run test
```

Run tests in watch mode:

```bash
npm run test:watch
```

## 2. Current test results

**Latest verified result — 17 December 2026:**

- Test files: 2 passed
- Total tests: 11 passed
- Failed tests: 0

Both test files passed successfully in the local development environment.

## 3. Cost engine tests

Implemented in `src/utils/costEngine.test.ts`.

| No. | Test | What it checks |
|---|---|---|
| 1 | Calculates normal input/output cost | Verifies cost calculation using request volume and token pricing. |
| 2 | Returns null if pricing unavailable | Ensures models without numeric pricing are not included in cost calculations. |
| 3 | Calculates cache savings | Checks that cached input tokens use the configured cache price. |
| 4 | Applies configured batch discount | Verifies batch savings when a model has an explicit batch discount. |
| 5 | Does not invent batch savings | Ensures no batch discount is applied when pricing data does not configure one. |
| 6 | Selects eligible flagship model | Checks model selection when the current model does not meet the selected quality requirement. |
| 7 | Selects cheapest available catalogue option | Checks that the cheapest eligible priced model is selected for the cheapest quality requirement. |
| 8 | Prevents optimization levers from being double-counted | Checks caching, batch savings and Meterline savings in sequence. |
| 9 | Rejects invalid workload percentages | Checks that invalid prefix and batch percentages are rejected. |

## 4. Double-counting test

The cost engine applies optimization steps in a defined order:

1. Calculate the original input and output cost.
2. Apply cache pricing to the assumed cached input share.
3. Apply configured batch savings to eligible regular input and output costs.
4. Apply the Meterline committed-capacity discount to the remaining eligible spend.

The automated test verifies that these savings are applied sequentially rather than repeatedly subtracting savings from the original cost.

This helps prevent the same savings from being counted more than once.

## 5. LLM output validation tests

Implemented in `src/utils/intakeSchema.test.ts`.

The intake response is validated using a Zod schema in `src/utils/intakeSchema.ts`.

| No. | Test | What it checks |
|---|---|---|
| 10 | Accepts a valid structured workload response | Confirms that a correctly structured workload response passes validation. |
| 11 | Rejects invalid task types and numeric values | Confirms that unsupported task types, negative request counts and percentages outside 0–100 are rejected. |

These tests validate structured intake data without requiring a live AI provider response.

**Important:** The runtime schema validation is implemented, but a production AI intake endpoint and live provider integration are not yet implemented.

## 6. Additional quality checks

The following commands were successfully executed on 17 December 2026.

| Check | Command | Result |
|---|---|---|
| TypeScript | `npx tsc -b --pretty false` | Passed |
| ESLint | `npm run lint` | Passed |
| Production build | `npm run build` | Passed |
| Automated tests | `npm run test` | 11 passed |

## 7. Testing limitations

- Automated tests currently cover deterministic cost calculations and structured intake validation.
- Live AI provider responses are not yet tested.
- The AI intake endpoint is not yet connected to a production backend.
- Pricing accuracy depends on provider pricing data and its verification date.
- Cache savings depend on the actual cache-hit rate matching the workload assumption.
- The Meterline discount is a documented scenario assumption, not a confirmed customer contract.

The test suite will be expanded as the AI intake and backend features are implemented.