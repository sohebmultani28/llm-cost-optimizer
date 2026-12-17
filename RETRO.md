# Project Retrospective — TokenWise

## 1. The hardest bug I hit, and how I found it

One of the most important issues I faced was in the model selection logic of the cost optimization engine.

Initially, the optimizer was not always selecting the cheapest eligible model correctly. The problem was related to how the current model was compared with the allowed quality tiers. In some cases, the current model could remain selected even when it did not satisfy the user's quality requirement.

I first checked the pricing calculations because I thought the issue might be caused by incorrect model costs. I also reviewed the candidate filtering logic and compared the selected model against the quality requirement.

After going through the logic, I realized that model eligibility needed to be checked separately from cost comparison. I changed the selection process so that the engine first filters models according to the selected quality tier, then calculates their estimated costs, and finally selects the cheapest eligible option.

I also added automated tests for cases where the current model is outside the allowed tier. This helped me verify that the fix worked rather than relying only on the dashboard output.

The main lesson was that a cost optimizer should not simply choose a cheaper model. It must first respect the user's quality requirement and only then compare prices.

## 2. A decision I reversed during the week, and what changed my mind

One decision I reconsidered was how the optimizer should handle models that already appear suitable for a workload.

My initial approach gave too much importance to the currently selected model. I thought that if the current model was within the allowed quality tier, it should generally remain selected unless another option was clearly cheaper.

While reviewing the optimization logic, I realized that this approach could limit the purpose of the product. A user is not asking the tool to protect their existing provider choice. They want to understand which eligible option could reduce their costs without ignoring their quality requirements.

I changed the selection approach to evaluate all eligible models in the pricing catalogue rather than treating the current model as the default winner. The engine now filters candidates by quality tier, excludes models without usable pricing, estimates their costs and compares the results.

I also reconsidered how confidently the product should present savings. For example, cache savings depend on actual cache hits, and committed-capacity savings depend on eligibility. These are assumptions, not guaranteed savings.

This changed my thinking about the product. A useful optimizer should explain its assumptions instead of presenting every calculated saving as a guaranteed result.

## 3. How my intake prompt evolved

The purpose of the TokenWise intake prompt is to turn a plain-English description of LLM usage into structured workload data. During the design of the prompt, I realized that extracting numbers is not enough. The system must also understand whether a value was explicitly provided or inferred.

Consider this input:

" We run a customer support chatbot with around 100,000 requests every month. Each request uses approximately 1,000 input tokens and generates 300 output tokens. We use OpenAI, but I am not sure which model is currently configured."

A basic extraction prompt might try to fill every field, including a model name, cache percentage and batch percentage. That would create misleading data because the user never provided those values.

I designed the revised prompt to return a null model when the exact model is unknown, mark inferred fields, and explain assumptions. I also added a structured response schema with allowed task types, quality requirements and numeric validation rules.

The server-side design uses Zod to validate the response before it reaches the frontend. Invalid output should be rejected rather than silently accepted.

An important limitation is that the production AI endpoint has not yet been implemented and tested against a live provider. Therefore, this example represents an edge case addressed in the prompt design, not a claim about a completed live prompt experiment.

## 4. How I used AI coding tools

I used ChatGPT as a coding assistant during the development of TokenWise. I mainly used it to understand implementation steps, review TypeScript logic, identify possible bugs, write test cases and prepare project documentation.

I did not treat AI-generated code or explanations as automatically correct. I checked important changes in VS Code and ran TypeScript checks, ESLint, automated tests and production builds.

One useful example was the pricing catalogue. During review, I found that some model names and pricing values needed correction or further verification. Instead of assuming that every suggested value was accurate, I separated verified numeric prices from entries that still needed checking. Models without verified numeric rates were excluded from cost calculations.

I also used AI assistance to understand how the GitHub Actions workflow should run linting, type checking, tests and production builds.

The most important thing I learned is that AI can speed up development, but the developer is still responsible for understanding the code and checking the result. I found it more useful to work through the application step by step, run commands and investigate errors than to accept a large block of generated code without testing it.

## 5. Self-rating

**Discipline — 8/10**

I started working on the assignment from the day it was received and continued building the project in stages. I maintained project documentation and verified important changes. I still need to improve how consistently I record daily working hours and development notes.

**Code quality — 7/10**

I used TypeScript, separated the pricing catalogue from the cost engine and added automated tests. The code is becoming easier to maintain, but the backend, AI integration and additional validation still need implementation.

**Design sense — 7/10**

I focused on creating a clear dashboard where users can enter workloads and understand their cost optimization results. I believe the main experience is useful, but accessibility and mobile usability need further testing.

**Problem-solving — 8/10**

I worked through issues in model selection, pricing assumptions and test calculations. I also learned to verify fixes with automated tests instead of relying only on what appears on screen.

**Product thinking — 7/10**

I tried to think beyond the calculator by considering user trust, transparent savings assumptions, model quality requirements and failure handling. However, I still need real user conversations and feedback to understand whether the product solves the right problem.

Overall, this assignment has helped me understand that building a useful product involves more than making the main feature work. It also requires testing, documentation, honest assumptions and understanding the people who might use it.