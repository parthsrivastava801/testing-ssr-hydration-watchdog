/**
 * Playwright script – dump EVERY console message per route.
 * Also fetch the raw HTML to compare server vs client content.
 */
import { chromium } from "playwright";

const BASE = "http://localhost:3000";
const ROUTES = ["/", "/dashboard", "/blog", "/profile"];
const SETTLE_MS = 5000;

(async () => {
  const browser = await chromium.launch({ headless: false });
  const context = await browser.newContext();

  for (const route of ROUTES) {
    const url = `${BASE}${route}`;
    const page = await context.newPage();

    // Collect EVERY console message
    const messages = [];
    page.on("console", (msg) => {
      messages.push({ type: msg.type(), text: msg.text() });
    });
    page.on("pageerror", (err) => {
      messages.push({ type: "pageerror", text: err.message });
    });

    console.log(`\n${"=".repeat(72)}`);
    console.log(`ROUTE: ${route}`);
    console.log(`${"=".repeat(72)}`);

    // First: fetch raw server HTML
    const resp = await fetch(url);
    const html = await resp.text();
    // Extract just the body text-ish content
    const bodyMatch = html.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
    console.log(`\n  --- Server HTML snippet (body) ---`);
    if (bodyMatch) {
      // Just show relevant text nodes
      const stripped = bodyMatch[1]
        .replace(/<script[\s\S]*?<\/script>/gi, "")
        .replace(/<[^>]+>/g, " ")
        .replace(/\s+/g, " ")
        .trim();
      console.log(`  ${stripped.slice(0, 500)}`);
    }

    // Now load in browser
    await page.goto(url, { waitUntil: "networkidle" });
    await page.waitForTimeout(SETTLE_MS);

    // Get client-side text content
    const clientText = await page.evaluate(() => document.body?.innerText || "");
    console.log(`\n  --- Client text ---`);
    console.log(`  ${clientText.replace(/\n/g, " | ").slice(0, 500)}`);

    console.log(`\n  --- ALL console messages (${messages.length}) ---`);
    if (messages.length === 0) {
      console.log("  (none)");
    }
    for (const msg of messages) {
      const preview = msg.text.length > 600
        ? msg.text.slice(0, 600) + " ...(truncated)"
        : msg.text;
      console.log(`  [${msg.type.toUpperCase()}] ${preview.replace(/\n/g, "\n    ")}`);
    }

    await page.close();
  }

  await browser.close();
  console.log(`\n${"=".repeat(72)}`);
  console.log("Done.");
})();
