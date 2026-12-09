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

  test("hero renders SANJAY ORBIT 3D scene with fallback, pointer motion, and reduced-motion support", async ({
    page,
    browser,
  }) => {
    await page.goto("/");
    const orbit = page.getByTestId("avatar-orbit-experience");
    const fallbackImg = page
      .getByTestId("avatar-orbit-fallback")
      .locator('img[src*="sanjay-avatar-orbit-fallback"]');

    await expect(orbit).toBeVisible();
    await expect(fallbackImg).toBeAttached();
    await expect(orbit.locator("canvas")).toBeVisible({ timeout: 12000 });
    await expect(orbit).toHaveAttribute("data-orbit-active", "true");

    const shotIdle = await orbit.screenshot();
    await page.mouse.move(1350, 220);
    await page.waitForTimeout(450);
    const shotPointer = await orbit.screenshot();
    expect(Buffer.compare(shotIdle, shotPointer)).not.toBe(0);

    // Reduced-motion context must skip WebGL and show the static fallback image cleanly
    const rmCtx = await browser.newContext({
      viewport: { width: 1440, height: 900 },
      reducedMotion: "reduce",
    });
    const rmPage = await rmCtx.newPage();
    await rmPage.goto("/");
    const rmOrbit = rmPage.getByTestId("avatar-orbit-experience");
    await expect(rmOrbit).toHaveAttribute("data-orbit-reduced-motion", "true");
    await expect(rmOrbit).toHaveAttribute("data-orbit-fallback", "true");
    await expect(rmOrbit.locator("canvas")).toHaveCount(0);
    await expect(rmPage.getByTestId("avatar-orbit-fallback")).toBeVisible();
    const rmHeadlineOpacity = await rmPage
      .locator("main h1")
      .evaluate((el) => Number.parseFloat(getComputedStyle(el).opacity));
    expect(rmHeadlineOpacity).toBe(1);
    const rmFallbackOpacity = await rmPage
      .getByTestId("avatar-orbit-fallback")
      .evaluate((el) => {
        let cur: HTMLElement | null = el as HTMLElement;
        while (cur) {
          if (Number.parseFloat(getComputedStyle(cur).opacity) < 0.99) return 0;
          cur = cur.parentElement;
        }
        return 1;
      });
    expect(rmFallbackOpacity).toBe(1);
    await rmCtx.close();

    // Simulated WebGL unavailability must fall back cleanly with zero blank area
    const noGlCtx = await browser.newContext({
      viewport: { width: 1440, height: 900 },
    });
    const noGlPage = await noGlCtx.newPage();
    await noGlPage.addInitScript(() => {
      const origGetContext = HTMLCanvasElement.prototype.getContext;
      HTMLCanvasElement.prototype.getContext = function (
        this: HTMLCanvasElement,
        type: string,
        ...args: unknown[]
      ) {
        if (type === "webgl" || type === "webgl2" || type === "experimental-webgl") {
          return null;
        }
        return origGetContext.apply(this, [type, ...args] as never);
      } as typeof origGetContext;
    });
    await noGlPage.goto("/");
    const noGlOrbit = noGlPage.getByTestId("avatar-orbit-experience");
    await expect(noGlOrbit).toHaveAttribute("data-orbit-fallback", "true");
    await expect(noGlOrbit.locator("canvas")).toHaveCount(0);
    await expect(noGlPage.getByTestId("avatar-orbit-fallback")).toBeVisible();
    await noGlCtx.close();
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

