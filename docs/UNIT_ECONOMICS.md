# TokenWise — Unit Economics

## 1. Overview

TokenWise is designed to help businesses understand and optimize their Large Language Model (LLM) API spending.

Its business model should focus on delivering useful cost insights while keeping the platform's own operating expenses under control.

At this stage, TokenWise is an early product project. The figures below are planning assumptions, not actual revenue or customer results.

## 2. Main Cost Drivers

The main operating costs may include:

- AI API usage for natural-language workload intake.
- Backend hosting.
- Frontend hosting.
- Redis usage tracking.
- Domain and other infrastructure expenses.
- Development and maintenance time.

The AI intake feature is expected to be one of the variable costs because API usage can increase as more users submit descriptions.

## 3. AI Usage Cost Control

TokenWise uses Google Gemini for natural-language workload intake.

A daily AI spending protection limit of $5 has been configured for the application.

This is a maximum application-level usage budget, not a fixed daily expense. Actual spending depends on API usage and provider billing.

Upstash Redis is used to maintain daily usage information.

## 4. Infrastructure Approach

The project currently uses:

| Component | Service |
|---|---|
| Frontend hosting | Render |
| Backend hosting | Render |
| AI workload intake | Google Gemini |
| Usage tracking | Upstash Redis |
| Frontend technology | React and TypeScript |
| Backend technology | Node.js and Express |

The current setup uses available free-tier services where possible. Free-tier availability and limits can change.

## 5. Potential Revenue Model

Possible future revenue streams include:

### Free Plan
Basic workload estimates and limited optimization reports.

### Pro Plan
Advanced comparisons, larger workload portfolios, and downloadable reports.

### Team Plan
Shared workspaces and organization-level cost analysis.

These plans are possible future offerings. They are not claims about currently available paid subscriptions.

## 6. Illustrative Revenue Scenario

The following example is only a planning exercise.

Assume a future Pro plan costs $19 per month.

| Paying Customers | Monthly Revenue |
|---:|---:|
| 10 | $190 |
| 25 | $475 |
| 50 | $950 |
| 100 | $1,900 |

These figures represent gross subscription revenue before hosting, AI usage, payment processing, taxes, and other expenses.

## 7. Profitability Considerations

To maintain healthy unit economics, TokenWise should:

- Keep AI intake requests controlled.
- Validate inputs before calling the AI API.
- Monitor daily API usage.
- Prefer deterministic calculations for cost estimates.
- Avoid unnecessary external API calls.
- Monitor infrastructure costs as usage increases.

Separating AI intake from cost calculation helps avoid using paid AI requests for calculations that can be performed with normal application logic.

## 8. Key Business Metrics

Important metrics to monitor include:

- Monthly recurring revenue.
- Customer acquisition cost.
- Average revenue per paying customer.
- AI API cost per active user.
- Infrastructure cost per customer.
- Customer retention.
- Gross margin.

## 9. Future Financial Planning

Before introducing paid plans, the project should collect actual usage information and test whether customers are willing to pay for the product.

The next step is to understand real operating costs, validate customer demand, and choose pricing that supports sustainable growth.

## 10. Conclusion

TokenWise aims to provide useful AI cost insights without creating unnecessary operating expenses.

Its long-term sustainability will depend on pricing accuracy, controlled AI usage, customer demand, and a clear value proposition.