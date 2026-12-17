# TokenWise – Pricing Sources

## 1. Purpose

This document records the official pricing references used by TokenWise to estimate LLM API costs.

All prices are represented in USD per one million tokens (MTok), unless explicitly stated otherwise.

Pricing is subject to change. The application uses a local pricing catalogue, so estimates should not be treated as live provider quotes.

## 2. Verification Information

- Verification date: December 17, 2026
- Currency: USD
- Pricing unit: USD per 1 million tokens
- Pricing type: Standard API token pricing
- Catalogue location: `src/data/pricing.ts`

Official provider documentation should always take precedence over this local catalogue.

## 3. Official Pricing Sources

| Provider | Official pricing reference |
|---|---|
| OpenAI | https://developers.openai.com/api/docs/pricing |
| Anthropic | https://platform.claude.com/docs/en/about-claude/pricing |
| Google Gemini | https://ai.google.dev/gemini-api/docs/pricing |
| Mistral | https://docs.mistral.ai/inference/pricing |
| DeepSeek | https://api-docs.deepseek.com/quick_start/pricing/ |
| Groq | https://console.groq.com/docs/models |
| Together AI | https://www.together.ai/pricing |

## 4. Catalogue Pricing

The following table describes the rates currently entered in `src/data/pricing.ts`.

These are catalogue values, not a guarantee that every model name and rate has been independently reconciled with the provider's current documentation.

### OpenAI

| Catalogue model | Input / MTok | Output / MTok | Cached input / MTok |
|---|---:|---:|---:|
| GPT-6.3 Astra | $8.00 | $40.00 | $0.40 |
| GPT-6.2 Sol | $2.00 | $10.00 | $0.10 |
| GPT-6 Luna | $0.10 | $0.50 | $0.01 |

Source: https://developers.openai.com/api/docs/pricing

### Anthropic

| Catalogue model | Input / MTok | Output / MTok | Cached input / MTok |
|---|---:|---:|---:|
| Claude Fable 5.2 | $8.00 | $40.00 | $0.25 |
| Claude Opus 5.5 | $4.00 | $20.00 | $0.20 |
| Claude Haiku 5.5 | $0.10 | $0.50 | Not configured |

Source: https://platform.claude.com/docs/en/about-claude/pricing

### Google Gemini

| Catalogue model | Input / MTok | Output / MTok |
|---|---:|---:|
| Gemini 3.1 Pro | $2.00 | $12.00 |
| Gemini 3 Flash | $0.50 | $3.00 |
| Gemini 3.1 Flash-Lite | $0.25 | $1.50 |

Source: https://ai.google.dev/gemini-api/docs/pricing

**Verification note:** These catalogue values require a model-by-model check against the official pricing page before being treated as verified rates.

### Mistral

| Catalogue model | Input / MTok | Output / MTok | Cached input / MTok |
|---|---:|---:|---:|
| Mistral Large 4 | $0.70 | $2.10 | $0.07 |
| Mistral Small 4 | $0.15 | $0.60 | $0.015 |
| Ministral 3 3B | $0.10 | $0.10 | $0.01 |

Source: https://docs.mistral.ai/inference/pricing

### DeepSeek

| Catalogue model | Input / MTok | Output / MTok |
|---|---:|---:|
| DeepSeek V4 Pro | $0.66 | $1.98 |
| DeepSeek Flash | $0.15 | $0.60 |

Source: https://api-docs.deepseek.com/quick_start/pricing/

**Important pricing conditions:**

- The listed catalogue rates represent off-peak pricing.
- Peak rates are double the off-peak rates.
- Official cache-hit prices are published separately.
- The current catalogue does not yet model peak/off-peak scheduling or DeepSeek cache-hit pricing.

### Groq

| Catalogue model | Input / MTok | Output / MTok |
|---|---:|---:|
| GPT OSS 120B | $0.33 | $0.71 |
| GPT OSS 20B | $0.17 | $0.36 |
| Llama 3.1 8B | Not published | Not published |

Source: https://console.groq.com/docs/models

The Llama 3.1 8B model is marked as Contact Sales in the provider documentation and is excluded from numerical cost calculations.

### Together AI

| Catalogue model | Input / MTok | Output / MTok | Cached input / MTok |
|---|---:|---:|---:|
| Kimi K3.1 Pro | $2.00 | $10.00 | $0.20 |
| MiniMax M3.1 Flash | $0.15 | $0.60 | $0.015 |
| Qwen3.8 Flash | $0.15 | $0.47 | Not configured |

Source: https://www.together.ai/pricing

## 5. Optimization Pricing Rules

### Prompt caching

Caching is only calculated when the selected model has a configured cached-input rate.

The current implementation treats the workload's repeated-prefix percentage as an assumed cache-hit percentage.

Actual cache hits depend on provider-specific caching rules, prompt structure, and cache eligibility.

### Batch processing

Batch savings are applied only when a model has an explicitly configured batch discount.

The current catalogue configures a 50% batch discount for Claude Opus 5.5.

Other providers and models must not receive assumed batch savings without an applicable documented rate.

### Meterline committed capacity

The assignment scenario assumes a 20% committed-capacity discount.

The current cost engine models 100% of the workload as eligible for this discount.

This is a scenario assumption, not a verified public provider price.

## 6. Pricing Limitations and Reconciliation

The following issues must be addressed before presenting the catalogue as fully verified:

1. **OpenAI model naming:** The catalogue contains GPT-6.3 Astra, while the checked official pricing page lists GPT-6.2 Astra. Confirm the exact model ID and rate.
2. **Anthropic caching:** The official page lists Claude Fable 5.2 cache hits at $0.20/MTok, while the catalogue currently uses $0.25.
3. **Google Gemini:** Recheck all three catalogue model names and rates directly against the official pricing page.
4. **DeepSeek caching:** Official cache-hit rates are published, but they are not yet configured in the catalogue.
5. **DeepSeek peak pricing:** The current catalogue does not dynamically adjust rates during peak hours.
6. **Batch processing:** Batch discounts are provider- and model-specific. Do not assume a universal 50% discount.
7. **Pricing freshness:** A local catalogue can become outdated and should be rechecked regularly.

Until these items are reconciled, optimization results should be described as estimates based on the configured catalogue.

## 7. Updating Pricing

When updating a model's pricing:

1. Open the provider's official pricing documentation.
2. Confirm the exact model identifier.
3. Record standard input and output rates.
4. Record cached-input rates where published.
5. Verify batch pricing independently.
6. Update `src/data/pricing.ts`.
7. Update this document.
8. Run the automated tests.
9. Commit the change with a descriptive Git message.

## 8. References

- OpenAI API Pricing: https://developers.openai.com/api/docs/pricing
- Anthropic API Pricing: https://platform.claude.com/docs/en/about-claude/pricing
- Google Gemini Pricing: https://ai.google.dev/gemini-api/docs/pricing
- Mistral API Pricing: https://docs.mistral.ai/inference/pricing
- DeepSeek Pricing: https://api-docs.deepseek.com/quick_start/pricing/
- Groq Supported Models: https://console.groq.com/docs/models
- Together AI Pricing: https://www.together.ai/pricing

---

**Document status:** Official source references recorded. Catalogue reconciliation is still required for the discrepancies listed above.