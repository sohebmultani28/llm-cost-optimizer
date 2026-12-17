
import {
  MODEL_PRICING,
  type ModelPricing,
} from "../data/pricing";

export type CostWorkload = {
  id: number;
  name: string;
  provider: string;
  model: string;
  requests: number;
  input: number;
  output: number;
  task: string;
  quality: string;
  prefix: number;
  batch: number;
};

export type CostBreakdown = {
  inputCost: number;
  cachedInputCost: number;
  outputCost: number;
  baseCost: number;
  cachingSavings: number;
  batchSavings: number;
  afterProviderOptimizations: number;
  meterlineSavings: number;
  finalCost: number;
};

export type WorkloadAnalysis = {
  workloadId: number;
  workloadName: string;
  currentModelName: string;
  modelName: string;
  provider: string;
  currentCost: number;
  optimizedCost: number;
  savings: number;
  breakdown: CostBreakdown;
  warnings: string[];
};

export type CostAnalysis = {
  currentMonthlySpend: number;
  optimizedMonthlySpend: number;
  monthlySavings: number;
  annualSavings: number;
  workloads: WorkloadAnalysis[];
  warnings: string[];
};

const MILLION = 1_000_000;

// Scenario assumption: all optimized spend is eligible
// for Meterline's assumed 20% committed-capacity discount.
const METERLINE_COMMITTED_CAPACITY_SHARE = 1;
const METERLINE_DISCOUNT = 0.20;

const money = (value: number): number =>
  Math.round((value + Number.EPSILON) * 100) / 100;

function validNumber(value: number): boolean {
  return Number.isFinite(value) && value >= 0;
}

function findModel(
  provider: string,
  modelName: string
): ModelPricing | undefined {
  return MODEL_PRICING.find(
    (model) =>
      model.provider.toLowerCase() === provider.toLowerCase() &&
      model.name.toLowerCase() === modelName.toLowerCase()
  );
}

function validateWorkload(workload: CostWorkload): string[] {
  const errors: string[] = [];

  if (!workload.name.trim()) {
    errors.push("Workload name is required.");
  }

  if (
    ![
      workload.requests,
      workload.input,
      workload.output,
      workload.prefix,
      workload.batch,
    ].every(validNumber)
  ) {
    errors.push("Workload contains invalid numeric values.");
  }

  if (workload.prefix > 100 || workload.batch > 100) {
    errors.push("Prefix and batch percentages must be between 0 and 100.");
  }

  if (!Number.isInteger(workload.requests)) {
    errors.push("Monthly requests must be a whole number.");
  }

  return errors;
}

export function calculateBaseCost(
  workload: CostWorkload,
  model: ModelPricing
): number | null {
  if (
    model.inputPerMillion === null ||
    model.outputPerMillion === null ||
    validateWorkload(workload).length > 0
  ) {
    return null;
  }

  const inputTokens = workload.requests * workload.input;
  const outputTokens = workload.requests * workload.output;

  const inputCost =
    (inputTokens / MILLION) * model.inputPerMillion;

  const outputCost =
    (outputTokens / MILLION) * model.outputPerMillion;

  return money(inputCost + outputCost);
}

export function calculateModelCost(
  workload: CostWorkload,
  model: ModelPricing
): CostBreakdown | null {
  if (
    model.inputPerMillion === null ||
    model.outputPerMillion === null ||
    validateWorkload(workload).length > 0
  ) {
    return null;
  }

  const totalInputTokens = workload.requests * workload.input;
  const totalOutputTokens = workload.requests * workload.output;

  const baseInputCost =
    (totalInputTokens / MILLION) * model.inputPerMillion;

  const outputCost =
    (totalOutputTokens / MILLION) * model.outputPerMillion;

  const baseCost = baseInputCost + outputCost;

  // Apply caching only when the model has an explicit cache price.
  const hasCachePricing =
    model.cachedInputPerMillion !== undefined &&
    model.cachedInputPerMillion !== null;

  const cachedTokens = hasCachePricing
    ? totalInputTokens * (workload.prefix / 100)
    : 0;

  const regularTokens = totalInputTokens - cachedTokens;

  const inputCost =
    (regularTokens / MILLION) * model.inputPerMillion;

  const cachedInputCost = hasCachePricing
    ? (cachedTokens / MILLION) * model.cachedInputPerMillion!
    : 0;

  const providerCost = inputCost + cachedInputCost + outputCost;

  const cachingSavings = Math.max(0, baseCost - providerCost);

  // Batch discount applies only when explicitly configured.
  // It is applied to regular input and output cost, not cached input.
  const batchDiscount = model.batchDiscount ?? 0;

  const batchSavings =
    (inputCost + outputCost) *
    (workload.batch / 100) *
    batchDiscount;

  const afterProviderOptimizations = Math.max(
    0,
    providerCost - batchSavings
  );

  // Meterline discount is applied last to the eligible spend.
  const eligibleCommittedSpend =
    afterProviderOptimizations *
    METERLINE_COMMITTED_CAPACITY_SHARE;

  const meterlineSavings =
    eligibleCommittedSpend * METERLINE_DISCOUNT;

  const finalCost = Math.max(
    0,
    afterProviderOptimizations - meterlineSavings
  );

  return {
    inputCost: money(inputCost),
    cachedInputCost: money(cachedInputCost),
    outputCost: money(outputCost),
    baseCost: money(baseCost),
    cachingSavings: money(cachingSavings),
    batchSavings: money(batchSavings),
    afterProviderOptimizations: money(afterProviderOptimizations),
    meterlineSavings: money(meterlineSavings),
    finalCost: money(finalCost),
  };
}

