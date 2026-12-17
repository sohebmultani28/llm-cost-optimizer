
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
    source: "https://developers.openai.com/api/docs/pricing",
    verifiedAt: PRICING_VERIFIED_AT,
  },
  {
    id: "gpt-6.2-sol",
    provider: "OpenAI",
    name: "GPT-6.2 Sol",
    tier: "mid",
    inputPerMillion: 2,
    outputPerMillion: 10,
    cachedInputPerMillion: 0.1,
    source: "https://developers.openai.com/api/docs/pricing",
    verifiedAt: PRICING_VERIFIED_AT,
  },
  {
    id: "gpt-6-luna",
    provider: "OpenAI",
    name: "GPT-6 Luna",
    tier: "budget",
    inputPerMillion: 0.1,
    outputPerMillion: 0.5,
    cachedInputPerMillion: 0.01,
    source: "https://developers.openai.com/api/docs/pricing",
    verifiedAt: PRICING_VERIFIED_AT,
  },

  // ANTHROPIC
  {
    id: "claude-fable-5-2",
    provider: "Anthropic",
    name: "Claude Fable 5.2",
    tier: "flagship",
    inputPerMillion: 8,
    outputPerMillion: 40,
    cachedInputPerMillion: 0.25,
    source: "https://platform.claude.com/docs/en/about-claude/pricing",
    verifiedAt: PRICING_VERIFIED_AT,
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
    source: "https://platform.claude.com/docs/en/about-claude/pricing",
    verifiedAt: PRICING_VERIFIED_AT,
    pricingNote: "Batch API offers 50% discount on input and output tokens.",
  },
  {
    id: "claude-haiku-5-5",
    provider: "Anthropic",
    name: "Claude Haiku 5.5",
    tier: "budget",
    inputPerMillion: 0.1,
    outputPerMillion: 0.5,
    source: "https://platform.claude.com/docs/en/about-claude/pricing",
    verifiedAt: PRICING_VERIFIED_AT,
    pricingNote: "Starting rate for prompts up to 100K tokens.",
  },

  // GOOGLE GEMINI
  {
    id: "gemini-3.1-pro-preview",
    provider: "Google Gemini",
    name: "Gemini 3.1 Pro",
    tier: "flagship",
    inputPerMillion: 2,
    outputPerMillion: 12,
    source: "https://ai.google.dev/gemini-api/docs/pricing",
    verifiedAt: PRICING_VERIFIED_AT,
    pricingNote: "Standard pricing; prompts above 200K tokens may cost more.",
  },
  {
    id: "gemini-3-flash-preview",
    provider: "Google Gemini",
    name: "Gemini 3 Flash",
    tier: "mid",
    inputPerMillion: 0.5,
    outputPerMillion: 3,
    source: "https://ai.google.dev/gemini-api/docs/pricing",
    verifiedAt: PRICING_VERIFIED_AT,
  },
  {
    id: "gemini-3.1-flash-lite",
    provider: "Google Gemini",
    name: "Gemini 3.1 Flash-Lite",
    tier: "budget",
    inputPerMillion: 0.25,
    outputPerMillion: 1.5,
    source: "https://ai.google.dev/gemini-api/docs/pricing",
    verifiedAt: PRICING_VERIFIED_AT,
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
    source: "https://docs.mistral.ai/inference/pricing",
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
    source: "https://docs.mistral.ai/inference/pricing",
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
    source: "https://docs.mistral.ai/inference/pricing",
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
    pricingNote: "Off-peak rates. Peak rates are double.",
    source: "https://api-docs.deepseek.com/quick_start/pricing/",
    verifiedAt: PRICING_VERIFIED_AT,
  },
  {
    id: "deepseek-flash",
    provider: "DeepSeek",
    name: "DeepSeek Flash",
    tier: "budget",
    inputPerMillion: 0.15,
    outputPerMillion: 0.6,
    pricingNote: "Off-peak rates. Peak rates are double.",
    source: "https://api-docs.deepseek.com/quick_start/pricing/",
    verifiedAt: PRICING_VERIFIED_AT,
  },

  // GROQ
  {
    id: "openai/gpt-oss-120b",
    provider: "Groq",
    name: "GPT OSS 120B",
    tier: "flagship",
    inputPerMillion: 0.33,
    outputPerMillion: 0.71,
    source: "https://console.groq.com/docs/models",
    verifiedAt: PRICING_VERIFIED_AT,
  },
  {
    id: "openai/gpt-oss-20b",
    provider: "Groq",
    name: "GPT OSS 20B",
    tier: "mid",
    inputPerMillion: 0.17,
    outputPerMillion: 0.36,
    source: "https://console.groq.com/docs/models",
    verifiedAt: PRICING_VERIFIED_AT,
  },
  {
    id: "llama-3.1-8b-instant",
    provider: "Groq",
    name: "Llama 3.1 8B",
    tier: "budget",
    inputPerMillion: null,
    outputPerMillion: null,
    pricingNote: "Contact Sales. Excluded from cost calculations.",
    source: "https://console.groq.com/docs/models",
    verifiedAt: PRICING_VERIFIED_AT,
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
    source: "https://www.together.ai/pricing",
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
    source: "https://www.together.ai/pricing",
    verifiedAt: PRICING_VERIFIED_AT,
  },
  {
    id: "qwen3.8-flash-together",
    provider: "Together AI",
    name: "Qwen 3.8 Flash",
    tier: "budget",
    inputPerMillion: 0.15,
    outputPerMillion: 0.47,
    source: "https://www.together.ai/pricing",
    verifiedAt: PRICING_VERIFIED_AT,
  },
];
