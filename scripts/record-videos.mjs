import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';

const outDir = path.resolve('public/videos');
fs.mkdirSync(outDir, { recursive: true });

const flows = [
  { name: 'entry-flow', urls: ['http://localhost:3000/entry'], viewport: { width: 1280, height: 800 } },
  { name: 'login-flow', urls: ['http://localhost:3000/login'], viewport: { width: 1280, height: 800 } },
  { name: 'register-flow', urls: ['http://localhost:3000/register'], viewport: { width: 1280, height: 800 } },
  { name: 'walkin-flow', urls: ['http://localhost:3000/plan?mode=walkin'], viewport: { width: 1280, height: 800 } },
  { name: 'payment-pass-flow', urls: ['http://localhost:3000/payment', 'http://localhost:3000/pass'], viewport: { width: 1280, height: 800 } },
  { name: 'tables-flow', urls: ['http://localhost:3000/tables'], viewport: { width: 1280, height: 800 } },
];

const browser = await chromium.launch();

for (const flow of flows) {
  const context = await browser.newContext({
    viewport: flow.viewport,
    recordVideo: { dir: outDir, size: flow.viewport },
  });
  const page = await context.newPage();
  for (const url of flow.urls) {
    await page.goto(url, { waitUntil: 'networkidle' });
    await page.waitForTimeout(800);
    await page.mouse.wheel(0, 260);
    await page.waitForTimeout(700);
    await page.mouse.wheel(0, -260);
    await page.waitForTimeout(700);
  }
  const video = page.video();
  await context.close();
  if (video) {
    const tmpPath = await video.path();
    const targetPath = path.join(outDir, `${flow.name}.webm`);
    if (fs.existsSync(targetPath)) fs.unlinkSync(targetPath);
    fs.renameSync(tmpPath, targetPath);
    console.log(`Saved ${targetPath}`);
  }
}

await browser.close();
