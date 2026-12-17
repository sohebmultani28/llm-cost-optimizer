
import { describe, it, expect } from "vitest";

import {
  calculateBaseCost,
  calculateModelCost,
  analyzeWorkloads,
  type CostWorkload,
} from "./costEngine";

import { MODEL_PRICING } from "../data/pricing";

const mistralLarge = MODEL_PRICING.find(
  (model) => model.id === "mistral-large-4"
)!;

const ministral = MODEL_PRICING.find(
  (model) => model.id === "ministral-3-3b"
)!;

const claudeOpus = MODEL_PRICING.find(
  (model) => model.id === "claude-opus-5-5"
)!;

const gptOss120 = MODEL_PRICING.find(
  (model) => model.id === "openai/gpt-oss-120b"
)!;

function createWorkload(
  overrides: Partial<CostWorkload> = {}
): CostWorkload {
  return {
    id: 1,
    name: "Test Workload",
    provider: "Mistral",
    model: "Mistral Large 4",
    requests: 1000,
    input: 1000,
    output: 500,
    task: "chat",
    quality: "Cheapest that works",
    prefix: 0,
    batch: 0,
    ...overrides,
  };
}

describe("Cost Engine Automated Tests", () => {
  it("1. calculates normal input and output cost correctly", () => {
    const result = calculateBaseCost(
      createWorkload(),
      mistralLarge
    );

    expect(result).toBe(1.75);
  });

  it("2. returns null when model pricing is unavailable", () => {
    const workload = createWorkload();

    const unavailableModel = MODEL_PRICING.find(
      (model) => model.id === "llama-3.1-8b-instant"
    )!;

    expect(
      calculateBaseCost(workload, unavailableModel)
    ).toBeNull();

    expect(
      calculateModelCost(workload, unavailableModel)
    ).toBeNull();
  });

  it("3. calculates cache savings using the configured cache rate", () => {
    const workload = createWorkload({
      requests: 1000,
      input: 1000,
      output: 0,
      prefix: 50,
    });

    const result = calculateModelCost(
      workload,
      mistralLarge
    );

    expect(result).not.toBeNull();
    expect(result!.inputCost).toBe(0.35);
    expect(result!.cachedInputCost).toBe(0.04);
    expect(result!.baseCost).toBe(0.7);
    expect(result!.cachingSavings).toBe(0.32);
  });

  it("4. applies batch discount only when configured", () => {
    const workload = createWorkload({
      provider: "Anthropic",
      model: "Claude Opus 5.5",
      requests: 1000,
      input: 1000,
      output: 1000,
      prefix: 0,
      batch: 100,
    });

    const result = calculateModelCost(
      workload,
      claudeOpus
    );

    expect(result).not.toBeNull();
    expect(result!.baseCost).toBe(24);
    expect(result!.batchSavings).toBe(12);
    expect(result!.afterProviderOptimizations).toBe(12);
  });

  it("5. does not invent batch savings for models without a batch rate", () => {
    const workload = createWorkload({
      requests: 1000,
      input: 1000,
      output: 1000,
      prefix: 0,
      batch: 100,
    });

    const result = calculateModelCost(
      workload,
      mistralLarge
    );

    expect(result).not.toBeNull();
    expect(result!.batchSavings).toBe(0);
  });

  it("6. selects an eligible flagship model when current model is budget tier", () => {
    const workload = createWorkload({
      model: "Ministral 3 3B",
      provider: "Mistral",
      quality: "Frontier",
    });

    const result = analyzeWorkloads([workload]);

    expect(result.workloads).toHaveLength(1);
    expect(result.workloads[0].modelName).toBe(gptOss120.name);
    expect(result.workloads[0].modelName).not.toBe(ministral.name);
  });

  it("7. chooses the cheapest available catalogue option for cheapest quality", () => {
    const workload = createWorkload({
      model: "Mistral Large 4",
      provider: "Mistral",
      quality: "Cheapest that works",
      requests: 1000,
      input: 1000,
      output: 1000,
    });

    const result = analyzeWorkloads([workload]);

    expect(result.workloads).toHaveLength(1);
    expect(result.workloads[0].modelName).toBe("Ministral 3 3B");
  });

  it("8. applies caching, batch and Meterline discounts sequentially without double counting", () => {
    const workload = createWorkload({
      provider: "Anthropic",
      model: "Claude Opus 5.5",
      requests: 1000,
      input: 1000,
      output: 1000,
      prefix: 50,
      batch: 100,
    });

    const result = calculateModelCost(
      workload,
      claudeOpus
    );

    expect(result).not.toBeNull();

    const expectedBaseCost = 24;
    const expectedCachingSavings = 1.9;
    const expectedAfterCaching = 22.1;
    const expectedBatchSavings = 11;
    const expectedAfterBatch = 11.1;
    const expectedMeterlineSavings = 2.22;
    const expectedFinalCost = 8.88;

    expect(result!.baseCost).toBe(expectedBaseCost);
    expect(result!.cachingSavings).toBe(expectedCachingSavings);

    // Cached input is excluded from batch-eligible input cost.
    expect(result!.cachedInputCost).toBe(0.1);
    expect(result!.batchSavings).toBe(expectedBatchSavings);

    expect(result!.afterProviderOptimizations).toBe(
      expectedAfterBatch
    );

    expect(result!.meterlineSavings).toBe(
      expectedMeterlineSavings
    );

    expect(result!.finalCost).toBe(expectedFinalCost);

    // Verify sequential calculation and no repeated discount.
    expect(result!.finalCost).toBe(
      Number(
        (
          (expectedAfterCaching - expectedBatchSavings) *
          0.8
        ).toFixed(2)
      )
    );
  });

  it("9. rejects invalid workload percentages", () => {
    const workload = createWorkload({
      prefix: 120,
    });

    expect(
      calculateBaseCost(workload, mistralLarge)
    ).toBeNull();

    expect(
      calculateModelCost(workload, mistralLarge)
    ).toBeNull();

    const result = analyzeWorkloads([workload]);

    expect(result.workloads).toHaveLength(0);
    expect(result.warnings.length).toBeGreaterThan(0);
  });
});
