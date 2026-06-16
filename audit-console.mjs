/**
 * Playwright script to visit each route and capture React hydration
 * warnings / errors from the browser console.
 */
import { chromium } from "playwright";

const BASE = "http://localhost:3000";
const ROUTES = ["/", "/dashboard", "/blog", "/profile"];

// How long to wait after load to let React finish hydrating + flush console
const SETTLE_MS = 4000;

(async () => {
  const browser = await chromium.launch({ headless: false });
  const context = await browser.newContext();

  for (const route of ROUTES) {
    const url = `${BASE}${route}`;
    const page = await context.newPage();

    // Collect every console message
    const messages = [];
    page.on("console", (msg) => {
      messages.push({
        type: msg.type(),   // "warning", "error", "log", etc.
        text: msg.text(),
      });
    });

    // Also capture uncaught page errors
    page.on("pageerror", (err) => {
      messages.push({
        type: "pageerror",
        text: err.message,
      });
    });

    console.log(`\n${"=".repeat(72)}`);
    console.log(`ROUTE: ${route}  (${url})`);
    console.log(`${"=".repeat(72)}`);

    await page.goto(url, { waitUntil: "networkidle" });
    // Give React time to hydrate and flush warnings
    await page.waitForTimeout(SETTLE_MS);

    // Filter for hydration-related messages
    const hydrationMessages = messages.filter((m) => {
      const t = m.text.toLowerCase();
      return (
        t.includes("hydrat") ||
        t.includes("mismatch") ||
        t.includes("did not match") ||
        t.includes("server") ||
        t.includes("expected server html") ||
        t.includes("text content") ||
        t.includes("suppress") ||
        t.includes("an error occurred during hydration") ||
        m.type === "error" ||
        m.type === "warning"
      );
    });

    if (hydrationMessages.length === 0) {
      console.log("  (no warnings or errors)");
    } else {
      for (const msg of hydrationMessages) {
        console.log(`\n  [${msg.type.toUpperCase()}]`);
        // Truncate very long messages for readability but keep enough
        const text = msg.text.length > 1500
          ? msg.text.slice(0, 1500) + "\n    ... (truncated)"
          : msg.text;
        console.log(`    ${text.replace(/\n/g, "\n    ")}`);
      }
    }

    console.log(`\n  Total messages captured: ${messages.length}`);
    console.log(`  Hydration-related: ${hydrationMessages.length}`);

    await page.close();
  }

  await browser.close();
  console.log(`\n${"=".repeat(72)}`);
  console.log("Done. Browser closed.");
})();
