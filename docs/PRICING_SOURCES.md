# TokenWise — Model Pricing Sources

## 1. Purpose

TokenWise uses a model pricing catalogue to estimate monthly LLM spending and compare potential optimization opportunities.

Pricing information is maintained separately from the cost calculation logic so that model rates can be updated without rewriting the calculation engine.

## 2. Pricing Providers

The pricing catalogue covers models from the following providers:

- OpenAI
- Anthropic
- Google Gemini
- Mistral
- DeepSeek
- Groq
- Together AI

## 3. Official Pricing References

The following official provider pages should be used as the primary references when reviewing or updating model prices.

| Provider | Official Pricing Page |
|---|---|
| OpenAI | https://openai.com/api/pricing/ |
| Anthropic | https://www.anthropic.com/pricing |
| Google Gemini | https://ai.google.dev/gemini-api/docs/pricing |
| Mistral | https://mistral.ai/pricing |
| DeepSeek | https://api-docs.deepseek.com/quick_start/pricing |
| Groq | https://groq.com/pricing |
| Together AI | https://www.together.ai/pricing |

## 4. Pricing Assumptions

The cost engine uses the pricing values stored in:

`src/data/pricing.ts`

The estimates depend on:

- Monthly request volume.
- Average input tokens per request.
- Average output tokens per request.
- Input and output token rates.
- Applicable caching assumptions.
- Batch processing eligibility.
- Model selection.

The pricing catalogue should be checked against the official provider pages before making production pricing claims.

## 5. Cost Calculation Method

Estimated monthly token usage:

```text
Monthly Input Tokens =
Monthly Requests × Input Tokens per Request

Monthly Output Tokens =
Monthly Requests × Output Tokens per Request
```

Estimated base cost:

```text
Input Cost =
(Monthly Input Tokens / 1,000,000) × Input Price per Million

Output Cost =
(Monthly Output Tokens / 1,000,000) × Output Price per Million

Base Monthly Cost =
Input Cost + Output Cost
```

The optimization engine then evaluates applicable caching, batch processing, and discount assumptions.

## 6. Optimization Assumptions

TokenWise evaluates potential savings from:

- Prompt caching for repeated instructions.
- Batch processing for eligible workloads.
- Switching to a more cost-effective model that meets the selected quality requirement.
- The configured Meterline discount assumption of 20%.

These are estimates, not guaranteed savings. Actual costs depend on provider billing rules, usage patterns, and model availability.

## 7. Maintenance

Pricing information can change when providers update their models or billing rates.

The pricing catalogue should be reviewed periodically. Any updated rate should be checked against its official provider source and reflected in the corresponding project data.

## 8. Important Disclaimer

TokenWise provides estimated costs for planning and comparison. It does not represent an official billing statement from any AI provider.

Users should verify current rates directly with their selected provider before making purchasing or migration decisions.