import { test, expect } from "@playwright/test";

test("personal try-on image stays within the browser", async ({ page }) => {
  const transfers: string[] = [];
  let active = false;
  page.on("request", (request) => {
    if (!active) return;
    if (/^https?:/.test(request.url()))
      transfers.push(request.method() + " " + request.url());
  });
  await page.goto("./try-on/", { waitUntil: "networkidle" });
  const canvas = page.locator("canvas");
  const frame = () =>
    canvas.evaluate((el: HTMLCanvasElement) => el.toDataURL());
  await expect(canvas).toBeVisible();
  const before = await frame();
  await expect(page.getByLabel("تصویر شخصی")).toBeEnabled();
  active = true;
  await page.getByLabel("تصویر شخصی").setInputFiles("public/images/try-1.webp");
  await expect.poll(async () => (await frame()) !== before).toBe(true);
  const event = page.waitForEvent("download");
  await page.getByRole("button", { name: "دریافت تصویر" }).click();
  expect((await event).suggestedFilename()).toBe("gandom-try-on.png");
  expect(transfers).toEqual([]);
  expect(await page.evaluate(() => JSON.stringify(localStorage))).not.toContain(
    "data:image",
  );
});

test("all six conceptual WebGL models render independently", async ({
  page,
}, testInfo) => {
  test.skip(testInfo.project.name !== "desktop");
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("./studio/");
  await page.getByRole("button", { name: "فعال‌سازی سه‌بعدی" }).click();
  const holder = page.locator(".studio-preview");
  const model = page.getByLabel("مدل مفهومی");
  const captures = new Set<string>();
  for (const id of [
    "band",
    "emerald",
    "wedding",
    "bracelet",
    "necklace",
    "plate",
  ]) {
    await model.selectOption(id);
    await expect(holder.locator("canvas")).toBeVisible();
    await expect(
      page.getByRole("button", { name: "نمای تصویری سبک" }),
    ).toBeVisible();
    await expect
      .poll(async () => {
        const screenshot = (await holder.screenshot()).toString("base64");
        if (captures.has(screenshot)) return false;
        captures.add(screenshot);
        return true;
      })
      .toBe(true);
  }
  expect(captures.size).toBe(6);
  expect(errors).toEqual([]);
});
