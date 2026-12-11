import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { mkdir } from "node:fs/promises";
const screenshots = process.env.QA_SCREENSHOTS || "qa/screenshots";
test.beforeAll(async () => {
  await mkdir(screenshots, { recursive: true });
});
test("gift customer finds, compares, saves and builds an inquiry", async ({
  page,
}, info) => {
  test.skip(info.project.name !== "desktop");
  await page.goto("./");
  await page.locator('main a[href$=\"/gift/\"]').click();
  await page.getByLabel("بودجه هدیه (تومان)").fill("۲۵۰۰۰۰۰۰");
  await page.getByRole("button", { name: "دیدن پیشنهادها" }).click();
  const offers = page.locator(".product");
  await expect(offers.first()).toBeVisible();
  await page.screenshot({ path: screenshots + "/gift.png", fullPage: true });
  await offers
    .nth(0)
    .getByRole("button", { name: /^مقایسه/ })
    .click();
  await offers
    .nth(1)
    .getByRole("button", { name: /^مقایسه/ })
    .click();
  await offers
    .nth(0)
    .getByRole("button", { name: /^علاقه‌مندی/ })
    .click();
  await page.getByRole("link", { name: "مشاهده مقایسه" }).click();
  await expect(page.locator(".list-item")).toHaveCount(2);
  await page.getByRole("link", { name: "علاقه‌مندی‌ها" }).click();
  await expect(page.locator(".product")).toHaveCount(1);
  await page.locator(".product h3 a").click();
  await page.getByLabel("سایز یا طول دلخواه").fill("۵۲");
  await page
    .locator(".detail-grid")
    .getByRole("button", { name: /^استعلام/ })
    .click();
  await page.getByRole("link", { name: "لیست استعلام" }).click();
  await page.getByLabel("توضیحات انتخاب شما").fill("برای هدیه سالگرد");
  await expect(page.locator("pre")).toContainText("۵۲");
  await expect(page.locator("pre")).toContainText("برای هدیه سالگرد");
});
test("bridal customer assembles and saves a set", async ({ page }, info) => {
  test.skip(info.project.name !== "desktop");
  await page.goto("./bridal-studio/");
  await page.getByLabel("بودجه عروس (تومان)").fill("۸۰۰۰۰۰۰۰");
  await page.getByLabel("سبک دلخواه").selectOption("کلاسیک");
  await page.getByLabel("سرویس", { exact: true }).selectOption({ index: 1 });
  await page
    .getByLabel("حلقه ازدواج", { exact: true })
    .selectOption({ index: 1 });
  await page.getByRole("button", { name: "ذخیره انتخاب‌ها" }).click();
  await page.getByRole("button", { name: "پیش‌نویس مشاوره" }).click();
  await expect(
    page.getByText("درخواست مشاوره آزمایشی", { exact: false }),
  ).toBeVisible();
  await page.screenshot({ path: screenshots + "/bridal.png", fullPage: true });
  await page.goto("./saved/");
  await expect(
    page.getByRole("heading", { name: "ترکیب طلای عروس" }),
  ).toBeVisible();
});
test("budget customer combines localized inputs and the calculator", async ({
  page,
}, info) => {
  test.skip(info.project.name !== "desktop");
  await page.goto("./shop/");
  await page
    .getByRole("searchbox", { name: "جستجوی محصول", exact: true })
    .fill("  گردنبند  ");
  await page.getByLabel("حداکثر بودجه (تومان)").fill("۲۶۰۰۰۰۰۰");
  await page.getByLabel("حداکثر وزن (گرم)").fill("۳");
  await page.getByLabel("مرتب‌سازی").selectOption("cheap");
  await expect(page.locator(".product").first()).toContainText("گردنبند");
  await page.screenshot({ path: screenshots + "/shop.png", fullPage: true });
  await page.getByRole("button", { name: "نگاه سریع" }).first().click();
  await expect(page.getByRole("dialog", { name: "نگاه سریع" })).toBeVisible();
  await page.keyboard.press("Escape");
  await page.locator(".product h3 a").first().click();
  await page.screenshot({ path: screenshots + "/product.png", fullPage: true });
  await page.getByRole("link", { name: "محاسبه قیمت" }).last().click();
  await expect(page.locator(".bill")).toContainText("مجموع تقریبی");
  await page.screenshot({
    path: screenshots + "/calculator.png",
    fullPage: true,
  });
  await page.getByLabel("وزن خالص طلا (گرم)").fill("-1");
  await expect(page.locator("main").getByRole("alert")).toContainText(
    "مقدار ورودی",
  );
});
test("custom name customer changes script, metal and size", async ({
  page,
}, info) => {
  test.skip(info.project.name !== "desktop");
  await page.goto("./name-studio/");
  const name = page.getByLabel("نام فارسی یا انگلیسی");
  await name.fill("آناهیتا");
  await expect(page.locator("foreignObject")).toContainText("آناهیتا");
  await name.fill("Ariana");
  await page.getByLabel("شیوه نوشتار").selectOption("sans");
  await page.getByLabel("رنگ طلا").selectOption("رزگلد");
  await page.getByLabel("اندازه پیش‌نمایش").fill("60");
  await page.getByRole("button", { name: "ذخیره طرح" }).click();
  await expect(page.getByRole("status")).toContainText("ذخیره شد");
  await page.screenshot({
    path: screenshots + "/name-studio.png",
    fullPage: true,
  });
  await page.goto("./saved/");
  await expect(
    page.getByRole("heading", { name: "پلاک Ariana" }),
  ).toBeVisible();
});
test("iPhone WebKit: navigation, filters, zoom, studio, try-on and inquiry", async ({
  page,
}, info) => {
  test.skip(info.project.name !== "iphone-13");
  await page.goto("./");
  await page.getByRole("button", { name: "باز کردن منو" }).click();
  await expect(page.getByRole("dialog", { name: "منوی گالری" })).toBeVisible();
  await page.getByRole("button", { name: "بستن" }).click();
  await page.screenshot({
    path: screenshots + "/iphone-13.png",
    fullPage: false,
  });
  await page.getByRole("link", { name: "ورود به گالری" }).click();
  await page.getByLabel("دسته‌بندی").selectOption("rings");
  await page.locator(".product h3 a").first().click();
  await page.getByRole("button", { name: "بزرگ‌نمایی تصویر" }).click();
  await page.getByRole("button", { name: "افزایش بزرگ‌نمایی" }).click();
  await expect(page.locator(".lightbox img")).toHaveClass("zoomed");
  await page.getByRole("button", { name: "بستن", exact: true }).click();
  await page
    .locator(".detail-grid")
    .getByRole("button", { name: /^استعلام/ })
    .click();
  await page.getByRole("link", { name: "لیست استعلام" }).click();
  await expect(page.locator("pre")).toContainText("انگشتر");
  await page.goto("./studio/");
  await page.evaluate(() => document.fonts.ready);
  await page.getByRole("button", { name: "فعال‌سازی سه‌بعدی" }).tap();
  await expect
    .poll(
      async () =>
        (await page.locator(".studio-preview canvas").count()) > 0 ||
        (await page
          .getByText("پیش‌نمایش تصویری فعال است.", { exact: false })
          .count()) > 0,
    )
    .toBeTruthy();
  const canvas = page.locator(".studio-preview canvas");
  if (await canvas.count()) {
    const bounds = await canvas.boundingBox();
    if (bounds) {
      await page.mouse.move(bounds.x + 50, bounds.y + 60);
      await page.mouse.down();
      await page.mouse.move(bounds.x + 100, bounds.y + 80, { steps: 5 });
      await page.mouse.up();
    }
  }
  await page.goto("./try-on/");
  await page.getByLabel("زیورآلات").selectOption("2");
  await expect(
    page.getByRole("button", { name: "دریافت تصویر" }),
  ).toBeVisible();
});
test("slow network, CPU throttling, and unavailable WebGL retain entry points", async ({
  page,
  context,
}, info) => {
  test.skip(info.project.name !== "desktop");
  const cdp = await context.newCDPSession(page);
  await cdp.send("Network.emulateNetworkConditions", {
    offline: false,
    latency: 220,
    downloadThroughput: 65000,
    uploadThroughput: 30000,
  });
  await cdp.send("Emulation.setCPUThrottlingRate", { rate: 4 });
  await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (
      this: HTMLCanvasElement,
      type: string,
      ...args: unknown[]
    ) {
      if (type.startsWith("webgl")) return null;
      return Reflect.apply(original, this, [type, ...args]);
    } as typeof original;
  });
  await page.goto("./", { waitUntil: "domcontentloaded" });
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(page.getByRole("link", { name: "ورود به گالری" })).toBeVisible();
  await page.goto("./studio/");
  await page.evaluate(() => document.fonts.ready);
  await page.getByRole("button", { name: "فعال‌سازی سه‌بعدی" }).click();
  await expect(page.getByRole("status")).toContainText(
    "پیش‌نمایش تصویری فعال است",
  );
});
test("hurried visitor finds the gallery, shop, budget and phone", async ({
  page,
}, info) => {
  test.skip(info.project.name !== "desktop");
  await page.goto("./");
  await expect(page.getByText("گالری طلا و جواهر گندم · شاهرود")).toBeVisible();
  await expect(page.getByRole("link", { name: "ورود به گالری" })).toBeVisible();
  await expect(page.locator('a[href^="tel:"]').first()).toBeAttached();
  await page.getByRole("link", { name: /طلا با بودجه شما/ }).click();
  await page.getByLabel("حداکثر بودجه (تومان)").fill("۲۰۰۰۰۰۰۰");
  await expect(page.locator(".product").first()).toBeVisible();
});
test("owner review: concept labels and contact; desktop and mobile layout", async ({
  page,
}, info) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto("./");
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({
    path: screenshots + "/home-" + info.project.name + ".png",
    fullPage: true,
  });
  for (const width of info.project.name === "desktop"
    ? [320, 360, 375, 390, 414, 430, 768, 1024, 1440, 1920]
    : [390]) {
    await page.setViewportSize({ width, height: 900 });
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(width);
  }
  await page.getByRole("link", { name: "ورود به گالری" }).click();
  await expect(page.locator(".product").first()).toContainText(
    "محصول مفهومی دمو",
  );
  const tops = await page
    .locator(".product")
    .evaluateAll((cards) =>
      cards.slice(0, 4).map((n) => n.getBoundingClientRect()),
    );
  if (info.project.name === "desktop")
    expect(new Set(tops.map((n) => n.height)).size).toBe(1);
  await page.goto("./contact/");
  await expect(
    page.getByText("شاهرود، بازار سرپوشیده، ابتدای بازار، پلاک ۳").first(),
  ).toBeVisible();
  expect(errors).toEqual([]);
});
test("interaction and accessibility smoke checks", async ({ page }, info) => {
  test.skip(info.project.name !== "desktop");
  await page.goto("./");
  for (let i = 0; i < 3; i++) {
    await page.getByRole("button", { name: "باز کردن منو" }).click();
    await page.keyboard.press("Escape");
  }
  await page.getByRole("button", { name: "جستجوی محصولات" }).click();
  await page.getByRole("searchbox").fill("دستبند");
  await expect(
    page.getByRole("dialog").getByRole("link", { name: "دستبند آوینا" }),
  ).toBeVisible();
  await page.keyboard.press("Escape");
  expect(
    (
      await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
        .analyze()
    ).violations.map((v) => v.id),
  ).toEqual([]);
  await page.goto("./studio/");
  await page.evaluate(() => document.fonts.ready);
  await page.getByRole("button", { name: "فعال‌سازی سه‌بعدی" }).click();
  await expect(page.locator(".studio-preview canvas")).toBeVisible({
    timeout: 20000,
  });
  await page.getByLabel("رنگ فلز").selectOption("2");
  await page.getByLabel("نورپردازی").selectOption("gallery");
  await page.getByRole("button", { name: "بازنشانی نما" }).click();
  await expect(page.locator(".studio-preview canvas")).toBeVisible();
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await page.screenshot({
    path: screenshots + "/studio.png",
    fullPage: true,
    animations: "disabled",
  });
  await page.goto("./try-on/");
  await page.getByLabel("زیورآلات").selectOption("1");
  await page.getByLabel("تصویر شخصی").setInputFiles("public/images/try-1.webp");
  await page.getByLabel("اندازه", { exact: true }).fill("40");
  await page.screenshot({ path: screenshots + "/try-on.png", fullPage: true });
});
test("bug hunt: compare capacity, empty search, stored-state failure, history, and malformed upload", async ({
  page,
  context,
}, info) => {
  test.skip(info.project.name !== "desktop");
  await page.goto("./shop/");
  for (let i = 0; i < 5; i++)
    await page
      .locator(".product")
      .nth(i)
      .getByRole("button", { name: /^مقایسه/ })
      .click();
  await expect(
    page.getByText("حداکثر چهار محصول برای مقایسه انتخاب کنید.").last(),
  ).toBeVisible();
  await page.goto("./compare/");
  await expect(page.locator(".list-item")).toHaveCount(4);
  await page.goBack();
  await page
    .getByRole("searchbox", { name: "جستجوی محصول", exact: true })
    .fill("بدون نتیجه ۱۲۳");
  await expect(
    page
      .getByRole("status", { name: "" })
      .filter({ hasText: "محصولی با این انتخاب‌ها" }),
  ).toBeVisible();
  await page.goto("./try-on/");
  await page
    .getByLabel("تصویر شخصی")
    .setInputFiles({
      name: "invalid.html",
      mimeType: "text/html",
      buffer: Buffer.from("bad"),
    });
  await expect(page.locator("main").getByRole("alert")).toContainText(
    "۱۰ مگابایت",
  );
  const isolated = await context.newPage();
  await isolated.addInitScript(() => {
    Object.defineProperty(window, "localStorage", {
      get() {
        throw new Error("test storage denied");
      },
    });
  });
  await isolated.goto("./wishlist/");
  await expect(
    isolated.getByText("هنوز انتخابی ذخیره نشده است."),
  ).toBeVisible();
});
