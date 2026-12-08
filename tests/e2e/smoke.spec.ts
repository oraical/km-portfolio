import { expect, test } from "@playwright/test";

const routes = ["/", "/about", "/services", "/projects", "/contact", "/privacy", "/terms", "/projects/dsc-suite"];

for (const route of routes) {
  test(`renders ${route}`, async ({ page }) => {
    const res = await page.goto(route);
    expect(res?.status()).toBe(200);
    await expect(page.locator("h1").first()).toBeAttached();
  });
}

test("unknown route shows custom 404", async ({ page }) => {
  const res = await page.goto("/does-not-exist");
  expect(res?.status()).toBe(404);
  await expect(page.getByRole("heading", { name: "Page not found" })).toBeVisible();
});

test("theme toggle switches the dark class", async ({ page }) => {
  await page.goto("/");
  const html = page.locator("html");
  const before = await html.evaluate((el) => el.classList.contains("dark"));
  await page.getByRole("button", { name: /switch to (dark|light) theme/i }).click();
  expect(await html.evaluate((el) => el.classList.contains("dark"))).toBe(!before);
});

test("project filter narrows the list", async ({ page }) => {
  await page.goto("/projects");
  await page.getByRole("button", { name: "AI" }).click();
  await expect(page.getByRole("heading", { name: "Yoga AI" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "DSC Suite" })).toHaveCount(0);
});

test("contact form shows validation errors", async ({ page }) => {
  await page.goto("/contact");
  await page.getByRole("button", { name: "Send inquiry" }).click();
  await expect(page.getByText("Enter your name")).toBeVisible();
});

test("hero service chip updates the pressed state", async ({ page }) => {
  await page.goto("/");
  const chip = page.getByRole("button", { name: "Data Analytics" });
  await chip.click();
  await expect(chip).toHaveAttribute("aria-pressed", "true");
});

test("mobile menu opens", async ({ page, isMobile }) => {
  test.skip(!isMobile, "mobile only");
  await page.goto("/");
  await page.getByRole("button", { name: "Open menu" }).click();
  await expect(page.getByRole("navigation", { name: "Mobile" })).toBeVisible();
});
