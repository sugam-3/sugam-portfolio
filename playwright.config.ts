import { defineConfig, devices } from "@playwright/test";

const port = 3100;
const baseURL = `http://localhost:${port}`;

// To see the server's output when something goes wrong, run:
//   set E2E_SERVER_LOGS=1
const showServerLogs = Boolean(process.env.E2E_SERVER_LOGS);

export default defineConfig({
  testDir: "./e2e",
  timeout: 30_000,
  expect: { timeout: 7_000 },

  // One test at a time: they share one site.
  workers: 1,
  retries: 0,
  forbidOnly: Boolean(process.env.CI),

  reporter: [["list"], ["html", { open: "never" }]],

  use: {
    baseURL,
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
  },

  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],

  // Playwright starts the site itself: a PRODUCTION build, on its own port.
  webServer: {
    command: `npm run build && npm run start -- -p ${port}`,
    url: baseURL,
    timeout: 300_000, // building can take a few minutes
    reuseExistingServer: false,
    stdout: showServerLogs ? "pipe" : "ignore",
    stderr: showServerLogs ? "pipe" : "ignore",
    env: {
      SITE_URL: baseURL,
      NEXT_TELEMETRY_DISABLED: "1",

      // EMAIL SAFETY. "log" prints contact messages instead of emailing them.
      // The SMTP values below override anything in your .env file and point at
      // a port nothing listens on, so even if "log" mode ever stopped working,
      // no real email could be sent: the test would fail instead.
      CONTACT_DELIVERY_MODE: "log",
      SMTP_HOST: "127.0.0.1",
      SMTP_PORT: "1",
      SMTP_USER: "e2e",
      SMTP_PASSWORD: "e2e",
      EMAIL_FROM: "E2E Test <e2e@example.com>",
      CONTACT_NOTIFY_TO: "e2e@example.com",
    },
  },
});