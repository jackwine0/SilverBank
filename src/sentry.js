import * as Sentry from "@sentry/react";

Sentry.init({
  dsn: "https://fadea0d10d0e88c2e3772e37aa76f915@o4509231615442946.ingest.de.sentry.io/4509231647752272",
  integrations: [
    Sentry.browserTracingIntegration(), // 👈 NEW way
    Sentry.replayIntegration(),          // 👈 (Optional) to record sessions like video replay
  ],
  tracesSampleRate: 1.0,   // Record 100% of performance traces (reduce later in production)
  replaysSessionSampleRate: 0.1,  // 10% of sessions
  replaysOnErrorSampleRate: 1.0,   // 100% of sessions when errors happen
  sendDefaultPii: true,
});
