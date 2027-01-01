import { defineConfig, devices } from "@playwright/test";
const executablePath = process.env.PW_CHROME;
export default defineConfig({
  testDir: "e2e",
  timeout: 45_000,
  use: { baseURL: "http://localhost:3100", launchOptions: executablePath ? { executablePath } : {} },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"] } },
    { name: "phone", use: { ...devices["Pixel 7"] } },
  ],
  webServer: { command: "npm run start -- -p 3100", url: "http://localhost:3100", env: { CIVITAS_SESSION_SECRET: "e2e" }, reuseExistingServer: false },
});
