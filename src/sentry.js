import * as Sentry from "@sentry/react";

Sentry.init({
  dsn: import.meta.env.VITE_SENTRY_DSN,
  integrations: [
    Sentry.browserTracingIntegration(), // 👈 NEW way
    Sentry.replayIntegration(),          // 👈 (Optional) to record sessions like video replay
  ],
  tracesSampleRate: 1.0,   // Record 100% of performance traces (reduce later in production)
  replaysSessionSampleRate: 0.1,  // 10% of sessions
  replaysOnErrorSampleRate: 1.0,   // 100% of sessions when errors happen
  sendDefaultPii: true,
});
