import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("the Learn tab is in the main menu and opens the learning center", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("navigation", { name: "Main navigation" }).getByRole("link", { name: "Learn" }).click();
  await expect(page).toHaveURL(/\/learn$/);
  await expect(page.locator("h1")).toContainText("See how your home’s electricity works");
  await expect(page.getByRole("navigation", { name: "Learn topics" }).getByRole("link")).toHaveCount(7);
});

test("overloading the kitchen circuit trips its breaker, and it resets once the load is reduced", async ({ page }) => {
  await page.goto("/learn");
  const status = page.locator(".lc-status");
  await page.getByRole("button", { name: /Plug in: Kettle/ }).click();
  await expect(page.locator(".lc-meter-value strong")).toHaveText("12.5 A");
  await page.getByRole("button", { name: /Plug in: Microwave/ }).click();
  await expect(page.locator(".lc-meter-value strong")).toHaveText("21.7 A");
  await expect(status).toContainText("Overloaded");
  await expect(status).toContainText("kitchen breaker tripped", { timeout: 4000 });
  await expect(page.locator(".lc-meter-value strong")).toHaveText("0.0 A");
  // Resetting while still overloaded trips it again.
  await page.getByRole("button", { name: "Reset kitchen breaker" }).click();
  await expect(status).toContainText("tripped again", { timeout: 4000 });
  await page.getByRole("button", { name: /Plug in: Microwave/ }).click();
  await page.getByRole("button", { name: "Reset kitchen breaker" }).click();
  await expect(status).toContainText("Breaker reset");
  await expect(page.locator(".lc-meter-value strong")).toHaveText("12.5 A");
  await page.waitForTimeout(1800);
  await expect(page.getByRole("button", { name: "Reset kitchen breaker" })).toHaveCount(0);
});

test("the light switch, main breaker and GFCI change what is powered", async ({ page }) => {
  await page.goto("/learn");
  const light = page.getByRole("button", { name: "Flip the light switch" });
  await expect(light).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator(".lc-bulb")).toHaveClass(/is-lit/);
  await light.click();
  await expect(light).toHaveAttribute("aria-pressed", "false");
  await expect(page.locator(".lc-bulb")).not.toHaveClass(/is-lit/);
  await light.click();
  await page.getByRole("button", { name: "Flip the main breaker" }).click();
  await expect(page.locator(".lc-status")).toContainText("meter side is still live");
  await expect(page.locator(".lc-bulb")).not.toHaveClass(/is-lit/);
  await page.getByRole("button", { name: "Flip the main breaker" }).click();
  await page.getByRole("button", { name: /Plug in: Toaster/ }).click();
  await expect(page.locator(".lc-meter-value strong")).toHaveText("7.5 A");
  await page.getByRole("button", { name: "Press TEST on the GFCI" }).click();
  await expect(page.locator(".lc-status")).toContainText("GFCI tripped");
  await expect(page.locator(".lc-meter-value strong")).toHaveText("0.0 A");
  await page.getByRole("button", { name: "Press RESET on the GFCI" }).click();
  await expect(page.locator(".lc-meter-value strong")).toHaveText("7.5 A");
  // Choosing a part in the list explains it.
  await page.getByRole("button", { name: /^Grounding/ }).click();
  await expect(page.getByRole("button", { name: /^Grounding/ })).toContainText("safe path");
});

test("the calculators add up loads, convert watts to amps and estimate cost", async ({ page }) => {
  await page.goto("/learn");
  const trip = page.locator("#trip");
  await expect(trip.locator(".lc-verdict")).toContainText("Pick what’s plugged in");
  await trip.getByRole("button", { name: /^Space heater/ }).click();
  await trip.getByRole("button", { name: /^Hair dryer/ }).click();
  await expect(trip.locator(".lc-big strong")).toHaveText("25.0 A");
  await expect(trip.locator(".lc-verdict")).toContainText("More than the breaker allows");
  await trip.getByRole("button", { name: "Remove one: Hair dryer" }).click();
  await expect(trip.locator(".lc-big strong")).toHaveText("12.5 A");
  await expect(trip.locator(".lc-verdict")).toContainText("Close to the limit");
  await trip.getByText("20 A", { exact: true }).click();
  await expect(trip.locator(".lc-verdict")).toContainText("Comfortably within");

  const ohms = page.locator("#ohms");
  await expect(ohms.locator(".lc-big strong")).toHaveText("12.5 A");
  await ohms.getByText("240 V", { exact: true }).click();
  await expect(ohms.locator(".lc-big strong")).toHaveText("6.3 A");
  await ohms.getByRole("button", { name: "Increase Appliance watts" }).click();
  await expect(ohms.locator(".lc-big strong")).toHaveText("6.7 A");

  const cost = page.locator("#cost");
  await expect(cost.locator(".lc-big strong")).toHaveText("$57.60");
  await cost.getByRole("button", { name: "Increase Hours a day" }).click();
  await expect(cost.locator(".lc-big strong")).toHaveText("$64.80");
  await cost.getByLabel("Your rate, cents per kWh", { exact: true }).fill("40");
  await expect(cost.locator(".lc-big strong")).toHaveText("$81.00");
  await cost.getByRole("button", { name: "TV", exact: true }).click();
  await expect(cost.getByLabel("Watts", { exact: true })).toHaveValue("100");
});

