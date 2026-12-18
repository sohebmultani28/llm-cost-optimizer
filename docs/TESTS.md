# TokenWise — Testing Documentation

## 1. Testing Overview

TokenWise uses automated tests and manual testing to verify its main functionality.

The project uses Vitest for automated testing and TypeScript checks to catch potential issues during development.

## 2. Automated Test Results

The current automated test suite contains 11 passing tests across two test files.

| Test File | Test Cases | Status |
|---|---:|---|
| `costEngine.test.ts` | 9 | Passed |
| `intakeSchema.test.ts` | 2 | Passed |
| **Total** | **11** | **Passed** |

### Cost Engine Tests

The cost engine tests cover:

- Cost calculation logic.
- Token usage calculations.
- Model pricing comparisons.
- Optimization calculation scenarios.
- Expected output from cost calculation functions.

### AI Intake Validation Tests

The intake schema tests cover:

- Validation of structured workload data.
- Rejection of invalid intake responses.

## 3. Running Tests

Run the following command from the project root:

```bash
npm run test
```

To run tests in watch mode:

```bash
npm run test:watch
```

## 4. Additional Quality Checks

The following commands are used during development:

```bash
npm run lint
npm run build
```

- **Lint:** Checks code quality and common issues.
- **Build:** Runs TypeScript project checks and creates the production frontend build.

Both checks passed during the latest reported development verification.

## 5. Manual Testing

The following application areas were manually reviewed:

| Feature | Status |
|---|---|
| Dashboard display | Passed |
| Workload configuration | Passed |
| Add and edit workloads | Passed |
| Delete workloads | Passed |
| Workload persistence after refresh | Passed |
| Cost optimization results | Passed |
| Model recommendations | Passed |
| Charts and savings display | Passed |
| Lead capture | Passed |
| Shareable report | Passed |
| Responsive layout | Passed |
| Production deployment | Passed |

Manual testing results are based on the developer's reported checks.

## 6. Testing Approach

Testing focuses on keeping the cost calculation engine predictable and validating structured AI intake data before it reaches the application.

The automated tests cover important calculation and validation logic, while manual checks help verify the complete user experience.

## 7. Future Testing Improvements

- Add more edge cases for zero and very high token usage.
- Test additional model pricing scenarios.
- Add API endpoint integration tests.
- Test daily usage limit behavior.
- Add browser-based end-to-end tests.