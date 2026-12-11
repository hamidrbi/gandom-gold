import { chromium } from "playwright";
import { existsSync } from "node:fs";
const chrome = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const base = process.env.QA_SITE || "http://127.0.0.1:3179/gandom-gold/";
const browser = await chromium.launch({ executablePath: existsSync(chrome) ? chrome : undefined });
try {
  const page = await browser.newPage({ reducedMotion: "reduce" });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("response", (response) => {
    if (response.status() >= 400) errors.push(response.status() + " " + response.url());
  });
  await page.goto(base);
  await page.getByRole("link", { name: "ورود به گالری" }).click();
  await page.locator(".product h3 a").first().click();
  await page.reload();
  const heading = await page.locator("h1").innerText();
  const image = await page.locator(".detail-photo img").evaluate((img) => img.complete && img.naturalWidth > 0);
  console.log(JSON.stringify({ url: page.url(), heading, image, errors }, null, 2));
  process.exitCode = errors.length || !image || !page.url().startsWith(base) ? 1 : 0;
} finally {
  await browser.close();
}