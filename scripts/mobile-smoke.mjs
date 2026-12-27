import { createRequire } from "node:module";
import { spawn, spawnSync } from "node:child_process";
import { setTimeout as delay } from "node:timers/promises";

const require = createRequire(import.meta.url);
let chromium;
try {
  ({ chromium } = require("playwright"));
} catch {
  throw new Error("Install Playwright to run the mobile smoke test: pnpm add -D playwright");
}

const port = Number(process.env.PORT || 3237);
const origin = `http://127.0.0.1:${port}`;
const routes = ["/", "/work", "/about", "/work/blinky", "/work/voicenotes", "/work/fermas", "/work/theblackbox", "/work/simide", "/work/cev", "/work/fermas-vscode", "/work/raintrace", "/work/blechat", "/work/smart-attendance"];
const viewports = [
  { name: "small phone", width: 320, height: 568, touch: true },
  { name: "phone", width: 390, height: 844, touch: true },
  { name: "landscape", width: 844, height: 390, touch: true },
  { name: "tablet", width: 768, height: 1024, touch: true },
  { name: "touch laptop", width: 1280, height: 800, touch: true },
  { name: "desktop", width: 1440, height: 900, touch: false },
];

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

async function swipe(page, start, end) {
  const session = await page.context().newCDPSession(page);
  try {
    await session.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [start] });
    for (let i = 1; i <= 16; i++) {
      const point = { x: start.x + (end.x - start.x) * i / 16, y: start.y + (end.y - start.y) * i / 16 };
      await session.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [point] });
      await delay(12);
    }
    await session.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
    await delay(350);
  } finally {
    await session.detach();
  }
}

async function waitForServer(child) {
  for (let i = 0; i < 60; i++) {
    if (child.exitCode !== null) throw new Error(`Portfolio server exited with ${child.exitCode}`);
    try {
      const response = await fetch(origin);
      if (response.ok) return;
    } catch { /* Server has not started yet. */ }
    await delay(250);
  }
  throw new Error(`Portfolio server did not become ready at ${origin}`);
}

async function checkLayouts(browser) {
  for (const view of viewports) {
    const context = await browser.newContext({ viewport: { width: view.width, height: view.height }, isMobile: view.touch, hasTouch: view.touch, deviceScaleFactor: 1 });
    try {
      for (const route of routes) {
        const page = await context.newPage();
        const errors = [];
        page.on("pageerror", error => errors.push(error.message));
        const response = await page.goto(origin + route, { waitUntil: "networkidle" });
        assert(response.status() === 200, `${view.name} ${route}: HTTP ${response.status()}`);
        if (view.touch) {
          const widths = await page.evaluate(() => ({ client: document.documentElement.clientWidth, scroll: document.documentElement.scrollWidth, inner: innerWidth }));
          assert(widths.scroll <= widths.client + 1 && widths.inner <= widths.client + 1, `${view.name} ${route}: horizontal overflow ${JSON.stringify(widths)}`);
        }
        const hud = page.getByLabel("Astrometry HUD Navigation Scrubber");
        assert(await hud.isVisible() === !view.touch, `${view.name} ${route}: wrong scrollbar for input type`);
        const scrollbar = await page.evaluate(() => getComputedStyle(document.documentElement).scrollbarWidth);
        assert(scrollbar === (view.touch ? "thin" : "none"), `${view.name} ${route}: unexpected scrollbar ${scrollbar}`);
        assert(errors.length === 0, `${view.name} ${route}: ${errors.join("; ")}`);
        for (const name of ["Work", "About"]) {
          const link = page.locator("header").getByRole("link", { name, exact: true });
          assert(await link.isVisible(), `${view.name} ${route}: ${name} navigation is hidden`);
          const bounds = await link.boundingBox();
          assert(!view.touch || bounds.width >= 44 && bounds.height >= 44, `${view.name} ${name}: target is smaller than 44px`);
        }
        await page.close();
      }
      console.log(`PASS ${view.name}: ${routes.length} routes`);
    } finally {
      await context.close();
    }
  }
}

