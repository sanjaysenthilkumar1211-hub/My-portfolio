import { expect, test } from "@playwright/test";

const ALL_ROUTES = [
  "/",
  "/about",
  "/skills",
  "/experience",
  "/work",
  "/work/dai-2-0",
  "/work/cyber-threat-platform",
  "/work/edgefusionnet",
  "/work/automation-apps",
  "/education",
  "/ventures",
  "/contact",
  "/resume",
] as const;

test.describe("Portfolio functional, responsive, 3D, AI, and security checks", () => {
  test("all 13 routes resolve with 200, unique titles, canonical links, and zero page errors", async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));

    const seenTitles = new Set<string>();

    for (const route of ALL_ROUTES) {
      const response = await page.goto(route, { waitUntil: "domcontentloaded" });
      expect(response?.status(), `Route ${route} should return 200`).toBe(200);

      const title = await page.title();
      expect(title.length).toBeGreaterThan(5);
      seenTitles.add(title);

      const canonical = await page
        .locator('link[rel="canonical"]')
        .getAttribute("href");
      expect(canonical).toBeTruthy();

      await expect(page.locator("main#main-content")).toBeVisible();
    }

    expect(seenTitles.size).toBe(ALL_ROUTES.length);
    expect(errors).toEqual([]);
  });

  test("unknown route returns 404 and renders custom NotFound view", async ({
    page,
  }) => {
    const response = await page.goto("/non-existent-portfolio-page", {
      waitUntil: "domcontentloaded",
    });
    expect(response?.status()).toBe(404);
    await expect(
      page.getByRole("heading", { name: "This page does not exist." })
    ).toBeVisible();
  });

  test("header navigation, active state, and browser history work", async ({
    page,
  }) => {
    await page.goto("/");
    await page.getByRole("navigation", { name: "Primary navigation" }).getByRole("link", { name: "Work" }).click();
    await expect(page).toHaveURL(/\/work$/);
    await expect(
      page.getByRole("navigation", { name: "Primary navigation" }).getByRole("link", { name: "Work" })
    ).toHaveAttribute("aria-current", "page");

    await page.goBack();
    await expect(page).toHaveURL(/\/$/);
    await page.goForward();
    await expect(page).toHaveURL(/\/work$/);
  });

  test("mobile navigation drawer opens and closes on 375x812", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/");

    const toggle = page.getByRole("button", { name: "Open navigation menu" });
    await toggle.click();
    await expect(page.locator("#mobile-navigation-drawer")).toBeVisible();

    await page.keyboard.press("Escape");
    await expect(page.locator("#mobile-navigation-drawer")).toBeHidden();
  });

  test("project filters and case-study pagination work on /work", async ({ page }) => {
    await page.goto("/work");
    const cards = page.locator("main article");
    await expect(cards).toHaveCount(4);

    await page
      .getByRole("group", { name: "Filter projects by category" })
      .getByRole("button", { name: "Cybersecurity" })
      .click();
    await expect(cards).toHaveCount(1);

    await page
      .getByRole("group", { name: "Filter projects by category" })
      .getByRole("button", { name: "All" })
      .click();
    await expect(cards).toHaveCount(4);

    await page.getByRole("link", { name: /DAI 2\.0/i }).first().click();
    await expect(page).toHaveURL(/\/work\/dai-2-0$/);
    await expect(
      page.getByText("Conceptual project visualization — not a product screenshot.")
    ).toBeVisible();
  });

  test("skill constellation and accessible skill tabs work on /skills", async ({
    page,
  }) => {
    await page.goto("/skills");

    const constellation = page.getByRole("group", {
      name: "Interactive skill category constellation",
    });
    await constellation.getByRole("button", { name: /Marketing/i }).click();
    await expect(page.getByText("Google Analytics").first()).toBeVisible();

    const tablist = page.getByRole("tablist", { name: "Skill categories" });
    await tablist.getByRole("tab", { name: /Data and Automation/i }).click();
    await expect(
      page.getByRole("tabpanel").getByText("UiPath Studio")
    ).toBeVisible();
  });

  test("command palette opens with Ctrl+K, filters, navigates, and restores focus on Escape", async ({
    page,
  }) => {
    await page.goto("/");
    const searchBtn = page.getByRole("button", {
      name: "Open quick navigation command palette",
    });
    await searchBtn.focus();

    await page.keyboard.press("Control+k");
    const dialog = page.getByRole("dialog", {
      name: "Quick navigation command palette",
    });
    await expect(dialog).toBeVisible();

    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    await expect(searchBtn).toBeFocused();

    await page.keyboard.press("Control+k");
    await dialog.getByLabel("Search portfolio destinations").fill("EdgeFusionNet");
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(/\/work\/edgefusionnet$/);
  });

  test("hero renders interactive 3D-perspective avatar that responds to pointer movement", async ({
    page,
  }) => {
    await page.goto("/");
    const avatarCard = page.getByTestId("interactive-hero-avatar");
    const avatarImg = page.locator('img[alt*="avatar portrait of Sanjay S."]');
    await expect(avatarCard).toBeVisible();
    await expect(avatarImg).toBeVisible();

    const loaded = await avatarImg.evaluate(
      (img: HTMLImageElement) => img.complete && img.naturalWidth > 0
    );
    expect(loaded).toBe(true);

    await page.mouse.move(1350, 200);
    await page.waitForTimeout(250);
    const transformRight = await avatarCard.evaluate(
      (el) => getComputedStyle(el).transform
    );

    await page.mouse.move(100, 650);
    await page.waitForTimeout(250);
    const transformLeft = await avatarCard.evaluate(
      (el) => getComputedStyle(el).transform
    );

    expect(transformRight).not.toBe("none");
    expect(transformRight).not.toBe(transformLeft);
  });

  test("SANJAY AI Navigator opens, validates empty prompt, and handles unconfigured state honestly", async ({
    page,
  }) => {
    await page.goto("/");
    await page
      .getByRole("button", { name: "Open SANJAY AI — Portfolio Navigator" })
      .click();

    const aiDialog = page.getByRole("dialog", {
      name: "SANJAY AI — Portfolio Navigator",
    });
    await expect(aiDialog).toBeVisible();

    await aiDialog.getByRole("button", { name: "Send message" }).click();
    await expect(aiDialog.getByRole("alert")).toContainText("Please enter a question");

    await aiDialog.getByRole("button", { name: "Tell me about DAI 2.0" }).click();
    await expect(
      aiDialog.getByRole("link", { name: /DAI 2\.0/i })
    ).toBeVisible();

    await aiDialog.getByRole("button", { name: "Reset conversation" }).click();
    await expect(aiDialog.getByText("Suggested Questions")).toBeVisible();
  });

  test("contact form validates inputs and provides honest mailto fallback when unconfigured", async ({
    page,
  }) => {
    await page.goto("/contact");

    await page.getByRole("button", { name: "Send Message" }).click();
    await expect(
      page.getByText("Please enter your name (at least 2 characters).")
    ).toBeVisible();

    await page.getByLabel("Name").fill("Playwright Verifier");
    await page.getByLabel("Email").fill("verifier@example.com");
    await page.getByLabel("Subject (Optional)").fill("QA Check");
    await page
      .getByLabel("Message")
      .fill("Automated verification message checking honest fallback status.");
    await page.getByRole("button", { name: "Send Message" }).click();

    await expect(
      page.getByRole("link", { name: "Open Pre-Filled Email Draft" })
    ).toBeVisible();
  });

  test("resume page reflects honest pending state and SEO/API guardrails hold", async ({
    page,
    request,
  }) => {
    await page.goto("/resume");
    await expect(page.getByText("Resume PDF pending upload")).toBeVisible();

    const sitemapRes = await request.get("/sitemap.xml");
    expect(sitemapRes.status()).toBe(200);
    const sitemapText = await sitemapRes.text();
    expect(sitemapText).toContain("/work/dai-2-0");

    const robotsRes = await request.get("/robots.txt");
    expect(robotsRes.status()).toBe(200);

    const oversizedContact = await request.post("/api/contact", {
      headers: { "Content-Type": "application/json", "x-forwarded-for": "10.1.1.1" },
      data: { name: "A", email: "a@b.co", message: "x".repeat(9000) },
    });
    expect(oversizedContact.status()).toBe(413);

    const oversizedNav = await request.post("/api/navigator", {
      headers: { "Content-Type": "application/json", "x-forwarded-for": "10.1.1.2" },
      data: { messages: [{ role: "user", content: "x".repeat(17000) }] },
    });
    expect(oversizedNav.status()).toBe(413);
  });

  test("zero horizontal overflow across desktop, laptop, tablet, and narrow mobile widths", async ({
    page,
  }) => {
    const viewports = [
      { width: 1440, height: 900 },
      { width: 1366, height: 768 },
      { width: 768, height: 1024 },
      { width: 375, height: 812 },
      { width: 320, height: 568 },
    ];

    for (const vp of viewports) {
      await page.setViewportSize(vp);
      for (const route of ["/", "/work", "/skills", "/contact", "/resume"]) {
        await page.goto(route, { waitUntil: "domcontentloaded" });
        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth > window.innerWidth
        );
        expect(overflow, `Overflow on ${route} at ${vp.width}x${vp.height}`).toBe(false);
      }
    }
  });

  test("theme toggle switches light and dark modes across pages and persists after reload", async ({
    page,
  }) => {
    await page.goto("/");

    const toggle = page.locator('[data-testid="theme-toggle"]').first();
    await expect(toggle).toBeVisible();

    const initialHasDark = await page.evaluate(() =>
      document.documentElement.classList.contains("dark")
    );
    expect(initialHasDark).toBe(false);

    const lightBg = await page.evaluate(
      () => getComputedStyle(document.body).backgroundColor
    );
    expect(lightBg).toBe("rgb(244, 245, 247)");

    await toggle.click();
    await expect
      .poll(() =>
        page.evaluate(() => document.documentElement.classList.contains("dark"))
      )
      .toBe(true);

    await expect
      .poll(() =>
        page.evaluate(() => getComputedStyle(document.body).backgroundColor)
      )
      .toBe("rgb(11, 17, 32)");

    await page.goto("/work");
    const workHasDark = await page.evaluate(() =>
      document.documentElement.classList.contains("dark")
    );
    expect(workHasDark).toBe(true);

    await page.reload();
    const reloadedHasDark = await page.evaluate(() =>
      document.documentElement.classList.contains("dark")
    );
    expect(reloadedHasDark).toBe(true);

    await page.locator('[data-testid="theme-toggle"]').first().click();
    await expect
      .poll(() =>
        page.evaluate(() => document.documentElement.classList.contains("dark"))
      )
      .toBe(false);
  });
});

