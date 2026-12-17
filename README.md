# TokenWise – LLM Cost Optimizer

**Optimize your LLM spending with transparent, workload-based cost analysis.**

TokenWise is a React and TypeScript application that helps teams estimate monthly LLM expenses, compare model pricing, and identify potential savings through model routing, prompt caching, batch processing, and Meterline committed-capacity discounts.

## Features

- **Workload Management:** Add, edit, and manage multiple LLM workloads.
- **Multi-Provider Pricing:** Compare models across OpenAI, Anthropic, Google Gemini, Mistral, DeepSeek, Groq, and Together AI.
- **Deterministic Cost Engine:** Calculate estimated monthly input and output token costs.
- **Model Recommendations:** Compare available models based on selected quality requirements.
- **Optimization Breakdown:** Estimate caching, batch processing, and committed-capacity savings separately.
- **Persistent Workloads:** Workload configurations are saved in browser local storage.
- **Automated Tests:** Validate cost calculations and prevent optimization double counting.

## Tech Stack

| Technology | Purpose |
|---|---|
| React | User interface |
| TypeScript | Type safety |
| Vite | Development and build tooling |
| CSS | Dashboard styling |
| Recharts | Data visualization |
| Lucide React | Icons |
| Vitest | Automated testing |
| Zod | Schema validation dependency |

## Screenshots

Add at least three genuine screenshots of the working application here.

### 1. Dashboard
![TokenWise Dashboard](docs/screenshots/dashboard.png)

### 2. Workload Configuration
![Workload Configuration](docs/screenshots/workloads.png)

### 3. Cost Optimization Results
![Cost Optimization Results](docs/screenshots/optimization-results.png)

> Screenshot placeholders will be replaced with actual application screenshots before final submission.

## Demo Video

**Demo video:** [Add recorded demo video URL here]

The demonstration should cover:
1. Adding and editing workloads.
2. Selecting providers and models.
3. Running cost analysis.
4. Reviewing optimization recommendations.
5. Understanding monthly and annual savings.

## Getting Started

### Prerequisites

- Node.js 22 or later
- npm
- Git

### Installation

Clone the repository:

```bash
git clone https://github.com/sohebmultani28/llm-cost-optimizer.git
```

Open the project:

```bash
cd llm-cost-optimizer
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL shown in your terminal.

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Create production build |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |
| `npm run test` | Run automated tests |
| `npm run test:watch` | Run tests in watch mode |

## Testing

Run the automated tests:

```bash
npm run test
```

Run linting:

```bash
npm run lint
```

Run TypeScript checks:

```bash
npx tsc -b --pretty false
```

Build the application:

```bash
npm run build
```

The current cost engine test suite contains nine automated tests covering pricing calculations, caching, batch discounts, model selection, and optimization logic.

## Deployment

The application can be deployed using Vercel.

1. Push the project to GitHub.
2. Import the repository into Vercel.
3. Select Vite as the framework preset.
4. Set the build command to `npm run build`.
5. Set the output directory to `dist`.
6. Deploy the application.

**Live Application:** To be added after deployment.

## Environment Variables

The current frontend version does not require environment variables to run locally.

No API secrets should be exposed in frontend code. Any future AI integration or server-side API credentials must be handled through a secure backend.

## Engineering Trade-offs

1. **Deterministic calculations:** Cost calculations use predictable formulas rather than AI-generated estimates, improving transparency and testability.

2. **Local storage:** Workloads persist across browser reloads without requiring a database. However, data is limited to the current browser.

3. **Static pricing catalogue:** Pricing is maintained in a local catalogue. This makes calculations fast but requires periodic verification against official provider pricing pages.

4. **Quality tiers:** Model tiers provide a practical filtering mechanism, but they are not a substitute for task-specific benchmark evaluations.

5. **Estimated optimization savings:** Cache-hit rates, batch eligibility, and Meterline committed-capacity discounts depend on assumptions. Actual savings may differ from estimates.

## Pricing and Model Documentation

- `PRICING_SOURCES.md` – Official pricing references and verification dates.
- `MODEL_TIERS.md` – Model tier definitions and supporting evidence.
- `PROMPTS.md` – AI intake prompts and validation documentation.

## CI Pipeline

GitHub Actions automatically runs the following checks on pushes and pull requests targeting `main`:

- ESLint
- TypeScript checks
- Automated tests
- Production build

## Project Repository

[GitHub – TokenWise LLM Cost Optimizer](https://github.com/sohebmultani28/llm-cost-optimizer)

---

Built as part of the Credex Web Development Intern assignment.
