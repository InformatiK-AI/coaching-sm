/**
 * Screenshot utility — captura antes/después para verificación visual.
 * Uso: node scripts/screenshot.mjs [before|after]
 */
import { chromium } from '@playwright/test';
import { mkdir } from 'fs/promises';
import { join } from 'path';

const label = process.argv[2] || 'before';
const BASE_URL = process.env.BASE_URL || 'http://localhost:3000';
const ROUTES = [
  { name: 'home', path: '/' },
  { name: 'modulo-1', path: '/modulo/1' },
  { name: 'modulo-2', path: '/modulo/2' },
  { name: 'modulo-3', path: '/modulo/3' },
];

const outDir = join(process.cwd(), 'screenshots', label);
await mkdir(outDir, { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage();
await page.setViewportSize({ width: 1440, height: 900 });

for (const route of ROUTES) {
  const url = `${BASE_URL}${route.path}`;
  console.log(`📸 ${label}/${route.name} → ${url}`);
  await page.goto(url, { waitUntil: 'networkidle', timeout: 15000 });
  await page.waitForTimeout(800); // allow animations to settle
  const file = join(outDir, `${route.name}.png`);
  await page.screenshot({ path: file, fullPage: true });
  console.log(`   ✓ ${file}`);
}

await browser.close();
console.log(`\n✅ ${ROUTES.length} capturas guardadas en screenshots/${label}/`);
