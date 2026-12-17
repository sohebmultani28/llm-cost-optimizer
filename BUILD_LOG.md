# Build Log — TokenWise

**Project:** LLM Cost Optimizer  
**Developer:** Soheb Multani  
**Project start date:** 15 December 2026  
**Assignment deadline:** 21 December 2026

> Note: This log was reconstructed on 17 December from the available project history. Exact daily working hours were not tracked, so no hours have been invented. Future entries will be updated after the work is completed.

---

## Day 1 — 15 December 2026

**Focus:** Assignment kickoff and understanding the requirements

**What I worked on:**
- Received the LLM Cost Optimizer assignment.
- Went through the project requirements and understood the main problem.
- Broke the assignment into frontend, cost calculation, documentation and delivery tasks.
- Started planning the application structure and the features needed for the MVP.

**Decisions made:**
- Chose React with TypeScript for the frontend.
- Decided to keep cost calculations separate from the UI.
- Planned to use a deterministic calculation engine rather than relying on AI for pricing decisions.

**Blockers:** No major blocker recorded.

**Hours worked:** Not recorded.

---

## Day 2 — 16 December 2026

**Focus:** Project foundation and implementation planning

**What I worked on:**
- Continued working on the initial project foundation.
- Planned the workload input structure and model pricing catalogue.
- Considered how users would enter multiple workloads and compare their current and optimized costs.
- Planned the separation between pricing data, calculation logic and UI components.

**Decisions made:**
- Keep pricing information in a separate TypeScript file.
- Make workload data editable instead of using fixed demo values.
- Keep the optimization logic testable independently from the frontend.

**Blockers:** No specific blocker recorded.

**Hours worked:** Not recorded.

---

## Day 3 — 17 December 2026

**Focus:** Cost engine, pricing catalogue and quality checks

**What I worked on:**
- Updated the model pricing catalogue for multiple providers.
- Worked on the deterministic cost calculation engine.
- Added calculations for input tokens, output tokens, caching and batch savings.
- Added the Meterline committed-capacity discount scenario.
- Fixed model selection logic based on the selected quality requirement.
- Created automated tests for cost calculations and validation.
- Updated the README and architecture documentation.
- Created the pricing sources, model tiers and AI prompt documentation.
- Added and checked the GitHub Actions CI workflow.

**Testing completed:**
- 9 automated tests passed.
- TypeScript check completed successfully.
- ESLint completed without errors.
- Production build completed successfully.

**Decisions made:**
- Keep cost calculations deterministic.
- Do not apply batch savings when a model has no configured batch discount.
- Exclude models from cost calculations when numeric pricing is unavailable.
- Clearly document assumptions around cache hits and Meterline eligibility.

**Blockers:**
- Some provider pricing and model information still needs further verification.
- AI intake and backend functionality are not yet implemented.

**Hours worked:** Not recorded.

---

## Day 4 — 18 December 2026

**Status:** Planned — not completed yet.

**Planned focus:**
- Review the complete workload input experience.
- Improve optimization result explanations.
- Check that workload data persists correctly after refreshing the page.
- Review pricing assumptions and correct any remaining inconsistencies.

**Hours worked:** To be updated after completion.

---

## Day 5 — 19 December 2026

**Status:** Planned — not completed yet.

**Planned focus:**
- Work on remaining AI intake or manual fallback functionality.
- Review validation and error handling.
- Improve documentation and add screenshots of the actual application.
- Run the automated tests again after changes.

**Hours worked:** To be updated after completion.

---

## Day 6 — 20 December 2026

**Status:** Planned — not completed yet.

**Planned focus:**
- Final review of the application.
- Check the production build and GitHub Actions workflow.
- Complete remaining assignment documentation.
- Prepare the deployment and demo video.
- Review the repository for unfinished items and accidental secrets.

**Hours worked:** To be updated after completion.

---

## Overall progress as of 17 December 2026

**Completed:**
- React and TypeScript project foundation.
- Workload management and persistence.
- Model pricing catalogue.
- Deterministic cost engine.
- Automated cost engine tests.
- GitHub Actions CI workflow.
- README and architecture documentation.
- Pricing, model tier and prompt documentation.

**Still in progress:**
- AI intake backend integration.
- Email lead capture and rate limiting.
- Public shareable reports and social preview metadata.
- Final screenshots, demo video and deployment.
- Remaining assignment documentation and final review.

The focus is to finish the core product properly, test it and be transparent about anything that is still incomplete.