import { defineConfig } from "@playwright/test";

const baseURL = "http://127.0.0.1:3107";

export default defineConfig({
  testDir: "./tests",
  testMatch: "**/*.spec.ts",
  workers: 1,
  use: {
    baseURL,
    reducedMotion: "reduce",
    launchOptions: { executablePath: process.env.CHROMIUM_PATH || undefined }
  },
  webServer: {
    command: "npm start -- --hostname 127.0.0.1 --port 3107",
    url: baseURL,
    reuseExistingServer: false
  }
});