test("the seven-step journey works with buttons and arrow keys, and parts can be searched", async ({ page }) => {
  await page.goto("/learn");
  const journey = page.locator("#journey");
  await journey.getByRole("button", { name: "Next" }).click();
  await journey.getByRole("button", { name: "Next" }).click();
  await expect(journey.locator(".lc-step-count")).toHaveText("Step 3 of 7");
  await expect(journey.getByRole("tab", { selected: true })).toContainText("Substation");
  await journey.getByRole("tab", { selected: true }).press("ArrowLeft");
  await expect(journey.getByRole("tab", { selected: true })).toContainText("Transmission lines");
  await expect(journey.getByRole("tab", { selected: true })).toBeFocused();
  await journey.getByRole("tab", { selected: true }).press("End");
  await expect(journey.locator(".lc-step-panel h3")).toHaveText("Outlets and lights");

  const gear = page.locator("#gear");
  await expect(gear.locator(".lc-count")).toHaveText("12 parts");
  await gear.getByPlaceholder("Find a part").fill("gfci");
  await expect(gear.locator(".lc-count")).toHaveText("1 part");
  await expect(gear.locator(".lc-gear-card:visible")).toHaveCount(1);
  await gear.locator(".lc-gear-card:visible summary").click();
  await expect(gear.locator(".lc-gear-card:visible")).toContainText("Where you’ll find it");
  await gear.getByPlaceholder("Find a part").fill("zzzz");
  await expect(gear).toContainText("No parts match");
});

test("moving current stops for reduced motion, the page passes an accessibility scan, and it fits a phone", async ({ browser }) => {
  const context = await browser.newContext({ reducedMotion: "reduce", viewport: { width: 390, height: 844 } });
  const page = await context.newPage();
  await page.goto("/learn");
  const animation = await page.locator(".lc-flow.is-live").first().evaluate((el) => getComputedStyle(el).animationName);
  expect(animation).toBe("none");
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBe(0);
  const result = await new AxeBuilder({ page }).include(".lc").withTags(["wcag2a", "wcag2aa"]).analyze();
  expect(result.violations.map((v) => `${v.id}: ${v.nodes.length}`)).toEqual([]);
  await context.close();
});

test("the Spanish Learn page is translated and fully interactive", async ({ page }) => {
  await page.goto("/es/learn");
  await expect(page.locator("html")).toHaveAttribute("lang", "es");
  await expect(page.locator("h1")).toContainText("Vea cómo funciona la electricidad");
  await page.getByRole("button", { name: /Conectar: Hervidor/ }).click();
  await page.getByRole("button", { name: /Conectar: Microondas/ }).click();
  await expect(page.locator(".lc-status")).toContainText("Se disparó el breaker", { timeout: 4000 });
  await expect(page.locator("#cost .lc-big strong")).toHaveText("$57.60");
  await expect(page.getByRole("navigation", { name: "Navegación principal" }).getByRole("link", { name: "Aprenda" })).toHaveAttribute("href", "/es/learn");
});

test("3D journey loads and follows the steps, with a fallback when WebGL is missing", async ({ page }) => {
  await page.goto("/learn");
  const journey = page.locator("#journey");
  await journey.scrollIntoViewIfNeeded();
  const stage = journey.locator(".lc-3d");
  await expect(stage).toHaveClass(/is-(ready|failed)/, { timeout: 20000 });
  await expect(stage.locator(".lc-3d-chip")).toContainText("Generation");
  await journey.getByRole("button", { name: "Next" }).click();
  await expect(stage.locator(".lc-3d-chip")).toContainText("Transmission lines");
  await expect(stage.getByRole("img", { name: /^3D view of the power grid.*: Transmission lines$/ })).toBeVisible();
  if (await stage.evaluate((el) => el.classList.contains("is-ready"))) {
    await expect(stage.locator("canvas")).toHaveCount(1);
    const pause = stage.getByRole("button", { name: "Pause the moving energy" });
    await pause.click();
    await expect(stage.getByRole("button", { name: "Show the moving energy" })).toHaveAttribute("aria-pressed", "true");
  } else {
    await expect(stage.locator(".lc-3d-fallback svg")).toBeVisible();
  }
});
