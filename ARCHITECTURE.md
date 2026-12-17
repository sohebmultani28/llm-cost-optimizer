# TokenWise – System Architecture

## 1. Overview

TokenWise is an LLM cost optimization application designed to help teams understand, compare, and reduce their estimated monthly LLM spending.

The current MVP uses a React and TypeScript frontend with a deterministic cost calculation engine. Pricing information is maintained in a local catalogue, and workload configurations persist in browser local storage.

AI-powered workload intake, backend lead capture, and public shareable reports are planned extensions and are not represented as completed features in the current frontend MVP.

## 2. Architecture Diagram

### Current MVP

```mermaid
flowchart TD
    A[User] --> B[React Dashboard]
    B --> C[Workload Configuration]
    C --> D[Local Storage]
    B --> E[Cost Analysis Request]
    E --> F[Deterministic Cost Engine]
    F --> G[Pricing Catalogue]
    F --> H[Model Selection]
    H --> I[Optimization Breakdown]
    I --> J[Dashboard Results]
```

### Planned Production Architecture

```mermaid
flowchart TD
    A[User Browser] --> B[React Frontend]
    B --> C[Backend API]
    C --> D[Input Validation]
    D --> E[Deterministic Cost Engine]
    E --> F[Pricing Catalogue]
    C --> G[AI Intake Service]
    G --> H[LLM Provider]
    C --> I[Database]
    C --> J[Report Service]
    J --> K[Public Shareable Reports]
    C --> L[Lead Capture Service]
    L --> M[Transactional Email Provider]
```

The planned production architecture separates user-facing functionality, deterministic calculations, AI-assisted intake, and backend services.

## 3. Technology Stack

| Technology | Responsibility | Reason |
|---|---|---|
| React | Frontend UI | Component-based development |
| TypeScript | Application logic | Type safety |
| Vite | Build tooling | Fast development and production builds |
| CSS | UI styling | Custom dashboard design |
| Recharts | Data visualization | Cost and savings charts |
| Lucide React | Icons | Consistent interface icons |
| Vitest | Testing | Automated cost engine tests |
| Zod | Schema validation dependency | Structured input validation |
| GitHub Actions | CI pipeline | Automated quality checks |

## 4. Data Flow

### Workload Configuration

1. The user creates or edits a workload.
2. Workload information includes provider, model, request volume, token usage, task type, quality requirement, repeated-prefix percentage, and batchable percentage.
3. The frontend maintains workload state.
4. Workload configurations are persisted in browser local storage.

### Cost Calculation

1. The dashboard passes workload data to the deterministic cost engine.
2. The engine validates numeric inputs and percentages.
3. It looks up the selected model in the pricing catalogue.
4. It calculates input and output token costs.
5. It estimates applicable caching savings.
6. It applies configured batch discounts.
7. It calculates the assumed Meterline committed-capacity discount.
8. It compares eligible catalogue models.
9. The final results are returned to the dashboard.

### Optimization Ordering

The calculation order is:

1. Calculate the original provider cost.
2. Apply eligible prompt caching savings.
3. Apply configured batch API savings.
4. Apply the assumed Meterline committed-capacity discount.

Each saving is calculated against the remaining eligible spend to avoid double counting.

## 5. AI Cost and Latency Management

AI-powered workload intake is planned as a separate backend service.

The AI service will convert plain-English descriptions into structured workload suggestions. The user must review and confirm inferred values before analysis.

The AI service will not calculate final costs or independently choose optimization recommendations. Those responsibilities remain with the deterministic cost engine.

### Planned safeguards

- Use a structured JSON output schema.
- Validate all generated values before accepting them.
- Limit prompt and response token sizes.
- Apply request rate limits.
- Cache reusable intake results where appropriate.
- Use timeouts and controlled retries.
- Provide manual workload entry when AI is unavailable.
- Keep provider API keys on the server.
- Enforce a hard maximum LLM API budget of $5 per day.
- Stop or disable AI requests when the daily budget is reached.

The $5 daily limit is a planned backend enforcement requirement, not an implemented guarantee in the current frontend MVP.

## 6. Data Storage Strategy

### Current MVP

Browser local storage is used to preserve workload configurations between reloads.

Advantages:
- No database setup required.
- Fast local reads and writes.
- Simple development experience.

Limitations:
- Data is browser-specific.
- No cross-device synchronization.
- No server-side backup.
- Not suitable for multi-user production storage.

### Planned Production Storage

A backend database will store:
- User workload configurations.
- Pricing catalogue versions.
- Public report data.
- Lead capture records.
- Usage and audit information.

Sensitive lead information will not be included in public reports.

## 7. Security Considerations

The planned production system will use:

- Server-side validation of all incoming data.
- Rate limiting for expensive endpoints.
- Secure environment variable management.
- Server-side LLM API calls.
- Input length limits.
- Public report data sanitization.
- Email and company information excluded from public report payloads.
- Restricted access to private lead information.
- No API secrets committed to GitHub.

## 8. Scaling to 10,000 Reports Per Day

The current MVP is a client-side prototype and does not yet provide production report storage or backend scaling.

For a production deployment targeting 10,000 report requests per day, the proposed architecture is:

1. **Stateless API:** Run multiple backend instances behind a load balancer.
2. **Database indexing:** Index report identifiers and frequently queried fields.
3. **Caching:** Cache immutable report results and versioned pricing data.
4. **Asynchronous processing:** Use a job queue for AI intake and email delivery.
5. **CDN delivery:** Serve static frontend assets through a CDN.
6. **Rate limiting:** Protect report creation and AI endpoints against abuse.
7. **Monitoring:** Track request latency, error rates, database load, and AI spending.
8. **Horizontal scaling:** Increase API and worker instances based on traffic.
9. **Report identifiers:** Use unpredictable public identifiers for shareable reports.
10. **Budget enforcement:** Track aggregate daily AI expenditure and reject requests after the configured budget limit.

An average of 10,000 reports per day is approximately 0.12 report requests per second. Actual infrastructure capacity must also account for peak traffic, concurrent requests, report complexity, and AI workload bursts.

## 9. Reliability and Testing

The current project includes automated tests for:

- Input and output cost calculations.
- Missing pricing information.
- Prompt caching savings.
- Batch discounts.
- Model selection.
- Sequential optimization discounts.
- Invalid workload percentages.

GitHub Actions runs ESLint, TypeScript checks, automated tests, and a production build on pushes and pull requests targeting the main branch.

## 10. Current Limitations and Future Improvements

### Current implementation

- React and TypeScript frontend.
- Local pricing catalogue.
- Deterministic cost engine.
- Browser local storage.
- Automated cost engine tests.
- GitHub Actions CI pipeline.

### Planned improvements

- Backend API and database.
- AI-powered workload intake.
- Server-side daily LLM budget enforcement.
- Real transactional email integration.
- Public shareable reports.
- Dynamic Open Graph metadata and images.
- Pricing update automation.
- Task-specific model benchmark validation.

---

**Architecture status:** Current MVP implemented; production backend and AI services are planned extensions.