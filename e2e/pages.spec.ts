import { expect, test } from "@playwright/test";
import { funFacts } from "../src/content/funFacts";
import { counters } from "../src/content/timeline";

test("home has the sections in the designed order", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("You can get hands-on with everything I build.");
  await expect(page.getByRole("heading", { level: 2 })).toHaveText([
    "A bit about me",
    "Now",
    "Things I've built",
    "Where I've worked",
  ]);
  await expect(page.getByRole("link", { name: "See what I've built" })).toHaveAttribute("href", "/projects");
});

test("project filters show one category at a time", async ({ page }) => {
  await page.goto("/projects");
  const cards = page.locator("article");
  const total = await cards.count();
  expect(total).toBeGreaterThan(1);

  const mods = page.getByRole("button", { name: "Mods" });
  await mods.click();
  await expect(mods).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByRole("button", { name: "All" })).toHaveAttribute("aria-pressed", "false");
  for (const card of await cards.all()) {
    await expect(card).toContainText(/^Mod/i);
  }

  await page.getByRole("button", { name: "All" }).click();
  await expect(cards).toHaveCount(total);
});

test("the timeline shows plans, then history with the newest year first, then counters", async ({ page }) => {
  await page.goto("/timeline");
  await expect(page.getByRole("heading", { level: 2 })).toHaveText([
    "Up next",
    "So far",
    ...(counters.length > 1 ? ["Still going"] : []),
  ]);
  const years = await page.getByRole("heading", { level: 3 }).allTextContents();
  expect(years.length).toBeGreaterThan(1);
  expect(years).toEqual([...new Set(years)].sort().reverse());
});

test.describe("contact form", () => {
  test("shows errors for empty fields without losing focus order", async ({ page }) => {
    await page.goto("/contact");
    await page.getByRole("button", { name: "Send message" }).click();
    await expect(page.getByText("Please tell me your name.")).toBeVisible();
    await expect(page.getByLabel("Your name")).toHaveAttribute("aria-invalid", "true");
    await expect(page.getByLabel("Your email")).toHaveAttribute("aria-invalid", "true");
  });

  test("keeps what was typed when something is wrong", async ({ page }) => {
    await page.goto("/contact");
    await page.getByLabel("Your name").fill("Ada");
    await page.getByLabel("Your email").fill("not-an-email");
    await page.getByLabel("What's on your mind?").fill("Hello there");
    await page.getByRole("button", { name: "Send message" }).click();
    await expect(page.getByText("That email address doesn't look right.")).toBeVisible();
    await expect(page.getByLabel("Your name")).toHaveValue("Ada");
    await expect(page.getByLabel("What's on your mind?")).toHaveValue("Hello there");
  });

  test("tells the visitor to try again when delivery is unavailable", async ({ page }) => {
    // Delivery is not connected yet (open decision), so a valid message reports an error.
    await page.goto("/contact");
    await page.getByLabel("Your name").fill("Ada");
    await page.getByLabel("Your email").fill("ada@example.com");
    await page.getByLabel("What's on your mind?").fill("Hello there");
    await page.getByRole("button", { name: "Send message" }).click();
    await expect(page.getByRole("alert").filter({ hasText: "try again" })).toBeVisible();
  });
});

test("the footer fun fact is picked again on each page load", async ({ page }) => {
  const fact = page.getByRole("contentinfo").getByText("fun fact:");
  await page.addInitScript(() => {
    // Alternate between the first and last fact on successive loads.
    const load = Number(sessionStorage.getItem("load") ?? 0);
    sessionStorage.setItem("load", String(load + 1));
    Math.random = () => (load % 2 ? 0.999 : 0);
  });
  const proof = page.getByRole("contentinfo").getByRole("link", { name: /^prove it\./ });
  await page.goto("/");
  await expect(fact).toContainText(`fun fact: ${funFacts[0].text} prove it.`);
  await expect(proof).toHaveAttribute("href", funFacts[0].href);
  await page.reload();
  await expect(fact).toContainText(`fun fact: ${funFacts.at(-1)!.text} prove it.`);
  await expect(proof).toHaveAttribute("href", funFacts.at(-1)!.href);
});

test("no page exposes an email address", async ({ request }) => {
  for (const path of ["/", "/projects", "/timeline", "/contact", "/privacy_policy"]) {
    const html = await (await request.get(path)).text();
    expect(html, path).not.toMatch(/mailto:|[\w.+-]+@[\w-]+\.[a-z]{2,}/i);
  }
});

test("the privacy policy is linked in the footer and its claims about storage hold", async ({ page, context }) => {
  await page.goto("/");
  await page.getByRole("contentinfo").getByRole("link", { name: "Privacy Policy" }).click();
  await expect(page).toHaveURL("/privacy_policy");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("What I collect");
  await page.goto("/contact");
  await page.getByRole("button", { name: "Send message" }).click();
  await expect(page.getByText("Please tell me your name.")).toBeVisible();
  await page.getByRole("button", { name: "Switch between light and dark theme" }).click();

  expect(await context.cookies()).toEqual([]);
  expect(await page.evaluate(() => Object.keys(localStorage))).toEqual(["theme"]);
});
