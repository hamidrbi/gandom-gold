import { defineConfig, devices } from "@playwright/test";
import { existsSync } from "node:fs";
const path = "C:/Program Files/Google/Chrome/Application/chrome.exe";
export default defineConfig({
  testDir: "tests",
  testMatch: "**/*.spec.ts",
  workers: 2,
  timeout: 60000,
  use: {
    baseURL: (process.env.QA_SITE || "http://127.0.0.1:3177").replace(
      /\/?$/,
      "/",
    ),
    trace: "retain-on-failure",
    reducedMotion: "reduce",
    actionTimeout: 12000,
  },
  projects: [
    {
      name: "desktop",
      use: {
        ...devices["Desktop Chrome"],
        viewport: { width: 1440, height: 960 },
        launchOptions: {
          executablePath: existsSync(path) ? path : undefined,
          args: ["--enable-webgl", "--enable-unsafe-swiftshader"],
        },
      },
    },
    { name: "iphone-13", use: { ...devices["iPhone 13"] } },
  ],
});
