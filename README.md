# TokenWise — LLM Cost Optimizer

**Understand your AI spend. Compare models. Find practical ways to save.**

TokenWise is a workload-based LLM cost analysis dashboard. It helps teams estimate monthly model costs, compare available models across providers, and explore potential savings from model selection, prompt caching, batch processing, and Meterline committed-capacity assumptions.

- **Live application:** https://tokenwise-frontend.onrender.com/
- **GitHub repository:** https://github.com/sohebmultani28/llm-cost-optimizer
- **Backend API:** https://llm-cost-optimizer-pca7.onrender.com
- **API health endpoint:** https://llm-cost-optimizer-pca7.onrender.com/api/health

> Cost and savings figures are estimates based on the pricing catalogue and workload assumptions entered by the user. They are not provider invoices or guaranteed savings. Verify current provider pricing and commercial terms before making purchasing decisions.

---

## Screenshots

### Dashboard overview

![TokenWise dashboard overview](docs/screenshots/dashboard-overview.webp)

### Workload configuration

![TokenWise workload configuration](docs/screenshots/workload-configuration.webp)

### Cost optimization results

![TokenWise cost optimization results](docs/screenshots/cost-optimization-results.webp)

---

## Features

- **Workload management:** Add, edit, and remove workload configurations.
- **Multi-provider comparison:** Work with model entries across OpenAI, Anthropic, Google Gemini, Mistral, DeepSeek, Groq, and Together AI.
- **Deterministic cost calculations:** Estimate input and output token costs using the local pricing catalogue.
- **Model recommendations:** Compare eligible alternatives against the selected quality requirement and workload type.
- **Optimization breakdown:** Show estimated effects of model selection, prompt caching, batch processing, and the Meterline committed-capacity discount assumption.
- **Persistent workloads:** Save workload configurations in browser local storage so they remain available after a refresh in the same browser.
- **AI workload intake:** Convert a plain-English workload description into structured fields for review and editing.
- **Lead capture and shareable reports:** Provide lead-capture and report-sharing flows in the application.
- **Daily AI spend protection:** Use Upstash Redis to enforce a server-side daily budget for Gemini intake requests.
- **Automated checks:** Run ESLint, TypeScript build checks, and Vitest tests.

## Tech stack

| Area | Technology |
|---|---|
| Frontend | React, TypeScript, Vite |
| Styling | CSS |
| Charts | Recharts |
| Icons | Lucide React |
| Backend API | Node.js, Express |
| AI intake | Google Gemini via `@google/genai` |
| Request validation | Zod |
| Daily spend protection | Upstash Redis |
| Tests | Vitest |
| Linting | ESLint |
| Deployment | Render |

---

## Run locally

### Prerequisites

- Node.js 22 or later
- npm
- Git

### 1. Clone the repository

```bash
git clone https://github.com/sohebmultani28/llm-cost-optimizer.git
cd llm-cost-optimizer
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the project root for the backend:

```env
PORT=3001
GEMINI_API_KEY=your_gemini_api_key
UPSTASH_REDIS_REST_URL=your_upstash_redis_rest_url
UPSTASH_REDIS_REST_TOKEN=your_upstash_redis_rest_token
```

Create a `.env.local` file in the project root for the frontend API URL:

```env
VITE_API_URL=http://localhost:3001
```

Use your own credentials. Do not commit `.env`, `.env.local`, or any file containing secrets. The repository's ignore rules should keep local environment files out of Git.

### 4. Start the backend

Open a terminal in the project folder and run:

```bash
npx tsx server/index.ts
```

The API starts on `http://localhost:3001` by default. Check its health endpoint:

```text
http://localhost:3001/api/health
```

### 5. Start the frontend

Open a second terminal in the same project folder and run:

```bash
npm run dev
```

Open the local Vite URL shown in the terminal (normally `http://localhost:5173`).

> Keep both terminals running while using the local application. The frontend uses `VITE_API_URL` to reach the backend.

---

## Available scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Start the Vite development server |
| `npm run build` | Run TypeScript project builds and create the production frontend bundle |
| `npm run preview` | Preview the built frontend locally |
| `npm run lint` | Run ESLint |
| `npm run test` | Run the Vitest test suite |
| `npm run test:watch` | Run Vitest in watch mode |

The currently recorded test suite contains **11 passing tests** across two files:
- `src/utils/costEngine.test.ts` — 9 tests
- `src/utils/intakeSchema.test.ts` — 2 tests

Run the checks before submitting changes:

```bash
npm run lint
npm run test
npm run build
```

---

## Deployment on Render

The deployed application uses a frontend static site and a separate backend web service.

### Frontend static site

- **Repository:** `sohebmultani28/llm-cost-optimizer`
- **Build command:** `npm install && npm run build`
- **Publish directory:** `dist`
- **Environment variable:**

