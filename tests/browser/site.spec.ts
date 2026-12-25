import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { services, listedServices, articles } from "../../config/content";
import { publishedAreas } from "../../config/areas";
const routes = [
  "/",
  "/services",
  ...services.map((s) => "/services/" + s.slug),
  "/service-areas",
  ...publishedAreas.map((a) => "/service-areas/" + a.slug),
  "/about",
  "/contact",
  "/faq",
  "/projects",
  "/blog",
  ...articles.map((a) => "/blog/" + a.slug),
  "/request-service",
  "/privacy",
  "/terms",
];
for (const width of [320, 375, 390, 430, 768, 1024, 1440])
  test(`layout fits ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    for (const path of [
      "/",
      "/services",
      "/request-service",
      "/contact",
      "/admin",
    ]) {
      await page.goto(path);
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= window.innerWidth + 1,
        ),
      ).toBe(true);
      await expect(page.locator("main")).toBeVisible();
    }
    if (width === 390) {
      await page.goto("/");
      await page.screenshot({
        path: "../../work/mobile-home.png",
        fullPage: true,
      });
    }
  });
test("public routes, links, metadata and images", async ({ page, request }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  const links = new Set<string>();
  for (const path of routes) {
    const response = await page.goto(path);
    expect(response?.status(), path).toBe(200);
    await expect(page.locator("h1"), path).toHaveCount(1);
    await expect(page.locator("link[rel=canonical]"), path).toHaveAttribute(
      "href",
      `https://www.pacificplainselectric.com${path === "/" ? "" : path}`,
    );
    for (const href of await page
      .locator('a[href^="/"]')
      .evaluateAll((a) => a.map((x) => x.getAttribute("href")!)))
      links.add(href.split("?")[0]);
    const broken = await page.locator("img").evaluateAll((imgs) =>
      imgs
        .map((x) => x as HTMLImageElement)
        .filter(
          (x) => x.loading !== "lazy" && (!x.complete || x.naturalWidth === 0),
        )
        .map((x) => x.src),
    );
    expect(broken).toEqual([]);
  }
  for (const href of links) {
    const r = await request.get(href);
    expect(r.status(), href).toBeLessThan(400);
  }
  expect(errors).toEqual([]);
});
for (const theme of ["light", "dark"])
  test(`accessible ${theme} homepage and form`, async ({ page }) => {
    await page.addInitScript(
      (t) => localStorage.setItem("ppe-theme", t),
      theme,
    );
    for (const path of ["/", "/request-service", "/admin"]) {
      await page.goto(path);
      const results = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
        .analyze();
      expect(
        results.violations.map((v) => ({
          id: v.id,
          impact: v.impact,
          nodes: v.nodes.map((n) => n.target),
        })),
      ).toEqual([]);
    }
  });
