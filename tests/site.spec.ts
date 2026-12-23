import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const studies = ["aegis-cloud", "relay-telemetry", "gatehouse-mcp"];
const pages = [
  "/", "/projects", "/skills", "/experience", "/education", "/contact", "/resume",
  "/blog", "/blog/safe-agent-retries", "/blog/missing-audit-events", "/blog/cloud-spend-investigations",
  ...studies.map(slug => "/projects/" + slug), "/projects/eazy-route",
  "/projects/healthcare-automation-system", "/projects/face-recognition-attendance-system",
  "/projects/customer-churn-prediction-system"
];

for (const width of [320, 390, 768, 1280]) {
  test("Layouts at " + width + "px", async ({ page }) => {
    test.setTimeout(90000);
    await page.setViewportSize({ width, height: 850 });
    const errors: string[] = [];
    page.on("pageerror", e => errors.push(e.message));
    for (const url of pages) {
      const response = await page.goto(url);
      expect(response?.status(), url).toBe(200);
      await expect(page.locator("main h1")).toHaveCount(1);
      await page.evaluate(() => document.fonts.ready);
      expect(await page.evaluate(() => document.documentElement.scrollWidth), url).toBeLessThanOrEqual(width);
    }
    expect(errors).toEqual([]);
  });
}

for (const url of pages) {
  test("Accessibility " + url, async ({ page }) => {
    await page.goto(url);
    const audit = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();
    const issues = audit.violations.map(v => [v.id, v.nodes.map(n => n.target.join(" ")).slice(0, 4)]);
    expect(issues).toEqual([]);
  });
}

test("Recruiter actions and project simulations", async ({ page, context }) => {
  await page.goto("/");
  await expect(page.locator("main a[download]")).toHaveAttribute("href", "/resume.pdf");
  await page.getByRole("radio", { name: "Schedule a call" }).check();
  await expect(page.getByText("Update allowed")).toBeVisible();
  await page.getByRole("button", { name: "Resume worker" }).press("Enter");
  await expect(page.getByText("Caught up", { exact: true })).toBeVisible();
  await page.getByRole("button", { name: "Approve $125" }).click();
  await page.getByRole("button", { name: "Retry credit" }).click();
  await expect(page.getByText("No second credit")).toHaveCount(1);
  await page.goto("/experience");
  await page.locator("#projacs summary").press("Enter");
  await expect(page.locator("#projacs details ul")).toBeVisible();
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/contact");
  const href = await page.locator('a[href^="mailto:"]').first().getAttribute("href");
  await page.getByRole("button", { name: "Copy email" }).click();
  await expect(page.getByText("Email address copied.")).toBeVisible();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(href?.slice(7));
});

test("Case study controls and single résumé", async ({ page }) => {
  for (const slug of studies) {
    await page.goto("/projects/" + slug);
    const controls = page.locator("#architecture input");
    await controls.first().press("ArrowRight");
    await expect(controls.nth(1)).toBeChecked();
    await expect(page.locator("#" + slug + "-stage-1-detail")).toBeVisible();
    await expect(page.locator("video track[kind=captions]")).toHaveCount(1);
  }
  await page.goto("/projects/eazy-route");
  await expect(page.locator("main video, main #architecture, main #walkthrough, main img")).toHaveCount(0);
  await page.goto("/resume");
  await expect(page.locator("main iframe")).toHaveAttribute("src", "/resume.pdf");
  await expect(page.locator("main [download]")).toHaveAttribute("href", "/resume.pdf");
});

test("Article filters, RSS and mobile menu", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 780 });
  await page.goto("/blog");
  const filters = page.getByRole("group", { name: "Filter articles by topic" }).getByRole("button");
  await filters.nth(1).click();
  await expect(page.locator("main li h2")).toHaveCount(1);
  await filters.first().click();
  await expect(page.locator("main li h2")).toHaveCount(3);
  await expect(page.getByText(/RSS feed/)).toHaveAttribute("href", "/blog/feed.xml");
  await page.getByRole("button", { name: "Menu" }).press("Enter");
  await expect(page.locator("#primary-navigation")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.locator("#primary-navigation")).toBeHidden();
});

test("Featured case studies connect the summary, quality evidence and trade-offs", async ({ page }) => {
  for (const slug of studies) {
    await page.goto("/projects/" + slug);
    await expect(page.locator("main header dt")).toHaveText(["The problem", "What I built", "Test result"]);
    await expect(page.locator("#results dd a")).toHaveCount(3);
    await expect(page.locator("#results time").first()).toBeVisible();
    await expect(page.locator("#decisions details")).toHaveCount(2);
    await page.locator("#decisions summary").last().press("Enter");
    await expect(page.locator("#decisions details").last().getByRole("link")).toHaveAttribute("href",
      new RegExp("^https://github.com/dhyeysanghvi15/" + slug + "/blob/"));
    await expect(page.locator("main #investigation")).toHaveCount(slug === "aegis-cloud" ? 1 : 0);
  }
});

for (const width of [360, 1280]) {
  test("Investigate both cases and replay at " + width + "px", async ({ page }) => {
    await page.setViewportSize({ width, height: 830 });
    await page.goto("/");
    await page.getByRole("link", { name: "Investigate alerts" }).click();
    await expect(page).toHaveURL(/projects\/aegis-cloud#investigation$/);
    const panel = page.locator("#investigation");
    const press = (name: string) => panel.getByRole("button", { name }).press("Enter");
    await expect(panel.getByRole("status")).toContainText("0 of 2 resolved");
    await press("Compare timelines");
    await expect(panel.locator("ol")).toHaveCount(2);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    await press("Return to response");
    for (const wrong of ["Reverse the capacity change", "Report a confirmed intrusion"]) {
      await press(wrong);
      await expect(panel.getByText("Review the evidence")).toBeVisible();
      await expect(panel.locator("h3[tabindex]")).toBeFocused();
      await press("Try again");
      await expect(panel.getByRole("heading", { name: "What would you do first?" })).toBeFocused();
    }
    await press("Reconstruct the audit trail");
    await expect(panel.getByRole("status")).toContainText("1 of 2 resolved");
    await press("Review Harbor Archive");
    await expect(panel.getByRole("radio").last()).toBeFocused();
    for (const wrong of ["Monitor the next bill", "Report a confirmed download"]) {
      await press(wrong);
      await expect(panel.getByText("Review the evidence")).toBeVisible();
      await expect(panel.locator("h3[tabindex]")).toBeFocused();
      await press("Try again");
      await expect(panel.getByRole("heading", { name: "What would you do first?" })).toBeFocused();
    }
    await press("Restrict the external reader");
    await expect(panel.getByRole("status")).toContainText("2 of 2 resolved");
    await press("Replay investigation");
    await expect(panel.getByRole("status")).toContainText("0 of 2 resolved");
    await expect(panel.getByRole("radio").first()).toBeChecked();
    await expect(panel.getByRole("radio").first()).toBeFocused();
  });
}
