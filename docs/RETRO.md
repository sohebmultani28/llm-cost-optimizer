# TokenWise — Project Retrospective

## 1. What went well?

The project gave me a good opportunity to work on a complete application rather than focusing only on the frontend. I was able to build the dashboard, create the workload configuration flow, and implement a deterministic cost calculation engine.

One thing that went particularly well was separating AI workload intake from cost calculations. This made the application easier to understand and test. I also successfully deployed the frontend and backend separately.

## 2. What was challenging?

Connecting the frontend to the backend was one of the challenging parts. I faced issues related to API URLs, CORS configuration, and production deployment.

Another challenge was designing cost calculations that could account for different models, token usage, caching, and batch processing. I had to think carefully about how these factors should affect the final estimates.

## 3. What would I do differently?

If I started again, I would spend more time planning the API structure and data flow before implementing the features.

I would also create smaller test cases earlier in development instead of waiting until more of the application was completed. This would make debugging easier.

## 4. What did I learn?

I improved my understanding of React, TypeScript, Express, API integration, and deployment.

I also learned how to use Gemini for structured AI intake, validate responses with Zod, and use Redis for persistent usage tracking.

Most importantly, I learned that AI-generated information and deterministic business calculations should be handled separately when accuracy matters.

## 5. What would I improve next?

There are several areas I would like to improve in the next version:

- Add more automated tests for different cost calculation scenarios.
- Expand the model pricing catalogue with regularly verified pricing information.
- Improve error handling and loading states.
- Add more detailed cost reports and export options.
- Improve the onboarding experience for first-time users.

## Final Reflection

Building TokenWise helped me understand how different parts of a web application work together. It was not just about making a dashboard look good; I also had to consider data validation, calculations, backend reliability, security, and deployment.

The biggest takeaway for me was that a useful product needs both a good user experience and reliable logic behind it.