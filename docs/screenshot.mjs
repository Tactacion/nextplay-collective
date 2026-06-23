#!/usr/bin/env node

/**
 * NextPlay Collective — Automated Screenshot Generator
 *
 * Captures UI screenshots in light + dark modes for documentation.
 * Uses Playwright to visit running web app routes and save PNG files.
 *
 * Usage:
 *   1. Start the development server: npm run dev
 *   2. Run this script: npm run screenshots
 *      (or manually: node docs/screenshot.mjs)
 *
 * Requirements:
 *   - @playwright/test must be installed (optional dependency)
 *   - Web server running on http://localhost:3000
 *
 * Output:
 *   - Screenshots saved to docs/screenshots/<route>-<mode>.png
 *   - Creates docs/screenshots/ directory if it doesn't exist
 *
 * Notes:
 *   - Script safely handles missing Playwright (prints install hint)
 *   - Respects --headless mode for CI environments
 *   - Waits 2s for page load before taking screenshot
 */

import { execSync } from 'child_process';
import * as fs from 'fs';
import * as path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Routes to screenshot
const ROUTES = [
  { path: '/', label: 'home' },
  { path: '/about', label: 'about' },
  { path: '/join/athlete', label: 'join-athlete' },
  { path: '/join/brand', label: 'join-brand' },
  { path: '/search', label: 'search' },
];

const BASE_URL = 'http://localhost:3000';
const OUTPUT_DIR = path.join(__dirname, 'screenshots');
const MODES = ['dark', 'light'];

// Attempt to import Playwright
let Browser, chromium;
try {
  const playwright = await import('@playwright/test');
  Browser = playwright.Browser;
  chromium = playwright.chromium;
} catch (err) {
  console.error(
    '❌ @playwright/test not installed. To use this script:'
  );
  console.error('   npm install --save-dev @playwright/test');
  console.error('');
  console.error('Or install globally:');
  console.error('   npm install -g @playwright/test');
  process.exit(1);
}

// Ensure output directory exists
if (!fs.existsSync(OUTPUT_DIR)) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  console.log(`✅ Created directory: ${OUTPUT_DIR}`);
}

/**
 * Capture screenshot for a given route and theme mode
 */
async function captureScreenshot(browser, route, mode) {
  const page = await browser.newPage();
  try {
    // Set theme via localStorage
    await page.goto(BASE_URL + route, { waitUntil: 'networkidle' });

    if (mode === 'light') {
      // Inject light mode class
      await page.evaluate(() => {
        document.documentElement.classList.remove('dark');
      });
    } else {
      // Ensure dark mode
      await page.evaluate(() => {
        document.documentElement.classList.add('dark');
      });
    }

    // Wait for animations to settle
    await page.waitForTimeout(2000);

    const filename = `${route.replace(/\//g, '-').replace(/^-/, '')}-${mode}.png`;
    const filepath = path.join(OUTPUT_DIR, filename);

    await page.screenshot({ path: filepath, fullPage: true });
    console.log(`✅ ${filepath}`);
    return filepath;
  } catch (err) {
    console.error(`❌ Error capturing ${route} (${mode}): ${err.message}`);
  } finally {
    await page.close();
  }
}

/**
 * Main execution
 */
async function main() {
  console.log('🎥 NextPlay Collective Screenshot Generator\n');
  console.log(`📍 Target: ${BASE_URL}`);
  console.log(`📁 Output: ${OUTPUT_DIR}`);
  console.log(`🎨 Modes: ${MODES.join(', ')}\n`);

  let browser;
  try {
    // Launch browser
    browser = await chromium.launch();
    console.log('🚀 Browser launched\n');

    // Capture each route in each mode
    for (const route of ROUTES) {
      for (const mode of MODES) {
        await captureScreenshot(browser, route.path, mode);
      }
    }

    console.log(`\n✨ All screenshots captured to ${OUTPUT_DIR}/`);
  } catch (err) {
    console.error('Fatal error:', err);
    process.exit(1);
  } finally {
    if (browser) {
      await browser.close();
    }
  }
}

main();
