
import { useEffect, useState } from "react";
import {
  Activity,
  ArrowDownRight,
  ArrowRight,
  BarChart3,
  Bell,
  ChevronDown,
  CircleDollarSign,
  Cpu,
  FileText,
  Gauge,
  LayoutDashboard,
  Plus,
  Settings,
  Sparkles,
  Trash2,
  Zap,
} from "lucide-react";
import { MODEL_PRICING } from "./data/pricing";
import {
  analyzeWorkloads,
  type CostAnalysis,
} from "./utils/costEngine";
import "./App.css";

type Provider =
  | "OpenAI"
  | "Anthropic"
  | "Google Gemini"
  | "Mistral"
  | "DeepSeek"
  | "Groq"
  | "Together AI";

type Workload = {
  id: number;
  name: string;
  provider: Provider;
  model: string;
  requests: number;
  input: number;
  output: number;
  task: string;
  quality: string;
  prefix: number;
  batch: number;
};

type AIWorkload = {
  name: string;
  provider: string;
  model: string;
  monthlyRequests: number;
  avgInputTokens: number;
  avgOutputTokens: number;
  taskType: string;
  quality: string;
  repeatedPrefixPercent: number;
  batchablePercent: number;
};

type IntakeResponse = {
  success: boolean;
  data?: {
    workloads: AIWorkload[];
  };
  error?: string;
};

const PROVIDERS: Provider[] = [
  "OpenAI",
  "Anthropic",
  "Google Gemini",
  "Mistral",
  "DeepSeek",
  "Groq",
  "Together AI",
];

const MODEL_OPTIONS: Record<Provider, string[]> = {
  OpenAI: MODEL_PRICING.filter((m) => m.provider === "OpenAI").map((m) => m.name),
  Anthropic: MODEL_PRICING.filter((m) => m.provider === "Anthropic").map((m) => m.name),
  "Google Gemini": MODEL_PRICING.filter((m) => m.provider === "Google Gemini").map((m) => m.name),
  Mistral: MODEL_PRICING.filter((m) => m.provider === "Mistral").map((m) => m.name),
  DeepSeek: MODEL_PRICING.filter((m) => m.provider === "DeepSeek").map((m) => m.name),
  Groq: MODEL_PRICING.filter((m) => m.provider === "Groq").map((m) => m.name),
  "Together AI": MODEL_PRICING.filter((m) => m.provider === "Together AI").map((m) => m.name),
};

const STORAGE_KEY = "tokenwise-workloads";

const getFirstModel = (provider: Provider): string =>
  MODEL_OPTIONS[provider][0] ?? "";

function mapProvider(provider: string): Provider | null {
  const normalized = provider.trim().toLowerCase();

  const aliases: Record<string, Provider> = {
    openai: "OpenAI",
    anthropic: "Anthropic",
    google: "Google Gemini",
    "google gemini": "Google Gemini",
    gemini: "Google Gemini",
    mistral: "Mistral",
    deepseek: "DeepSeek",
    groq: "Groq",
    together: "Together AI",
    "together ai": "Together AI",
  };

  return aliases[normalized] ?? null;
}

function mapTask(task: string): string {
  const tasks: Record<string, string> = {
    chat: "Chat",
    classification: "Classification / extraction",
    extraction: "Classification / extraction",
    summarization: "Summarisation",
    summarisation: "Summarisation",
    code_generation: "Code generation",
    rag: "RAG / Q&A",
    agentic: "Agentic / multi-step",
  };

  return tasks[task.toLowerCase()] ?? "Chat";
}

function mapQuality(quality: string): string {
  const qualities: Record<string, string> = {
    frontier: "Frontier",
    good_enough: "Good enough",
    cheapest: "Cheapest that works",
  };

  return qualities[quality.toLowerCase()] ?? "Good enough";
}

function isProvider(value: unknown): value is Provider {
  return (
    typeof value === "string" &&
    PROVIDERS.includes(value as Provider)
  );
}