test("theme persists and mobile navigation works", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const initial = await page.locator("html").getAttribute("data-theme");
  const lights = page.getByRole("switch", { name: "Light mode" });
  // The switch reads "on" exactly when the light theme is showing.
  await expect(lights).toHaveAttribute("aria-checked", String(initial !== "dark"));
  await lights.click();
  const flipped = initial === "dark" ? "light" : "dark";
  await expect(page.locator("html")).toHaveAttribute("data-theme", flipped);
  await expect(lights).toHaveAttribute("aria-checked", String(flipped === "light"));
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", flipped);
  await expect(lights).toHaveAttribute("aria-checked", String(flipped === "light"));
  await page.getByRole("button", { name: "Open navigation" }).click();
  await page
    .getByRole("navigation", { name: "Main navigation" })
    .getByRole("link", { name: "Services", exact: true })
    .click();
  await expect(page).toHaveURL(/\/services$/);
  await expect(
    page.getByRole("button", { name: "Open navigation" }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Open navigation" }).click();
  await page
    .getByRole("navigation", { name: "Main navigation" })
    .getByRole("link", { name: "About", exact: true })
    .focus();
  await page.keyboard.press("Escape");
  await expect(
    page.getByRole("button", { name: "Open navigation" }),
  ).toBeFocused();
});
test("service links carry the selected service into the request", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.getByRole("button", { name: "Open navigation" }).click();
  await page
    .getByRole("navigation", { name: "Main navigation" })
    .getByRole("link", { name: "Services", exact: true })
    .click();
  await page
    .getByText("Explore all electrical services", { exact: true })
    .click();
  const serviceLinks = await page
    .locator('.service-card a[href^="/request-service"]')
    .evaluateAll((links) => links.map((link) => link.getAttribute("href")!));
  expect(serviceLinks).toHaveLength(listedServices.length);
  for (const [i, href] of serviceLinks.entries()) {
    await page.goto("/services");
    await page
      .getByText("Explore all electrical services", { exact: true })
      .click();
    await page
      .locator('.service-card a[href^="/request-service"]')
      .nth(i)
      .click();
    await expect(page.locator("#service")).toHaveValue(
      new URL(href, "http://localhost").searchParams.get("service")!,
    );
  }
  await page.goto("/contact");
  await expect(page.locator('main a[href="tel:+18056267761"]')).toBeVisible();
  await expect(
    page.locator('main a[href="mailto:nick@pacificplainselectric.com"]'),
  ).toBeVisible();
  await expect(page.locator('a[href="tel:+12096269313"]')).toHaveCount(0);
});
async function fillInquiry(
  page: import("@playwright/test").Page,
  location = "92869",
) {
  await page.locator("#contactMethod").selectOption("phone");
  await page.locator("#firstName").fill("Test");
  await page.locator("#lastName").fill("Customer");
  await page.locator("#phone").fill("8055550100");
  await page.locator("#location").fill(location);
  await page.locator("input[type=checkbox]").first().check();
}
for (const service of [
  "electrical-repair",
  "ev-charger-installation",
  "other",
]) {
  test(`home to acknowledged ${service} inquiry`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");
    await page
      .locator(`.service-choices a[href$="service=${service}"]`)
      .click();
    await expect(page.locator("#service")).toHaveValue(service);
    await fillInquiry(page);
    await page
      .locator("#description")
      .fill("Two kitchen outlets stopped working.");
    let submitted: Record<string, unknown> = {};
    await page.route("**/api/service-requests", async (route) => {
      submitted = route.request().postDataJSON();
      await route.fulfill({
        status: 201,
        json: {
          status: "received",
          reference: "7498110c-65d8-4cb5-9153-a9f071f3d70a",
        },
      });
    });
    await page.getByRole("button", { name: "Send My Request" }).click();
    await expect(
      page.getByRole("heading", { name: "Your request has been received" }),
    ).toBeFocused();
    expect(submitted.service).toBe(service);
    expect(submitted.smsConsent).toBe(false);
    expect(submitted.email).toBe("");
    expect(submitted.address).toBe("");
    expect(submitted.transactionalConsent).toBe(true);
  });
}
test("failure preserves input; retry uses the identical request", async ({
  page,
}) => {
  await page.goto("/request-service");
  await fillInquiry(page);
  const payloads: unknown[] = [];
  await page.route("**/api/service-requests", async (route) => {
    payloads.push(route.request().postDataJSON());
    await route.fulfill(
      payloads.length === 1
        ? {
            status: 503,
            json: { error: "Please retry or call (805) 626-7761." },
          }
        : {
            status: 201,
            json: {
              status: "received",
              reference: "7498110c-65d8-4cb5-9153-a9f071f3d70a",
            },
          },
    );
  });
  await page.getByRole("button", { name: "Send My Request" }).click();
  await expect(page.locator("main").getByRole("alert")).toContainText(
    "(805) 626-7761",
  );
  await expect(page.locator("#firstName")).toHaveValue("Test");
  await expect(page.locator("#lastName")).toHaveValue("Customer");
  await page.getByRole("button", { name: "Retry My Request" }).click();
  await expect(
    page.getByRole("heading", { name: "Your request has been received" }),
  ).toBeVisible();
  expect(payloads[0]).toEqual(payloads[1]);
});
test("malformed success never produces a false acknowledgment", async ({
  page,
}) => {
  await page.goto("/request-service");
  await fillInquiry(page);
  await page.route("**/api/service-requests", (route) =>
    route.fulfill({ status: 200, json: {} }),
  );
  await page.getByRole("button", { name: "Send My Request" }).click();
  await expect(page.locator("main").getByRole("alert")).toContainText(
    "couldn’t confirm",
  );
  await expect(
    page.getByRole("heading", { name: "Your request has been received" }),
  ).toHaveCount(0);
});
test("county ZIP checks, border ZIP and unknown ZIP never block inquiry", async ({
  page,
}) => {
  await page.goto("/request-service");
  for (const zip of ["92869", "92801", "92618", "92660", "92899"]) {
    await page.locator("#location").fill(zip);
    await expect(page.locator("#coverage-note")).toContainText("coverage area");
  }
  await page.locator("#location").fill("90631");
  await expect(page.locator("#coverage-note")).toContainText(
    "part of our service area",
  );
  await page.locator("#location").fill("10001");
  await expect(page.locator("#coverage-note")).toContainText(
    "still send a request",
  );
  await expect(
    page.getByRole("button", { name: "Send My Request" }),
  ).toBeEnabled();
});
test("diagnostic policy, example, mobile actions and guide are preserved", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 740 });
  await page.goto("/");
  await expect(page.locator(".credit-example")).toContainText("$320");
  await expect(page.locator(".credit-example")).toContainText("$500 total");
  await expect(
    page.locator(".mobile-action-bar").getByRole("link", { name: "Call", exact: true }),
  ).toHaveAttribute("href", "tel:+18056267761");
  await expect(page.locator(".mobile-action-bar").getByRole("link", { name: "Text", exact: true })).toHaveAttribute("href", "sms:+18056267761");
  await page
    .locator(".mobile-action-bar")
    .getByRole("link", { name: "Request Service" })
    .click();
  await expect(page).toHaveURL(/request-service/);
  for (const path of [
    "/",
    "/services",
    "/services/troubleshooting",
    "/faq",
    "/terms",
    "/request-service",
    "/service-areas/anaheim",
  ]) {
    await page.goto(path);
    await expect(page.locator("main")).toContainText(
      "qualifying approved follow-up repairs related to the original diagnostic visit",
    );
    await expect(page.locator("main")).not.toContainText(
      "not automatically credited",
    );
  }
  await page.goto("/blog");
  await expect(page.locator("#power-story-title")).toBeVisible();
});
test("private routes and unsafe submissions fail closed", async ({
  request,
  baseURL,
  page,
}) => {
  for (const path of [
    "/admin/dashboard",
    "/admin/settings/scheduling",
    "/admin/service-requests",
  ]) {
    await page.goto(path);
    await expect(
      page.getByRole("heading", { name: "Welcome back." }),
    ).toBeVisible();
  }
  const response = await request.post("/api/service-requests", { data: {} });
  expect(response.status()).toBe(403);
  const invalid = await request.post("/api/service-requests", {
    headers: { origin: new URL(baseURL!).origin },
    data: {},
  });
  expect(invalid.status()).toBe(400);
  const privatePage = await request.get("/appointment/guess");
  expect(privatePage.headers()["x-robots-tag"]).toContain("noindex");
  const map = await request.get("/sitemap.xml");
  const mapText = await map.text();
  expect(mapText).not.toContain("/admin");
  expect(mapText).toContain("/service-areas/anaheim");
  expect(mapText).not.toContain("/service-areas/nipomo");
  const llms = await request.get("/llms.txt");
  expect(llms.status()).toBe(200);
  expect(await llms.text()).toContain(
    "electrical contractor serving Orange County, California",
  );
  expect(await (await request.get("/llms.txt")).text()).toContain("402 South Earlham Street, Orange, CA 92869");
  const robot = await request.get("/robots.txt");
  expect(await robot.text()).toContain("/appointment/");
  const home = await request.get("/");
  expect(home.headers()["content-security-policy"]).toContain(
    "frame-ancestors 'none'",
  );
});

