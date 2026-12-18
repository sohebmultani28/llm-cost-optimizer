
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";
import { validateIntakeResponse } from "../src/utils/intakeSchema";
import {
  reserveDailyBudget,
  refundDailyBudget,
} from "./usageLimit";

dotenv.config();

const app = express();
const PORT = Number(process.env.PORT) || 3001;

// Verify these rates against Google's official pricing before relying
// on them for billing estimates.
const INPUT_PRICE_PER_MILLION = 0.30;
const OUTPUT_PRICE_PER_MILLION = 2.50;

// Conservative estimated reservation per AI request.
const REQUEST_RESERVE_USD = 0.01;

app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "https://tokenwise-frontend.onrender.com",
    ],
  })
);

app.use(express.json({ limit: "10kb" }));

const apiKey = process.env.GEMINI_API_KEY;
const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

app.get("/api/health", (_req, res) => {
  res.json({
    status: "ok",
    service: "TokenWise AI Intake API",
  });
});

app.post("/api/intake", async (req, res) => {
  let budgetReserved = false;
  let reservationKey = "";

  try {
    const { description } = req.body as {
      description?: string;
    };

    if (!description || typeof description !== "string") {
      return res.status(400).json({
        error: "Please provide a workload description.",
      });
    }

    if (description.trim().length < 10) {
      return res.status(400).json({
        error: "Description must contain at least 10 characters.",
      });
    }

    if (description.length > 2000) {
      return res.status(400).json({
        error: "Description cannot exceed 2000 characters.",
      });
    }

    if (!ai) {
      return res.status(503).json({
        error: "Gemini API key is not configured on the server.",
      });
    }

    // Reserve budget before calling Gemini.
    // If Redis is unavailable, fail closed.
    let budget;

    try {
      budget = await reserveDailyBudget(REQUEST_RESERVE_USD);
    } catch (error) {
      console.error("Redis budget check failed:", error);

      return res.status(503).json({
        error:
          "AI spending protection is temporarily unavailable. Please try again later.",
      });
    }

    if (!budget.allowed) {
      return res.status(429).json({
        error:
          "Daily AI spending limit of $5 has been reached. Please try again tomorrow.",
        dailyLimitUsd: 5,
        currentSpendUsd: Number(budget.currentUsd.toFixed(4)),
      });
    }

    budgetReserved = true;
    reservationKey = budget.key;

    const prompt = `
You are TokenWise, an AI assistant that converts plain-English
LLM usage descriptions into structured workload data.

Extract workload information from the user's description.

Return only valid JSON with this exact structure:

{
  "workloads": [
    {
      "name": "Customer Support",
      "provider": "OpenAI",
      "model": "GPT-6 Sol",
      "monthlyRequests": 100000,
      "avgInputTokens": 800,
      "avgOutputTokens": 300,
      "taskType": "chat",
      "quality": "good_enough",
      "repeatedPrefixPercent": 40,
      "batchablePercent": 20
    }
  ]
}

Allowed providers:
OpenAI, Anthropic, Google, Mistral, DeepSeek, Groq, Together.

Allowed task types:
chat, classification, summarization, code_generation, rag, agentic.

Allowed quality values:
frontier, good_enough, cheapest.

Rules:
- Never invent exact usage numbers if the user did not provide them.
- Use reasonable estimates only when necessary.
- Use 0 for unknown percentages.
- Use positive monthlyRequests.
- Use 0 or higher for token counts.
- Percentages must be between 0 and 100.
- Create separate workload entries for clearly different workloads.
- Keep the response within 50 workloads.
- Return JSON only.

User description:
${description}
`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        maxOutputTokens: 2048,
        temperature: 0.2,
      },
    });

    // The provider has processed the request.
    // Keep the reservation if usage data is unavailable.
    const usage = response.usageMetadata;

    if (
      usage &&
      typeof usage.promptTokenCount === "number" &&
      typeof usage.candidatesTokenCount === "number"
    ) {
      const actualCost =
        (usage.promptTokenCount / 1_000_000) *
          INPUT_PRICE_PER_MILLION +
        (usage.candidatesTokenCount / 1_000_000) *
          OUTPUT_PRICE_PER_MILLION;

      const unusedReservation =
        REQUEST_RESERVE_USD - actualCost;

      if (unusedReservation > 0) {
        try {
          await refundDailyBudget(
            reservationKey,
            unusedReservation
          );

          budgetReserved = false;
        } catch (error) {
          console.error("Budget reconciliation failed:", error);
          // Keep the full reservation if refund fails.
        }
      } else {
        console.warn(
          "Actual estimated API cost exceeded the request reservation."
        );
      }
    } else {
      console.warn(
        "Gemini usage metadata unavailable. Keeping full reservation."
      );
    }

    const responseText = response.text;

    if (!responseText) {
      return res.status(502).json({
        error: "AI returned an empty response. Please try again.",
      });
    }

    let parsedResponse: unknown;

    try {
      parsedResponse = JSON.parse(responseText);
    } catch {
      return res.status(502).json({
        error: "AI returned invalid JSON. Please try again.",
      });
    }

    const validation = validateIntakeResponse(parsedResponse);

    if (!validation.success) {
      return res.status(422).json({
        error:
          "AI response did not match the required workload format.",
      });
    }

    return res.json({
      success: true,
      data: validation.data,
    });
  } catch (error) {
    console.error("AI intake error:", error);

    // Do not refund an ambiguous failed AI request:
    // the provider may already have processed it.
    if (budgetReserved) {
      console.warn(
        `Keeping budget reservation for safety: ${reservationKey}`
      );
    }

    return res.status(500).json({
      error:
        "Unable to process the workload description right now.",
    });
  }
});

app.listen(PORT, () => {
  console.log(`TokenWise API running on port ${PORT}`);
});