function loadWorkloads(): Workload[] {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (!saved) return createDefaultWorkloads();

    const parsed: unknown = JSON.parse(saved);

    if (!Array.isArray(parsed)) return createDefaultWorkloads();

    const valid = parsed.filter((item): item is Workload => {
      if (!item || typeof item !== "object") return false;

      const w = item as Partial<Workload>;

      return (
        typeof w.id === "number" &&
        typeof w.name === "string" &&
        isProvider(w.provider) &&
        typeof w.model === "string" &&
        MODEL_OPTIONS[w.provider].includes(w.model) &&
        typeof w.requests === "number" &&
        typeof w.input === "number" &&
        typeof w.output === "number" &&
        typeof w.task === "string" &&
        typeof w.quality === "string" &&
        typeof w.prefix === "number" &&
        typeof w.batch === "number"
      );
    });

    return valid.length > 0 ? valid : createDefaultWorkloads();
  } catch {
    return createDefaultWorkloads();
  }
}

const createDefaultWorkloads = (): Workload[] => [
  {
    id: 1,
    name: "Customer Support Chat",
    provider: "OpenAI",
    model: getFirstModel("OpenAI"),
    requests: 120000,
    input: 1200,
    output: 350,
    task: "Chat",
    quality: "Good enough",
    prefix: 40,
    batch: 20,
  },
  {
    id: 2,
    name: "Document Summarization",
    provider: "Anthropic",
    model: getFirstModel("Anthropic"),
    requests: 45000,
    input: 5000,
    output: 800,
    task: "Summarisation",
    quality: "Frontier",
    prefix: 15,
    batch: 60,
  },
];

const formatMoney = (value: number): string =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2,
  }).format(value);

