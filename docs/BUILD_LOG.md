# TokenWise — Development Build Log

## Project: LLM Cost Optimizer
**Developer:** Soheb Multani  
**Development period:** 16–21 December 2026

---

## Day 1 — 16 December 2026
### Project Setup and Foundation

- Reviewed the project requirements and planned the main application structure.
- Set up the React, TypeScript, and Vite development environment.
- Created the initial dashboard structure.
- Started organizing reusable components and application data.
- Planned the workload configuration and cost calculation flow.

## Day 2 — 17 December 2026
### Core Features and AI Integration

- Developed the main workload management interface.
- Added model provider and pricing information.
- Implemented the deterministic cost calculation engine.
- Integrated Google Gemini for natural-language workload intake.
- Added Zod validation for structured AI responses.
- Configured the backend API and production CORS settings.
- Added persistent daily AI spending protection using Upstash Redis.

## Day 3 — 18 December 2026
### Testing and Documentation

- Reviewed the application and its deployed frontend and backend.
- Ran the automated test suite.
- Verified 11 passing tests across cost calculation and intake validation.
- Ran TypeScript production build and lint checks.
- Updated the project README with setup and deployment information.
- Prepared architecture documentation.
- Organized project screenshots and documentation structure.

## Day 4 — 19 December 2026
### Documentation and Quality Review

- Review the project documentation for accuracy.
- Check that setup instructions match the current project configuration.
- Review pricing assumptions and model comparison explanations.
- Identify areas where cost estimates need clearer explanations.
- Continue checking the application for usability issues.

## Day 5 — 20 December 2026
### Product Review and Improvements

- Review the complete user journey from workload entry to optimization results.
- Check responsive dashboard behavior.
- Review error handling and validation messages.
- Check deployment configuration and environment variable documentation.
- Prepare final project presentation materials.

## Day 6 — 21 December 2026
### Final Review and Submission

- Perform a final application review.
- Verify documentation and repository structure.
- Review automated test results and production build.
- Check that public repository links and deployment URLs are accessible.
- Prepare the final project submission.

---

## Development Notes

The project was developed incrementally, starting with the core dashboard and cost calculation logic before adding AI-assisted workload intake and backend usage protection.

One important decision was to keep cost calculations deterministic rather than relying on AI-generated cost estimates. This makes the results more predictable and easier to test.

The later development days are reserved for documentation, review, and final submission work.