test("mobile contact layout and footer disclosures stay compact", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 740 });
  await page.goto("/");
  const buttons = page.locator(".primary-actions").first().locator("a");
  const call = await buttons.nth(1).boundingBox();
  const text = await buttons.nth(2).boundingBox();
  expect(call!.y).toBe(text!.y);
  const areas = page.locator(".footer-mobile-links").filter({ hasText: "Service areas" });
  await expect(areas.locator("a").first()).not.toBeVisible();
  await areas.locator("summary").click();
  await expect(areas.locator("a").first()).toBeVisible();
  await page.goto("/request-service");
  await expect(page.locator(".request-aside")).not.toBeVisible();
  await expect(page.locator(".mobile-action-bar a")).toHaveCount(2);
  await expect(page.getByRole("button", {name: "Send My Request"})).toBeVisible();
});
test("analytics records call, text and request taps and failed submissions without personal details", async ({
  page,
}) => {
  // Stand in for gtag so events are captured without loading Google's script.
  await page.addInitScript(() => {
    const w = window as unknown as { events: unknown[][]; gtag: (...a: unknown[]) => void };
    w.events = [];
    w.gtag = (...a) => w.events.push(a);
  });
  const events = () =>
    page.evaluate(() => (window as unknown as { events: unknown[][] }).events.filter((e) => e[0] === "event"));
  await page.goto("/contact");
  // Stop tel:/sms: navigation in the test browser; the capture-phase listener still runs.
  await page.evaluate(() => document.addEventListener("click", (e) => e.preventDefault()));
  await page.locator('header a[href^="tel:"]').first().click();
  await page.locator('main a[href^="sms:"]').first().click();
  await page.locator('main a[href$="/request-service"]').first().click();
  expect(await events()).toEqual([
    ["event", "call_click", { link_location: "header" }],
    ["event", "text_click", { link_location: "page" }],
    ["event", "request_form_open", { link_location: "page" }],
  ]);
  await page.goto("/request-service");
  await fillInquiry(page);
  await page.route("**/api/service-requests", (route) =>
    route.fulfill({ status: 429, json: { error: "Please call us for help." } }),
  );
  await page.getByRole("button", { name: "Send My Request" }).click();
  await expect(page.locator("main").getByRole("alert")).toBeVisible();
  expect(await events()).toEqual([["event", "request_failed", { reason: "rate_limited" }]]);
  // Google's script never loads without a measurement ID.
  expect(
    await page.evaluate(() => [...document.scripts].some((s) => s.src.includes("googletagmanager"))),
  ).toBe(false);
});
test("the light switch plays a short click that doesn't clip", async ({ page }) => {
  // Render the click offline instead of out of the speakers, then measure it.
  await page.addInitScript(() => {
    const w = window as unknown as { contexts: OfflineAudioContext[]; AudioContext: unknown };
    w.contexts = [];
    w.AudioContext = function () {
      const ctx = new OfflineAudioContext(1, 8820, 44100);
      w.contexts.push(ctx);
      return ctx;
    };
  });
  await page.goto("/");
  await page.getByRole("switch", { name: "Light mode" }).click();
  const sound = await page.evaluate(async () => {
    const ctx = (window as unknown as { contexts: OfflineAudioContext[] }).contexts[0];
    const data = (await ctx.startRendering()).getChannelData(0);
    let peak = 0;
    let last = 0;
    data.forEach((v, i) => {
      peak = Math.max(peak, Math.abs(v));
      if (Math.abs(v) > 0.005) last = i;
    });
    return { peak, ms: (last / 44100) * 1000 };
  });
  expect(sound.peak).toBeGreaterThan(0.05);
  expect(sound.peak).toBeLessThan(1);
  expect(sound.ms).toBeLessThan(80);
});

