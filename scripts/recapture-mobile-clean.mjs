import { chromium } from 'playwright';

const browser = await chromium.launch();
const context = await browser.newContext({
  viewport: { width: 390, height: 844 },
  isMobile: true,
  hasTouch: true,
  deviceScaleFactor: 2,
});

const page = await context.newPage();

const routes = [
  { url: 'http://localhost:3000/', file: 'public/captures/mobile-landing-full.png', fullPage: true },
  { url: 'http://localhost:3000/entry', file: 'public/captures/mobile-entry.png', fullPage: true },
  { url: 'http://localhost:3000/login', file: 'public/captures/mobile-login.png', fullPage: true },
  { url: 'http://localhost:3000/register', file: 'public/captures/mobile-register.png', fullPage: true },
  { url: 'http://localhost:3000/plan?mode=walkin', file: 'public/captures/mobile-plan-walkin.png', fullPage: true },
  { url: 'http://localhost:3000/payment', file: 'public/captures/mobile-payment.png', fullPage: true },
  { url: 'http://localhost:3000/pass', file: 'public/captures/mobile-pass.png', fullPage: true },
  { url: 'http://localhost:3000/tables', file: 'public/captures/mobile-tables.png', fullPage: true },
  { url: 'http://localhost:3000/path', file: 'public/captures/mobile-path.png', fullPage: true },
];

for (const r of routes) {
  await page.goto(r.url, { waitUntil: 'networkidle' });
  await page.addStyleTag({
    content: '::-webkit-scrollbar { display: none !important; width: 0 !important; } html, body { scrollbar-width: none !important; } nextjs-portal, [data-nextjs-toast] { display: none !important; }',
  });
  await page.waitForTimeout(500);
  await page.screenshot({ path: r.file, fullPage: r.fullPage });
  console.log('Saved', r.file);
}

// Also capture open mobile navbar menu
await page.goto('http://localhost:3000/path', { waitUntil: 'networkidle' });
await page.addStyleTag({
  content: '::-webkit-scrollbar { display: none !important; width: 0 !important; } html, body { scrollbar-width: none !important; } nextjs-portal, [data-nextjs-toast] { display: none !important; }',
});
const menuBtn = page.locator('header button').last();
if (await menuBtn.count()) {
  await menuBtn.click();
  await page.waitForTimeout(400);
}
await page.screenshot({ path: 'public/captures/mobile-navbar.png', fullPage: false });
console.log('Saved public/captures/mobile-navbar.png');

await browser.close();