function qualityTier(
  quality: string
): ModelPricing["tier"][] {
  switch (quality) {
    case "Frontier":
      return ["flagship"];

    case "Good enough":
      return ["flagship", "mid"];

    case "Cheapest that works":
      return ["flagship", "mid", "budget"];

    default:
      return ["flagship", "mid"];
  }
}

export function analyzeWorkloads(
  workloads: CostWorkload[]
): CostAnalysis {
  let currentMonthlySpend = 0;
  let optimizedMonthlySpend = 0;

  const results: WorkloadAnalysis[] = [];
  const globalWarnings: string[] = [];

  const seenIds = new Set<number>();

  for (const workload of workloads) {
    // Prevent the same workload record ID from being calculated twice.
    if (seenIds.has(workload.id)) {
      globalWarnings.push(
        `Duplicate workload ID ${workload.id} was skipped.`
      );
      continue;
    }

    seenIds.add(workload.id);

    const warnings = validateWorkload(workload);

    if (warnings.length > 0) {
      globalWarnings.push(
        `${workload.name || "Unnamed workload"}: ${warnings.join(" ")}`
      );
      continue;
    }

    const currentModel = findModel(
      workload.provider,
      workload.model
    );

    if (!currentModel) {
      globalWarnings.push(
        `Pricing unavailable for ${workload.provider} ${workload.model}.`
      );
      continue;
    }

    // Current spend is the provider's normal, undiscounted model cost.
    const currentCost = calculateBaseCost(workload, currentModel);

    if (currentCost === null) {
      globalWarnings.push(
        `Unable to calculate current cost for ${workload.name}.`
      );
      continue;
    }

    const currentOptimizedCost = calculateModelCost(
      workload,
      currentModel
    );

    if (!currentOptimizedCost) {
      globalWarnings.push(
        `Unable to calculate optimization for ${workload.name}.`
      );
      continue;
    }

    const allowedTiers = qualityTier(workload.quality);

    const candidates = MODEL_PRICING.filter(
      (model) =>
        allowedTiers.includes(model.tier) &&
        model.inputPerMillion !== null &&
        model.outputPerMillion !== null
    );

    const candidateCosts = candidates
      .map((model) => ({
        model,
        cost: calculateModelCost(workload, model),
      }))
      .filter(
        (
          item
        ): item is {
          model: ModelPricing;
          cost: CostBreakdown;
        } => item.cost !== null
      )
      .sort(
        (a, b) => a.cost.finalCost - b.cost.finalCost
      );

    const currentIsAllowed =
      allowedTiers.includes(currentModel.tier);

    const bestCandidate = candidateCosts[0];

    let selectedModel = currentModel;
    let selectedCost = currentOptimizedCost;

    if (!currentIsAllowed) {
      if (bestCandidate) {
        selectedModel = bestCandidate.model;
        selectedCost = bestCandidate.cost;
      } else {
        warnings.push(
          "No eligible model with available pricing was found."
        );
      }
    } else if (
      bestCandidate &&
      bestCandidate.cost.finalCost < currentOptimizedCost.finalCost
    ) {
      selectedModel = bestCandidate.model;
      selectedCost = bestCandidate.cost;
    }

    if (
      selectedModel.name === currentModel.name &&
      selectedModel.provider === currentModel.provider
    ) {
      warnings.push(
        "Current model retained because no cheaper eligible catalogue option was found."
      );
    }

    warnings.push(
      "Model quality tiers are provisional filters, not verified benchmark guarantees."
    );

    warnings.push(
      "Task-specific model quality is not yet benchmark-validated."
    );

    warnings.push(
      "Cache savings assume the stated prefix percentage becomes actual cache hits."
    );

    warnings.push(
      "Batch savings apply only when the selected model has a configured batch discount."
    );

    warnings.push(
      "Meterline savings assume the entire modeled workload qualifies for its committed-capacity discount."
    );

    const optimizedCost = selectedCost.finalCost;

    const savings = Math.max(0, currentCost - optimizedCost);

    currentMonthlySpend += currentCost;
    optimizedMonthlySpend += optimizedCost;

    results.push({
      workloadId: workload.id,
      workloadName: workload.name,
      currentModelName: currentModel.name,
      modelName: selectedModel.name,
      provider: selectedModel.provider,
      currentCost: money(currentCost),
      optimizedCost: money(optimizedCost),
      savings: money(savings),
      breakdown: selectedCost,
      warnings,
    });
  }

  currentMonthlySpend = money(currentMonthlySpend);
  optimizedMonthlySpend = money(optimizedMonthlySpend);

  const monthlySavings = money(
    Math.max(0, currentMonthlySpend - optimizedMonthlySpend)
  );

  return {
    currentMonthlySpend,
    optimizedMonthlySpend,
    monthlySavings,
    annualSavings: money(monthlySavings * 12),
    workloads: results,
    warnings: globalWarnings,
  };
}
