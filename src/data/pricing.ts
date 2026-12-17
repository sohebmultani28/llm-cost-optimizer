
export type ModelPricing = {
  id: string;
  provider: string;
  name: string;
  tier: "flagship" | "mid" | "budget";
  inputPerMillion: number | null;
  outputPerMillion: number | null;
  cachedInputPerMillion?: number;
  batchDiscount?: number;
  pricingNote?: string;
  source: string;
  verifiedAt: string;
};

export const PRICING_VERIFIED_AT = "2026-12-17";

const SOURCES = {
  openai: "https://developers.openai.com/api/docs/pricing",
  anthropic: "https://platform.claude.com/docs/en/about-claude/pricing",
  google: "https://ai.google.dev/gemini-api/docs/pricing",
  mistral: "https://docs.mistral.ai/inference/pricing",
  deepseek: "https://api-docs.deepseek.com/quick_start/pricing/",
  groq: "https://console.groq.com/docs/models",
  together: "https://www.together.ai/pricing",
};

export const MODEL_PRICING: ModelPricing[] = [
  // OPENAI
  {
    id: "gpt-6.3-astra",
    provider: "OpenAI",
    name: "GPT-6.3 Astra",
    tier: "flagship",
    inputPerMillion: 8,
    outputPerMillion: 40,
    cachedInputPerMillion: 0.4,
    batchDiscount: 0.5,
    source: SOURCES.openai,
    verifiedAt: PRICING_VERIFIED_AT,
    pricingNote: "Standard API rates. Batch API offers 50% discount.",
  },
  {
    id: "gpt-6.2-sol",
    provider: "OpenAI",
    name: "GPT-6.2 Sol",
    tier: "mid",
    inputPerMillion: 2,
    outputPerMillion: 10,
    cachedInputPerMillion: 0.1,
    batchDiscount: 0.5,
    source: SOURCES.openai,
    verifiedAt: PRICING_VERIFIED_AT,
    pricingNote: "Standard API rates. Batch API offers 50% discount.",
  },
  {
    id: "gpt-6-luna",
    provider: "OpenAI",
    name: "GPT-6 Luna",
    tier: "budget",
    inputPerMillion: 0.1,
    outputPerMillion: 0.5,
    cachedInputPerMillion: 0.01,
    batchDiscount: 0.5,
    source: SOURCES.openai,
    verifiedAt: PRICING_VERIFIED_AT,
    pricingNote: "Standard API rates. Batch API offers 50% discount.",
  },

  // ANTHROPIC
  {
    id: "claude-fable-5-2",
    provider: "Anthropic",
    name: "Claude Fable 5.2",
    tier: "flagship",
    inputPerMillion: 8,
    outputPerMillion: 40,
    cachedInputPerMillion: 0.2,
    batchDiscount: 0.5,
    source: SOURCES.anthropic,
    verifiedAt: PRICING_VERIFIED_AT,
    pricingNote: "Cache read rate. Batch API offers 50% discount on input and output.",
  },
  {
    id: "claude-opus-5-5",
    provider: "Anthropic",
    name: "Claude Opus 5.5",
    tier: "mid",
    inputPerMillion: 4,
    outputPerMillion: 20,
    cachedInputPerMillion: 0.2,
    batchDiscount: 0.5,
    source: SOURCES.anthropic,
    verifiedAt: PRICING_VERIFIED_AT,
    pricingNote: "Batch API offers 50% discount on input and output.",
  },
  {
    id: "claude-haiku-5-5",
    provider: "Anthropic",
    name: "Claude Haiku 5.5",
    tier: "budget",
    inputPerMillion: 0.1,
    outputPerMillion: 0.5,
    cachedInputPerMillion: 0.01,
    batchDiscount: 0.5,
    source: SOURCES.anthropic,
    verifiedAt: PRICING_VERIFIED_AT,
    pricingNote: "Starting rates for prompts up to 100K tokens. Batch discount applies to input and output.",
  },

  // GOOGLE GEMINI
  // Rates are intentionally null until independently verified.
  {
    id: "gemini-3.1-pro-preview",
    provider: "Google Gemini",
    name: "Gemini 3.1 Pro",
    tier: "flagship",
    inputPerMillion: null,
    outputPerMillion: null,
    source: SOURCES.google,
    verifiedAt: PRICING_VERIFIED_AT,
    pricingNote: "Verify current model availability and rates on Google's official pricing page. Excluded from cost calculations.",
  },
  {
    id: "gemini-3-flash-preview",
    provider: "Google Gemini",
    name: "Gemini 3 Flash",
    tier: "mid",
    inputPerMillion: null,
    outputPerMillion: null,
    source: SOURCES.google,
    verifiedAt: PRICING_VERIFIED_AT,
    pricingNote: "Verify current model availability and rates on Google's official pricing page. Excluded from cost calculations.",
  },
  {
    id: "gemini-3.1-flash-lite",
    provider: "Google Gemini",
    name: "Gemini 3.1 Flash-Lite",
    tier: "budget",
    inputPerMillion: null,
    outputPerMillion: null,
    source: SOURCES.google,
    verifiedAt: PRICING_VERIFIED_AT,
    pricingNote: "Verify current model availability and rates on Google's official pricing page. Excluded from cost calculations.",
  },

  // MISTRAL
  {
    id: "mistral-large-4",
    provider: "Mistral",
    name: "Mistral Large 4",
    tier: "flagship",
    inputPerMillion: 0.7,
    outputPerMillion: 2.1,
    cachedInputPerMillion: 0.07,
    source: SOURCES.mistral,
    verifiedAt: PRICING_VERIFIED_AT,
  },
  {
    id: "mistral-small-4",
    provider: "Mistral",
    name: "Mistral Small 4",
    tier: "mid",
    inputPerMillion: 0.15,
    outputPerMillion: 0.6,
    cachedInputPerMillion: 0.015,
    source: SOURCES.mistral,
    verifiedAt: PRICING_VERIFIED_AT,
  },
  {
    id: "ministral-3-3b",
    provider: "Mistral",
    name: "Ministral 3 3B",
    tier: "budget",
    inputPerMillion: 0.1,
    outputPerMillion: 0.1,
    cachedInputPerMillion: 0.01,
    source: SOURCES.mistral,
    verifiedAt: PRICING_VERIFIED_AT,
  },

  // DEEPSEEK
  {
    id: "deepseek-v4-pro",
    provider: "DeepSeek",
    name: "DeepSeek V4 Pro",
    tier: "flagship",
    inputPerMillion: 0.66,
    outputPerMillion: 1.98,
    cachedInputPerMillion: 0.022,
    source: SOURCES.deepseek,
    verifiedAt: PRICING_VERIFIED_AT,
    pricingNote: "Off-peak rates. Peak input and output rates are double. Cache-hit rate is also time-dependent.",
  },
  {
    id: "deepseek-flash",
    provider: "DeepSeek",
    name: "DeepSeek Flash",
    tier: "budget",
    inputPerMillion: 0.15,
    outputPerMillion: 0.6,
    cachedInputPerMillion: 0.003,
    source: SOURCES.deepseek,
    verifiedAt: PRICING_VERIFIED_AT,
    pricingNote: "Off-peak rates. Peak input and output rates are double. Cache-hit rate is also time-dependent.",
  },

  // GROQ
  {
    id: "openai/gpt-oss-120b",
    provider: "Groq",
    name: "GPT OSS 120B",
    tier: "flagship",
    inputPerMillion: 0.33,
    outputPerMillion: 0.71,
    source: SOURCES.groq,
    verifiedAt: PRICING_VERIFIED_AT,
  },
  {
    id: "openai/gpt-oss-20b",
    provider: "Groq",
    name: "GPT OSS 20B",
    tier: "mid",
    inputPerMillion: 0.17,
    outputPerMillion: 0.36,
    source: SOURCES.groq,
    verifiedAt: PRICING_VERIFIED_AT,
  },
  {
    id: "llama-3.1-8b-instant",
    provider: "Groq",
    name: "Llama 3.1 8B",
    tier: "budget",
    inputPerMillion: null,
    outputPerMillion: null,
    source: SOURCES.groq,
    verifiedAt: PRICING_VERIFIED_AT,
    pricingNote: "Contact Sales for pricing. Excluded from cost calculations.",
  },

  // TOGETHER AI
  {
    id: "kimi-k3.1-pro-together",
    provider: "Together AI",
    name: "Kimi K3.1 Pro",
    tier: "flagship",
    inputPerMillion: 2,
    outputPerMillion: 10,
    cachedInputPerMillion: 0.2,
    source: SOURCES.together,
    verifiedAt: PRICING_VERIFIED_AT,
  },
  {
    id: "minimax-m3.1-flash-together",
    provider: "Together AI",
    name: "MiniMax M3.1 Flash",
    tier: "mid",
    inputPerMillion: 0.15,
    outputPerMillion: 0.6,
    cachedInputPerMillion: 0.015,
    source: SOURCES.together,
    verifiedAt: PRICING_VERIFIED_AT,
  },
  {
    id: "qwen3.8-flash-together",
    provider: "Together AI",
    name: "Qwen 3.8 Flash",
    tier: "budget",
    inputPerMillion: 0.15,
    outputPerMillion: 0.47,
    source: SOURCES.together,
    verifiedAt: PRICING_VERIFIED_AT,
    pricingNote: "No cached-input rate applied in this calculator.",
  },
];
