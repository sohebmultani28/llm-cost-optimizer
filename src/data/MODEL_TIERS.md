# Model Tiers & Task Suitability

**Project:** TokenWise — LLM Cost Optimizer  
**Last reviewed:** 17 December 2026

## 1. Purpose

TokenWise groups models into three internal cost-optimization tiers: Flagship, Mid and Budget.

These tiers are provisional selection categories. They are not universal quality rankings or guarantees that a model will perform equally well across every task.

The optimizer uses these tiers alongside the user's quality requirement to filter candidate models before comparing estimated costs.

## 2. Tier definitions

| Tier | Meaning | Intended use |
|---|---|---|
| Flagship | Higher-capability models intended for demanding tasks | Complex reasoning, difficult coding, multi-step agent workflows |
| Mid | General-purpose models intended to balance capability and cost | Summarisation, support conversations, RAG and everyday coding |
| Budget | Lower-cost models intended for simpler, well-defined tasks | Classification, extraction, short summaries and simple routing |

A model's tier is a product-design classification, not a verified benchmark score.

## 3. Task suitability matrix

| Task type | Starting tier | Evaluation criteria |
|---|---|---|
| Chat / customer support | Mid | Answer quality, consistency, latency and escalation rate |
| Classification / extraction | Budget | Exact-match accuracy, structured output validity and error rate |
| Summarisation | Mid | Coverage, factual consistency and output length |
| Code generation | Flagship or Mid | Test pass rate, correctness and security |
| RAG / Q&A | Mid | Groundedness, citation accuracy and retrieval faithfulness |
| Agentic / multi-step | Flagship | Task completion, tool-use reliability and recovery from errors |

These are starting recommendations only. Actual workload evaluations should override generic assumptions.

## 4. Catalogue model mapping

The current application catalogue uses the following provisional mapping:

| Provider | Flagship | Mid | Budget |
|---|---|---|---|
| OpenAI | GPT-6.3 Astra | GPT-6.2 Sol | GPT-6 Luna |
| Anthropic | Claude Fable 5.2 | Claude Opus 5.5 | Claude Haiku 5.5 |
| Google Gemini | Gemini 3.1 Pro | Gemini 3 Flash | Gemini 3.1 Flash-Lite |
| Mistral | Mistral Large 4 | Mistral Small 4 | Ministral 3 3B |
| DeepSeek | DeepSeek V4 Pro | Not configured | DeepSeek Flash |
| Groq | GPT OSS 120B | GPT OSS 20B | Llama 3.1 8B |
| Together AI | Kimi K3.1 Pro | MiniMax M3.1 Flash | Qwen 3.8 Flash |

**Important catalogue limitations:**
- Google Gemini entries currently have null pricing until their exact model rates are independently verified.
- Groq Llama 3.1 8B is excluded from cost calculations because the current catalogue does not have a verified numeric rate.
- DeepSeek currently has no configured Mid-tier model.
- Provider availability, model IDs and prices can change. The catalogue must be reviewed before production use.

## 5. Benchmark evidence and methodology

Public benchmarks provide useful evidence, but no single benchmark proves that a model is best for every workload.

Examples of relevant evaluations:

- **SWE-bench:** useful for assessing software engineering and code-repository problem solving.
- **Terminal-Bench:** useful for evaluating multi-step terminal and tool-based work.
- **GPQA:** useful for assessing difficult scientific reasoning.
- **MMLU-Pro:** useful for broad knowledge and reasoning comparisons.
- **Humanity's Last Exam:** useful for evaluating difficult multidisciplinary questions.

A published benchmark comparison should always be checked for:
1. Exact model version.
2. Evaluation date and benchmark version.
3. Tool access and prompting conditions.
4. Whether results are provider-reported or independently evaluated.
5. Sample size and evaluation methodology.

### Reference material

1. [AI Lounge — Model benchmark comparison](https://ai.lounge.ai/benchmarks)  
   A cross-provider comparison covering coding, reasoning and agentic benchmarks. Its results are useful as a starting point, not as a substitute for testing our own workloads.

2. [Anthropic — Claude Opus 5.5 System Card](https://assets.claude.com/fc1b44717c85dc068bc6ba5024219938094694bd.pdf)  
   Contains model evaluation results, including software engineering and terminal-oriented benchmarks.

3. [Google DeepMind — Gemini model evaluations](https://deepmind.google/models/gemini/)  
   Provides published evaluation comparisons and methodology references.

4. [Android Developers — LLM Benchmark](https://developer.android.com/bench/archive)  
   Provides an example of task-specific model evaluation with accuracy ranges, latency and cost.

## 6. How TokenWise uses these tiers

The current deterministic optimizer follows this process:

1. Read the workload's selected quality requirement.
2. Filter catalogue models by the allowed tier.
3. Exclude models without numeric input and output pricing.
4. Estimate each remaining model's workload cost.
5. Apply configured provider optimizations and the Meterline scenario discount.
6. Compare eligible estimated costs and select the lowest-cost eligible candidate.

Quality filters:

| User requirement | Eligible tiers |
|---|---|
| Frontier | Flagship |
| Good enough | Flagship and Mid |
| Cheapest that works | Flagship, Mid and Budget |

The optimizer does not claim that the cheapest eligible model has passed a workload-specific quality test.

## 7. Known limitations and future validation

Current limitations:

- The tier mapping is manually maintained.
- Public benchmark scores do not directly predict performance on a customer's private workload.
- No internal evaluation dataset is currently available.
- The optimizer does not run live model quality tests.
- Some catalogue entries have incomplete pricing and are excluded from cost calculations.

Planned improvements:

1. Build representative test datasets for each task type.
2. Run the same workload against multiple candidate models.
3. Measure accuracy, latency, token usage and cost.
4. Add human review for subjective quality assessments.
5. Store benchmark results with model version and evaluation date.
6. Re-evaluate recommendations when provider prices or model versions change.

## 8. Decision principle

**Optimize for the lowest cost that meets the required quality—not simply the lowest token price.**

A cheaper model should only replace an existing model when the workload's quality requirements are satisfied. Until workload-specific evaluation exists, recommendations must be presented as estimates with clear limitations.