async function checkTouch(browser) {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, reducedMotion: "reduce" });
  try {
    const page = await context.newPage();
    await page.goto(origin, { waitUntil: "networkidle" });
    const rail = page.locator('[aria-label="Project waypoints"]');
    let rect = await rail.boundingBox();
    const initialRail = await rail.evaluate(element => element.scrollLeft);
    await swipe(page, { x: rect.x + rect.width - 30, y: rect.y + rect.height / 2 }, { x: rect.x + 30, y: rect.y + rect.height / 2 });
    assert(await rail.evaluate(element => element.scrollLeft) > initialRail + 20, "Waypoint rail did not scroll on swipe");
    const last = rail.getByRole("button").last();
    await last.scrollIntoViewIfNeeded();
    await last.tap();
    assert(await last.getAttribute("aria-pressed") === "true", "Waypoint selection failed");
    await page.locator("#hero").getByRole("button", { name: "Blueprint", exact: true }).tap();
    await page.getByText("SYSTEM SCHEMATIC BLUEPRINT").waitFor({ state: "visible" });
    await page.getByRole("button", { name: "Close command console" }).tap();

    await page.goto(origin, { waitUntil: "networkidle" });
    const canvas = page.locator("#hero canvas").first();
    rect = await canvas.boundingBox();
    const before = await page.evaluate(() => scrollY);
    await swipe(page, { x: rect.x + rect.width * .5, y: rect.y + rect.height * .8 }, { x: rect.x + rect.width * .5, y: rect.y + rect.height * .25 });
    assert(await page.evaluate(() => scrollY) > before + 30, "Vertical swipe across globe did not scroll the page");
    await page.evaluate(() => window.scrollTo(0, 0));
    await delay(300);
    rect = await canvas.boundingBox();
    await page.evaluate(() => {
      window.__portfolioDragMoves = 0;
      document.querySelector('#hero canvas').closest('div[class*=touch-action]').addEventListener('pointermove', () => window.__portfolioDragMoves++);
    });
    const beforeDrag = await page.evaluate(() => scrollY);
    await swipe(page, { x: rect.x + rect.width * .2, y: rect.y + rect.height * .5 }, { x: rect.x + rect.width * .8, y: rect.y + rect.height * .5 });
    const drag = await page.evaluate(() => ({ moves: window.__portfolioDragMoves, y: scrollY }));
    assert(drag.moves >= 2 && Math.abs(drag.y - beforeDrag) <= 20, `Horizontal globe drag failed: ${JSON.stringify(drag)}`);

    const featured = page.locator("#featured-systems");
    await featured.scrollIntoViewIfNeeded();
    await featured.getByRole("button", { name: "Fermas", exact: true }).tap();
    await featured.getByRole("heading", { name: "Fermas", exact: true }).waitFor({ state: "visible" });
    await featured.locator("summary").filter({ hasText: "Architectural approach" }).tap();
    assert(await featured.locator("details").filter({ hasText: "Architectural approach" }).evaluate(element => element.open), "Approach accordion did not open");
    const media = featured.locator(".media-deck");
    await media.getByRole("button", { name: "Blueprint", exact: true }).tap();
    assert(await media.locator("svg").count() > 0, "Featured blueprint did not render");
    await media.getByRole("button", { name: "Telemetry", exact: true }).tap();
    await media.getByText("VERIFIED OUTCOME RECEIPTS:", { exact: false }).waitFor({ state: "visible" });

    await page.goto(origin + "/work", { waitUntil: "networkidle" });
    await page.getByRole("region", { name: "Selected work" }).getByRole("link", { name: "VoiceNotes" }).tap();
    await page.waitForURL("**/work/voicenotes");
    await page.getByRole("heading", { name: "VoiceNotes", exact: true }).waitFor({ state: "visible" });
    await page.locator("header").getByRole("link", { name: "About", exact: true }).tap();
    await page.waitForURL("**/about");
    await page.locator("#expertise summary").filter({ hasText: "Languages" }).tap();
    assert(await page.locator("#expertise details").filter({ hasText: "Languages" }).evaluate(element => element.open), "About accordion did not open");

    await page.goto(origin + "/work/blinky", { waitUntil: "networkidle" });
    const projectMedia = page.locator("#media-hub .media-deck");
    await projectMedia.getByRole("button", { name: "Blueprint", exact: true }).tap();
    assert(await projectMedia.locator("svg").count() > 0, "Project blueprint did not render");
    await projectMedia.getByRole("button", { name: "Expand", exact: false }).tap();
    await projectMedia.getByRole("button", { name: "Standard View", exact: false }).waitFor({ state: "visible" });
    console.log("PASS touch gestures, waypoint drawer, project selection, accordions, media and navigation");
  } finally {
    await context.close();
  }
}

let server;
let browser;
try {
  try {
    await fetch(origin);
    throw new Error(`${origin} is already in use; set PORT to an unused port`);
  } catch (error) {
    if (error.cause?.code !== "ECONNREFUSED") throw error;
  }
  server = spawn("pnpm", ["start", "--hostname", "127.0.0.1", "--port", String(port)], { detached: process.platform !== "win32", stdio: ["ignore", "pipe", "pipe"] });
  let serverLog = "";
  server.stdout.on("data", chunk => { serverLog += chunk; });
  server.stderr.on("data", chunk => { serverLog += chunk; });
  try { await waitForServer(server); } catch (error) { throw new Error(`${error.message}\n${serverLog}`); }
  browser = await chromium.launch({ headless: true, ...(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {}) });
  await checkLayouts(browser);
  await checkTouch(browser);
  console.log("Mobile smoke test passed.");
} finally {
  if (browser) await browser.close();
  if (server && server.exitCode === null) {
    if (process.platform === "win32") spawnSync("taskkill", ["/pid", String(server.pid), "/t", "/f"]);
    else process.kill(-server.pid, "SIGTERM");
  }
}