test("the light switch paddle pivots only when flipped, by mouse or keyboard", async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("ppe-theme", "light"));
  await page.goto("/");
  const lights = page.getByRole("switch", { name: "Light mode" });
  const box = await lights.boundingBox();
  expect(box!.width).toBeGreaterThanOrEqual(44);
  expect(box!.height).toBeGreaterThanOrEqual(44);
  // Nothing moves on load.
  expect(await lights.evaluate((n) => n.getAnimations({ subtree: true }).length)).toBe(0);
  // Keyboard: focus shows a visible ring; Space flips it and the paddle pivots.
  await lights.evaluate((n) => {
    (window as unknown as { pivots: string[] }).pivots = [];
    n.addEventListener("animationstart", (e) => (window as unknown as { pivots: string[] }).pivots.push((e as AnimationEvent).animationName));
  });
  await lights.focus();
  await page.keyboard.press("Space");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await expect(lights).toHaveAttribute("aria-checked", "false");
  expect(await lights.evaluate((n) => getComputedStyle(n).outlineStyle)).not.toBe("none");
  await expect.poll(() => page.evaluate(() => (window as unknown as { pivots: string[] }).pivots.slice().sort())).toEqual(["ls-off-arrive", "ls-on-leave"]);
  // The page colours fade briefly, then the helper class is gone.
  await expect(page.locator("html")).not.toHaveClass(/theme-fade/);
  await page.keyboard.press("Enter");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await expect(lights).toHaveAttribute("aria-checked", "true");
  // Reduced motion: the theme still changes, with no pivot and no fade.
  await page.emulateMedia({ reducedMotion: "reduce" });
  await lights.click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  expect(await page.locator("html").getAttribute("class")).not.toContain("theme-fade");
  expect(await lights.evaluate((n) => n.getAnimations({ subtree: true }).length)).toBe(0);
});