```env
VITE_API_URL=https://llm-cost-optimizer-pca7.onrender.com
```

### Backend web service

- **Repository:** `sohebmultani28/llm-cost-optimizer`
- **Build command:** `npm install && npm run build`
- **Start command:** `npx tsx server/index.ts`
- **Health endpoint:** `/api/health`

Configure these environment variables in the Render service settings:

```env
GEMINI_API_KEY=your_gemini_api_key
UPSTASH_REDIS_REST_URL=your_upstash_redis_rest_url
UPSTASH_REDIS_REST_TOKEN=your_upstash_redis_rest_token
```

Render supplies the `PORT` environment variable to the running service. Do not put secret values in frontend environment variables or commit them to the repository.

After changing frontend environment variables, trigger a new frontend deployment so the Vite build receives the updated value.

---

## Environment variable reference

| Variable | Used by | Required for | Secret? |
|---|---|---|---|
| `VITE_API_URL` | Frontend | Selecting the backend API base URL | No |
| `GEMINI_API_KEY` | Backend | Gemini-powered workload intake | Yes |
| `UPSTASH_REDIS_REST_URL` | Backend | Persistent daily AI spend protection | Treat as sensitive |
| `UPSTASH_REDIS_REST_TOKEN` | Backend | Authenticating with Upstash Redis | Yes |
| `PORT` | Backend | HTTP server port; defaults to `3001` locally | No |

Never expose Gemini or Upstash credentials in client-side code, screenshots, public reports, or Git history.

---

## Project structure

```text
llm-cost-optimizer/
├── .github/
│   └── workflows/
│       └── ci.yml
├── public/
├── server/
│   ├── index.ts
│   └── usageLimit.ts
├── src/
│   ├── data/
│   │   ├── MODEL_TIERS.md
│   │   ├── PROMPTS.md
│   │   └── pricing.ts
│   ├── utils/
│   │   ├── costEngine.ts
│   │   ├── costEngine.test.ts
│   │   ├── intakeSchema.ts
│   │   └── intakeSchema.test.ts
│   ├── App.tsx
│   ├── App.css
│   └── main.tsx
├── ARCHITECTURE.md
├── BUILD_LOG.md
├── PRICING_SOURCES.md
├── README.md
├── RETRO.md
├── TESTS.md
├── package.json
└── vite.config.ts
```

---

## Engineering decisions and trade-offs

1. **Deterministic calculations:** Cost calculations are performed by application code using the pricing catalogue rather than asking an LLM to calculate totals. This makes results repeatable and testable.
2. **Browser local storage:** Workloads persist across reloads in the same browser without requiring a user database. They are not automatically synced between devices or browsers.
3. **Maintained pricing catalogue:** A local catalogue keeps calculations fast and predictable. Provider prices and model availability can change, so catalogue entries need periodic review against official pricing pages.
4. **Quality tiers:** Quality labels are practical filters for narrowing candidate models. They are not a substitute for task-specific evaluations or benchmark results.
5. **Optimization assumptions:** Cache-hit rates, batch eligibility, and committed-capacity discounts are modeled assumptions. Real savings depend on provider support, actual usage patterns, eligibility, and contract terms.
6. **AI for intake, code for arithmetic:** Gemini helps interpret a natural-language workload description. The cost engine remains deterministic; generated workload fields should be reviewed before relying on them.
7. **Daily budget protection:** The backend reserves estimated request spend in Upstash Redis before making an AI intake call. This is a protective application-level budget, not a guarantee of the provider's final invoice amount.

---

## Supporting documentation

- [`ARCHITECTURE.md`](ARCHITECTURE.md) — high-level application architecture.
- [`BUILD_LOG.md`](BUILD_LOG.md) — development progress log.
- [`PRICING_SOURCES.md`](PRICING_SOURCES.md) — pricing references and verification notes.
- [`RETRO.md`](RETRO.md) — project retrospective.
- [`TESTS.md`](TESTS.md) — test notes.
- [`src/data/MODEL_TIERS.md`](src/data/MODEL_TIERS.md) — model tier definitions.
- [`src/data/PROMPTS.md`](src/data/PROMPTS.md) — AI intake prompt documentation.

---

## CI

The GitHub Actions workflow is located at `.github/workflows/ci.yml`. It is configured to run project quality checks for pushes and pull requests targeting `main`. Review the Actions tab in GitHub for the latest workflow result.

---

## Project links

- **Live application:** https://tokenwise-frontend.onrender.com/
- **Backend health:** https://llm-cost-optimizer-pca7.onrender.com/api/health
- **Source code:** https://github.com/sohebmultani28/llm-cost-optimizer

---

## Assignment

Built as part of the Credex Web Development Intern assignment.

**TokenWise — Built for clearer LLM cost decisions.**