function App() {
  const [workloads, setWorkloads] = useState<Workload[]>(loadWorkloads);
  const [analysis, setAnalysis] = useState<CostAnalysis | null>(null);

  const [showAIIntake, setShowAIIntake] = useState(false);
  const [intakeDescription, setIntakeDescription] = useState("");
  const [intakeLoading, setIntakeLoading] = useState(false);
  const [intakeError, setIntakeError] = useState("");
  const [intakeNotice, setIntakeNotice] = useState("");

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(workloads));
    } catch (error) {
      console.error("Unable to save workloads:", error);
    }
  }, [workloads]);

  const updateWorkload = (
    id: number,
    field: keyof Workload,
    value: string | number
  ) => {
    setWorkloads((items) =>
      items.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      )
    );
    setAnalysis(null);
  };

  const changeProvider = (id: number, provider: Provider) => {
    setWorkloads((items) =>
      items.map((item) =>
        item.id === id
          ? {
              ...item,
              provider,
              model: getFirstModel(provider),
            }
          : item
      )
    );
    setAnalysis(null);
  };

  const addWorkload = () => {
    const provider: Provider = "OpenAI";

    setWorkloads((items) => [
      ...items,
      {
        id: Date.now(),
        name: `New workload ${items.length + 1}`,
        provider,
        model: getFirstModel(provider),
        requests: 10000,
        input: 1000,
        output: 300,
        task: "Chat",
        quality: "Good enough",
        prefix: 0,
        batch: 0,
      },
    ]);
    setAnalysis(null);
  };

  const removeWorkload = (id: number) => {
    setWorkloads((items) => items.filter((item) => item.id !== id));
    setAnalysis(null);
  };

  const resetWorkloads = () => {
    if (window.confirm("Reset all workloads to the original examples?")) {
      setWorkloads(createDefaultWorkloads());
      setAnalysis(null);
      setIntakeNotice("");
    }
  };

  const submitAIIntake = async () => {
    setIntakeError("");
    setIntakeNotice("");

    if (intakeDescription.trim().length < 10) {
      setIntakeError("Please enter at least 10 characters.");
      return;
    }

    if (intakeDescription.length > 2000) {
      setIntakeError("Description cannot exceed 2000 characters.");
      return;
    }

    setIntakeLoading(true);

    try {
      const apiUrl = import.meta.env.VITE_API_URL || "http://localhost:3001";

const response = await fetch(`${apiUrl}/api/intake`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          description: intakeDescription.trim(),
        }),
      });

      const result: IntakeResponse = await response.json();

      if (!response.ok || !result.success || !result.data?.workloads) {
        throw new Error(
          result.error || "Unable to process your description."
        );
      }

      const warnings: string[] = [];

      const newWorkloads: Workload[] = result.data.workloads.map(
        (item, index) => {
          const provider = mapProvider(item.provider);

          if (!provider) {
            throw new Error(
              `AI returned an unsupported provider: ${item.provider}`
            );
          }

          const availableModels = MODEL_OPTIONS[provider];

          if (availableModels.length === 0) {
            throw new Error(
              `No priced models are available for ${provider}.`
            );
          }

          const exactModel = availableModels.find(
            (model) => model.toLowerCase() === item.model.trim().toLowerCase()
          );

          const selectedModel = exactModel ?? getFirstModel(provider);

          if (!exactModel) {
            warnings.push(
              `"${item.name}": AI suggested "${item.model}", which was not found in the pricing catalogue. Please review the selected model.`
            );
          }

          return {
            id: Date.now() + index,
            name: item.name || `AI workload ${index + 1}`,
            provider,
            model: selectedModel,
            requests: item.monthlyRequests,
            input: item.avgInputTokens,
            output: item.avgOutputTokens,
            task: mapTask(item.taskType),
            quality: mapQuality(item.quality),
            prefix: item.repeatedPrefixPercent,
            batch: item.batchablePercent,
          };
        }
      );

      setWorkloads((current) => [...current, ...newWorkloads]);
      setAnalysis(null);
      setIntakeDescription("");
      setShowAIIntake(false);

      if (warnings.length > 0) {
        setIntakeNotice(
          `AI added ${newWorkloads.length} workload(s). Please review: ${warnings.join(" ")}`
        );
      } else {
        setIntakeNotice(
          `${newWorkloads.length} workload(s) successfully added. Review the inferred values before analyzing costs.`
        );
      }

      setTimeout(() => {
        document
          .getElementById("workloads")
          ?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 100);
    } catch (error) {
      setIntakeError(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setIntakeLoading(false);
    }
  };

  const analyzeCosts = () => {
    if (workloads.length === 0) {
      alert("Please add at least one workload.");
      return;
    }

    const invalid = workloads.find(
      (w) =>
        !w.name.trim() ||
        !MODEL_OPTIONS[w.provider].includes(w.model) ||
        ![w.requests, w.input, w.output, w.prefix, w.batch].every(
          (value) => Number.isFinite(value) && value >= 0
        ) ||
        w.prefix > 100 ||
        w.batch > 100
    );

    if (invalid) {
      alert(
        `Please check the configuration for "${invalid.name || "unnamed workload"}".`
      );
      return;
    }

    const result = analyzeWorkloads(workloads);

    setAnalysis(result);

    document
      .getElementById("analysis-results")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">
            <Zap size={21} fill="currentColor" />
          </div>
          <span>
            tokenwise<span className="brand-dot">.</span>
          </span>
        </div>

        <div className="workspace-label">WORKSPACE</div>

        <div className="workspace">
          <div className="workspace-avatar">M</div>
          <div>
            <strong>Meterline Labs</strong>
            <small>Free workspace</small>
          </div>
          <ChevronDown size={15} />
        </div>

        <div className="nav-label">ANALYZE</div>

        <nav>
          <a className="nav-item active">
            <LayoutDashboard size={18} /> Overview
          </a>
          <a className="nav-item">
            <Activity size={18} /> Workloads
          </a>
          <a className="nav-item">
            <BarChart3 size={18} /> Cost analysis
          </a>
          <a className="nav-item">
            <Cpu size={18} /> Model explorer
          </a>
        </nav>

        <div className="nav-label second-label">MANAGE</div>

        <nav>
          <a className="nav-item">
            <FileText size={18} /> Reports
          </a>
          <a className="nav-item">
            <Bell size={18} /> Price alerts
          </a>
          <a className="nav-item">
            <Settings size={18} /> Settings
          </a>
        </nav>

        <div className="sidebar-bottom">
          <div className="help-card">
            <div className="help-icon">
              <Sparkles size={17} />
            </div>
            <strong>Optimize smarter</strong>
            <p>Find the right model for every workload.</p>
            <span>
              Explore guide <ArrowRight size={13} />
            </span>
          </div>

          <div className="profile">
            <div className="profile-avatar">SM</div>
            <div>
              <strong>Workspace Admin</strong>
              <small>admin@meterline.ai</small>
            </div>
            <Settings size={16} />
          </div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div className="breadcrumb">
            Workspace <span>/</span> <strong>Overview</strong>
          </div>

          <div className="top-actions">
            <span className="status">
              <i /> All systems operational
            </span>
            <button className="icon-button" aria-label="Notifications">
              <Bell size={18} />
            </button>
            <div className="top-avatar">SM</div>
          </div>
        </header>

        <section className="page-content">
          <div className="page-heading">
            <div>
              <div className="eyebrow">COST INTELLIGENCE</div>
              <h1>LLM Cost Optimizer</h1>
              <p>
                Understand your AI spend. Find smarter models. Save more.
              </p>
            </div>

            <button className="date-button">
              Last 30 days <ChevronDown size={15} />
            </button>
          </div>

          <div className="welcome-banner">
            <div className="welcome-icon">
              <Sparkles size={22} />
            </div>

            <div className="welcome-copy">
              <strong>Your AI spend, optimized.</strong>
              <p>
                Add your workloads below to discover cost-saving
                opportunities across LLM providers.
              </p>
            </div>

            <button
              className="banner-button"
              onClick={() =>
                document
                  .getElementById("workloads")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              Get started <ArrowRight size={16} />
            </button>
          </div>

          <div className="section-heading">
            <div>
              <h2>Spend overview</h2>
              <p>A snapshot of your current AI usage</p>
            </div>
            <span className="live-tag">
              <i /> {analysis ? "ANALYSIS COMPLETE" : "WORKLOAD PREVIEW"}
            </span>
          </div>

          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-top">
                <span>Current monthly spend</span>
                <div className="stat-icon purple">
                  <CircleDollarSign size={19} />
                </div>
              </div>
              <strong>
                {analysis
                  ? formatMoney(analysis.currentMonthlySpend)
                  : "—"}
              </strong>
              <small>
                {analysis ? "Based on configured current models" : "Run analysis to calculate"}
              </small>
            </div>

            <div className="stat-card">
              <div className="stat-top">
                <span>Potential monthly savings</span>
                <div className="stat-icon green">
                  <ArrowDownRight size={19} />
                </div>
              </div>
              <strong className="green-text">
                {analysis ? formatMoney(analysis.monthlySavings) : "—"}
              </strong>
              <small>
                {analysis ? "Estimated monthly difference" : "Not calculated yet"}
              </small>
            </div>

            <div className="stat-card">
              <div className="stat-top">
                <span>Annual savings potential</span>
                <div className="stat-icon blue">
                  <BarChart3 size={19} />
                </div>
              </div>
              <strong>
                {analysis ? formatMoney(analysis.annualSavings) : "—"}
              </strong>
              <small>
                {analysis ? "Projected over 12 months" : "Will update after analysis"}
              </small>
            </div>

            <div className="stat-card">
              <div className="stat-top">
                <span>Workloads configured</span>
                <div className="stat-icon orange">
                  <Gauge size={19} />
                </div>
              </div>
              <strong>{workloads.length}</strong>
              <small>Saved workload configurations</small>
            </div>
          </div>

          <div className="section-heading workload-heading" id="workloads">
            <div>
              <h2>Your workloads</h2>
              <p>Configure the AI tasks you run every month</p>
            </div>

            <button className="primary-button" onClick={addWorkload}>
              <Plus size={17} /> Add workload
            </button>
          </div>

          <div className="ai-intake">
            <div className="ai-intake-icon">
              <Sparkles size={19} />
            </div>

            <div>
              <strong>Prefer describing your workload?</strong>
              <p>
                Tell us what your AI application does in plain English.
              </p>
            </div>

            <button
              className="outline-button"
              onClick={() => {
                setShowAIIntake((value) => !value);
                setIntakeError("");
              }}
            >
              {showAIIntake ? "Close AI intake" : "Describe with AI"}
              <ArrowRight size={15} />
            </button>
          </div>

          {showAIIntake && (
            <div className="workload-card ai-intake-panel">
              <h3>
                <Sparkles size={18} /> Describe your AI workload
              </h3>
              <p>
                Explain what your application does, how much it is used,
                and the approximate token usage. Gemini will convert it
                into editable workload fields.
              </p>

              <textarea
                value={intakeDescription}
                onChange={(event) =>
                  setIntakeDescription(event.target.value)
                }
                placeholder="Example: We handle 100000 customer support chat requests per month. Each request uses around 800 input tokens and 300 output tokens. Good enough quality is acceptable."
                rows={5}
                maxLength={2000}
                disabled={intakeLoading}
                style={{
                  width: "100%",
                  resize: "vertical",
                  padding: "14px",
                  borderRadius: "10px",
                  border: "1px solid rgba(150, 150, 180, 0.3)",
                  background: "rgba(20, 20, 35, 0.5)",
                  color: "inherit",
                  font: "inherit",
                  marginTop: "12px",
                  boxSizing: "border-box",
                }}
              />

              <div style={{ display: "flex", justifyContent: "space-between", gap: "12px", flexWrap: "wrap", marginTop: "8px" }}>
                <small>{intakeDescription.length}/2000 characters</small>
                <button
                  className="primary-button"
                  onClick={submitAIIntake}
                  disabled={intakeLoading || intakeDescription.trim().length < 10}
                >
                  {intakeLoading ? "Generating workloads..." : "Generate workloads"}
                  <Sparkles size={16} />
                </button>
              </div>

              {intakeError && (
                <div className="analysis-warnings" role="alert">
                  {intakeError}
                </div>
              )}
            </div>
          )}

          {intakeNotice && (
            <div className="analysis-warnings" role="status">
              <strong>AI intake result</strong>
              <p>{intakeNotice}</p>
            </div>
          )}

          <div className="workload-list">
            {workloads.map((workload, index) => (
              <div className="workload-card" key={workload.id}>
                <div className="workload-card-top">
                  <div className="workload-title">
                    <div className="workload-number">
                      {String(index + 1).padStart(2, "0")}
                    </div>

                    <div>
                      <input
                        className="workload-name"
                        aria-label="Workload name"
                        value={workload.name}
                        onChange={(event) =>
                          updateWorkload(
                            workload.id,
                            "name",
                            event.target.value
                          )
                        }
                      />
                      <span className="workload-subtitle">
                        Workload configuration
                      </span>
                    </div>
                  </div>

                  <button
                    className="delete-button"
                    onClick={() => removeWorkload(workload.id)}
                    aria-label={`Delete ${workload.name}`}
                    title="Delete workload"
                  >
                    <Trash2 size={17} />
                  </button>
                </div>

                <div className="field-grid">
                  <label>
                    Provider
                    <select
                      value={workload.provider}
                      onChange={(event) =>
                        changeProvider(
                          workload.id,
                          event.target.value as Provider
                        )
                      }
                    >
                      {PROVIDERS.map((provider) => (
                        <option key={provider} value={provider}>
                          {provider}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label>
                    Current model
                    <select
                      value={workload.model}
                      onChange={(event) =>
                        updateWorkload(
                          workload.id,
                          "model",
                          event.target.value
                        )
                      }
                    >
                      {MODEL_OPTIONS[workload.provider].map((model) => (
                        <option key={model} value={model}>
                          {model}
                        </option>
                      ))}
                    </select>
                    {MODEL_OPTIONS[workload.provider].length === 0 && (
                      <small>No priced models are configured for this provider.</small>
                    )}
                  </label>

                  <label>
                    Monthly requests
                    <input
                      type="number"
                      min="0"
                      value={workload.requests}
                      onChange={(event) =>
                        updateWorkload(
                          workload.id,
                          "requests",
                          Math.max(0, Number(event.target.value))
                        )
                      }
                    />
                  </label>

                  <label>
                    Avg. input tokens / request
                    <input
                      type="number"
                      min="0"
                      value={workload.input}
                      onChange={(event) =>
                        updateWorkload(
                          workload.id,
                          "input",
                          Math.max(0, Number(event.target.value))
                        )
                      }
                    />
                  </label>

                  <label>
                    Avg. output tokens / request
                    <input
                      type="number"
                      min="0"
                      value={workload.output}
                      onChange={(event) =>
                        updateWorkload(
                          workload.id,
                          "output",
                          Math.max(0, Number(event.target.value))
                        )
                      }
                    />
                  </label>

                  <label>
                    Task type
                    <select
                      value={workload.task}
                      onChange={(event) =>
                        updateWorkload(
                          workload.id,
                          "task",
                          event.target.value
                        )
                      }
                    >
                      {[
                        "Chat",
                        "Classification / extraction",
                        "Summarisation",
                        "Code generation",
                        "RAG / Q&A",
                        "Agentic / multi-step",
                      ].map((task) => (
                        <option key={task} value={task}>
                          {task}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label>
                    Quality requirement
                    <select
                      value={workload.quality}
                      onChange={(event) =>
                        updateWorkload(
                          workload.id,
                          "quality",
                          event.target.value
                        )
                      }
                    >
                      {[
                        "Frontier",
                        "Good enough",
                        "Cheapest that works",
                      ].map((quality) => (
                        <option key={quality} value={quality}>
                          {quality}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label>
                    Repeated input prefix: {workload.prefix}%
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={workload.prefix}
                      onChange={(event) =>
                        updateWorkload(
                          workload.id,
                          "prefix",
                          Number(event.target.value)
                        )
                      }
                    />
                  </label>

                  <label>
                    Batchable requests: {workload.batch}%
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={workload.batch}
                      onChange={(event) =>
                        updateWorkload(
                          workload.id,
                          "batch",
                          Number(event.target.value)
                        )
                      }
                    />
                  </label>
                </div>
              </div>
            ))}

            {workloads.length === 0 && (
              <div className="empty-state">
                No workloads yet. Add one to get started.
              </div>
            )}
          </div>

          <div className="analyze-row">
            <div>
              <strong>Ready to find savings?</strong>
              <p>
                Estimates use the configured pricing catalogue and stated assumptions.
              </p>
              {analysis && (
                <small>Calculation completed for {analysis.workloads.length} workload(s).</small>
              )}
            </div>

            <button className="primary-button" onClick={analyzeCosts}>
              Analyze costs <ArrowRight size={17} />
            </button>
          </div>

          {analysis && (
            <section id="analysis-results">
              <div className="section-heading" style={{ marginTop: 30 }}>
                <div>
                  <h2>Cost analysis results</h2>
                  <p>Estimated monthly costs and model recommendations</p>
                </div>
              </div>

              <div className="workload-list">
                
                {analysis.workloads.map((item) => (
                  <div className="workload-card" key={item.workloadId}>
                    <div className="workload-card-top">
                      <div>
                        <strong>{item.workloadName}</strong>
                        <p>
                          {item.currentModelName} → {item.modelName}
                        </p>
                      </div>
                      <div>
                        <strong className="green-text">
                          {formatMoney(item.savings)} saved
                        </strong>
                      </div>
                    </div>

                    <div className="field-grid">
                      <div>
                        <small>Current monthly cost</small>
                        <h3>{formatMoney(item.currentCost)}</h3>
                      </div>
                      <div>
                        <small>Optimized monthly estimate</small>
                        <h3>{formatMoney(item.optimizedCost)}</h3>
                      </div>
                      <div>
                        <small>Recommended provider</small>
                        <h3>{item.provider}</h3>
                      </div>
                    </div>

                    <div className="cost-breakdown">
                      <strong>Optimization breakdown</strong>
                      <p>Base cost: {formatMoney(item.breakdown.baseCost)}</p>
                      <p>Cache savings: {formatMoney(item.breakdown.cachingSavings)}</p>
                      <p>Batch savings: {formatMoney(item.breakdown.batchSavings)}</p>
                      <p>Meterline discount estimate: {formatMoney(item.breakdown.meterlineSavings)}</p>
                      <p>
                        Final estimated cost: {formatMoney(item.breakdown.finalCost)}
                      </p>
                    </div>

                    {item.warnings.length > 0 && (
                      <div className="analysis-warnings">
                        {item.warnings.map((warning, index) => (
                          <p key={index}>• {warning}</p>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {analysis.warnings.length > 0 && (
                <div className="analysis-warnings">
                  <strong>Analysis warnings</strong>
                  {analysis.warnings.map((warning, index) => (
                    <p key={index}>• {warning}</p>
                  ))}
                </div>
              )}

              {analysis.workloads.length === 0 && (
                <div className="empty-state">
                  No workloads could be analyzed. Check the pricing catalogue and workload configuration.
                </div>
              )}

              <p className="pricing-disclaimer">
                These are estimates, not guaranteed savings. Model tier labels,
                cache eligibility, batch discounts and Meterline committed-capacity
                assumptions require independent verification against provider terms.
              </p>
            </section>
          )}

          <div className="section-heading" style={{ marginTop: 20 }}>
            <div>
              <h2>Workspace tools</h2>
              <p>Manage your saved example configurations</p>
            </div>
            <button className="outline-button" onClick={resetWorkloads}>
              Reset examples
            </button>
          </div>

          <footer>
            TokenWise <span>·</span> Built for smarter AI economics{" "}
            <span>·</span> Pricing estimates require verification
          </footer>
        </section>
      </main>
    </div>
  );
}

export default App;