test("text consent is marked required and enforced when Text message is the contact method", async ({ page }) => {
  await page.goto("/request-service");
  const method = page.locator("#contactMethod");
  const sms = page.locator("label.checkbox").nth(1);
  await method.selectOption("text");
  await expect(sms).toContainText("*");
  expect(await sms.locator("input").evaluate((n: HTMLInputElement) => n.required)).toBe(true);
  expect(await sms.locator("input").evaluate((n: HTMLInputElement) => n.checkValidity())).toBe(false);
  await sms.locator("input").check();
  expect(await sms.locator("input").evaluate((n: HTMLInputElement) => n.checkValidity())).toBe(true);
  await method.selectOption("phone");
  await expect(sms).not.toContainText("*");
  expect(await sms.locator("input").evaluate((n: HTMLInputElement) => n.required)).toBe(false);
});

test("every new page starts at the top, without a smooth scroll back up", async ({ page }) => {
  for (const [from, link] of [["/", 'footer a[href="/about"]'], ["/", 'a[href^="/request-service?service="]'], ["/services", 'footer a[href="/faq"]'], ["/es", 'footer a[href="/es/faq"]']]) {
    await page.goto(from);
    const target = page.locator(link + ":visible").first();
    await target.scrollIntoViewIfNeeded();
    await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(200);
    await target.click();
    await page.waitForURL((u) => u.pathname !== from);
    await page.waitForTimeout(100);
    expect(await page.evaluate(() => scrollY), `${from} → ${page.url()}`).toBe(0);
  }
});

test("the business address and Orange County service area are shown", async ({ page }) => {
  await page.goto("/contact");
  await expect(page.locator("main address")).toContainText("402 South Earlham Street");
  await expect(page.locator("main address")).toContainText("Orange, CA 92869");
  await expect(page.locator("footer address")).toContainText("402 South Earlham Street, Orange, CA 92869");
  await expect(page.locator('[data-county="orange"]')).toHaveCount(1);
  await page.goto("/service-areas");
  await expect(page.locator("main")).toContainText("Orange County");
  await expect(page.locator("main")).not.toContainText("San Luis Obispo");
  await expect(page.locator('main a[href="/service-areas/huntington-beach"]').first()).toBeVisible();
  await page.goto("/es/contact");
  await expect(page.locator("main address")).toContainText("Orange, CA 92869");
});
