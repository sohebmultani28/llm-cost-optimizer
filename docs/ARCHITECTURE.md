# TokenWise — System Architecture

## 1. Overview

TokenWise is an LLM cost optimization application designed to help teams understand their AI spending and identify practical ways to reduce costs without compromising output quality.

The application uses a React frontend, a Node.js and Express backend, and a deterministic cost calculation engine.

## 2. High-Level Architecture

The application is divided into four main parts:

1. **Frontend:** React and TypeScript provide the dashboard, workload configuration, cost comparison, and optimization results.
2. **Cost Engine:** Calculates estimated spending and compares suitable models using stored pricing information.
3. **Backend API:** Express handles AI workload intake, lead-related requests, and usage protection.
4. **External Services:** Google Gemini powers workload intake, while Upstash Redis stores daily AI usage information.

## 3. Application Flow

1. A user adds workload information manually or describes it in plain English.
2. The frontend sends AI intake requests to the backend when required.
3. Gemini converts the description into structured workload information.
4. Zod validates the returned data before it is used.
5. The user can review and configure the workload.
6. The deterministic cost engine calculates current and optimized costs.
7. The dashboard displays estimated savings, model comparisons, and optimization opportunities.

## 4. Cost Calculation Design

Cost calculations are handled by the frontend cost engine using the pricing catalogue.

The engine considers:

- Monthly request volume
- Input and output tokens
- Model pricing
- Prompt caching opportunities
- Batch processing eligibility
- Available quality requirements
- Meterline discount assumptions

The calculation engine is deterministic. It does not use an LLM to calculate costs, which makes results easier to test and reproduce.

## 5. AI Workload Intake

Google Gemini is used only to understand natural-language workload descriptions and convert them into structured information.

The backend validates the generated response using Zod before returning it to the frontend.

The application also includes usage protection through Upstash Redis to track daily AI spending.

## 6. Data Storage

- Workload configurations are stored in browser localStorage.
- Model pricing information is maintained in the project pricing catalogue.
- Upstash Redis is used for persistent daily AI usage tracking.
- API credentials are stored as environment variables and are not committed to GitHub.

## 7. Security and Reliability

The project includes:

- Backend API validation
- Environment-based API credentials
- CORS configuration
- Daily AI usage protection
- Input validation using Zod
- Automated tests for cost calculations and intake validation

## 8. Deployment

The frontend and backend are deployed separately on Render.

- Frontend: https://tokenwise-frontend.onrender.com/
- Backend: https://llm-cost-optimizer-pca7.onrender.com

The frontend communicates with the backend using the configured API URL.

## 9. Engineering Decisions

The main engineering decision was to keep cost calculations separate from AI processing.

AI is useful for understanding user descriptions, but cost estimates should remain predictable and testable. Keeping these responsibilities separate makes the application easier to maintain and improve.