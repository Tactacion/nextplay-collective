import { chromium } from "playwright-core";
import { mkdirSync } from "node:fs";

const WEB = "http://localhost:3000";
const API = "http://localhost:4000";
const OUT = "/Users/revanshphull/nextplay-collective/docs/screenshots";
mkdirSync(OUT, { recursive: true });

// Get a demo athlete token + profile id for the dashboard shot
async function loginToken(email) {
  try {
    const r = await fetch(`${API}/api/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password: "password123" }),
    });
    return (await r.json()).token || null;
  } catch {
    return null;
  }
}

const token = await loginToken("athlete@demo.com");
const brandToken = await loginToken("brand@demo.com");
const aList = await (await fetch(`${API}/api/athletes?take=50`)).json().catch(() => ({ items: [] }));
const athleteId = (aList.items || []).find((a) => a.userId)?.id || (aList.items || [])[0]?.id;
const bList = await (await fetch(`${API}/api/brands?take=50`)).json().catch(() => ({ items: [] }));
const brandId = (bList.items || []).find((b) => b.userId)?.id || (bList.items || [])[0]?.id;

const EXEC =
  "/Users/revanshphull/Library/Caches/ms-playwright/chromium-1208/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing";
const browser = await chromium.launch({ executablePath: EXEC });
const shots = [
  { name: "01-home-light", url: "/", theme: "light" },
  { name: "02-home-dark", url: "/", theme: "dark" },
  { name: "03-about", url: "/about", theme: "light" },
  { name: "04-join-athlete", url: "/join/athlete", theme: "light" },
  { name: "05-join-brand", url: "/join/brand", theme: "light" },
  { name: "06-search", url: "/search", theme: "light" },
  { name: "07-dashboard-athlete", url: `/dashboard/athlete/${athleteId}`, theme: "light", auth: true },
  { name: "08-dashboard-brand", url: `/dashboard/brand/${brandId}`, theme: "dark", auth: true },
];

for (const s of shots) {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 });
  await ctx.addInitScript(
    ([theme, tok, key]) => {
      localStorage.setItem("npc-theme", theme);
      if (tok) localStorage.setItem(key, tok);
    },
    [s.theme, s.auth ? (s.name.includes("brand") ? brandToken : token) : null, "npc-auth-token"]
  );
  const page = await ctx.newPage();
  const errs = [];
  page.on("pageerror", (e) => errs.push(`PAGEERROR: ${e.message}`));
  page.on("console", (m) => {
    if (m.type() === "error") errs.push(`CONSOLE: ${m.text()}`);
  });
  try {
    await page.goto(`${WEB}${s.url}`, { waitUntil: "networkidle", timeout: 30000 });
    // scroll through to trigger whileInView reveals, then back to top
    await page.evaluate(async () => {
      const h = document.body.scrollHeight;
      for (let y = 0; y < h; y += 400) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 120));
      }
      window.scrollTo(0, 0);
      await new Promise((r) => setTimeout(r, 400));
    });
    await page.waitForTimeout(1000);
    await page.screenshot({ path: `${OUT}/${s.name}.png`, fullPage: true });
    console.log(`shot ${s.name} -> ${s.url}${errs.length ? "  [" + errs.length + " err]" : ""}`);
    if (errs.length) console.log("   " + errs.slice(0, 4).join("\n   "));
  } catch (e) {
    console.log(`FAIL ${s.name}: ${e.message}`);
  }
  await ctx.close();
}
await browser.close();
console.log("done ->", OUT);
