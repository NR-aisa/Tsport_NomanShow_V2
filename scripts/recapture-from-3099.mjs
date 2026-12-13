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
  { url: 'http://localhost:3099/', file: 'public/captures/mobile-landing-full.png', fullPage: true },
  { url: 'http://localhost:3099/entry', file: 'public/captures/mobile-entry.png', fullPage: true },
  { url: 'http://localhost:3099/login', file: 'public/captures/mobile-login.png', fullPage: true },
  { url: 'http://localhost:3099/register', file: 'public/captures/mobile-register.png', fullPage: true },
  { url: 'http://localhost:3099/plan?mode=walkin', file: 'public/captures/mobile-plan-walkin.png', fullPage: true },
  { url: 'http://localhost:3099/payment', file: 'public/captures/mobile-payment.png', fullPage: true },
  { url: 'http://localhost:3099/pass', file: 'public/captures/mobile-pass.png', fullPage: true },
  { url: 'http://localhost:3099/tables', file: 'public/captures/mobile-tables.png', fullPage: true },
  { url: 'http://localhost:3099/path', file: 'public/captures/mobile-path.png', fullPage: true },
];

for (const r of routes) {
  await page.goto(r.url, { waitUntil: 'networkidle' });
  await page.addStyleTag({
    content:
      '::-webkit-scrollbar { display: none !important; width: 0 !important; } html, body { scrollbar-width: none !important; } nextjs-portal, [data-nextjs-toast] { display: none !important; }',
  });
  await page.waitForTimeout(500);
  await page.screenshot({ path: r.file, fullPage: r.fullPage });
  console.log('Saved', r.file);
}

// Capture open mobile navbar menu
await page.goto('http://localhost:3099/path', { waitUntil: 'networkidle' });
await page.addStyleTag({
  content:
    '::-webkit-scrollbar { display: none !important; width: 0 !important; } html, body { scrollbar-width: none !important; } nextjs-portal, [data-nextjs-toast] { display: none !important; }',
});
const menuBtn = page.locator('header button').last();
if (await menuBtn.count()) {
  await menuBtn.click();
  await page.waitForTimeout(400);
}
await page.screenshot({ path: 'public/captures/mobile-navbar.png', fullPage: false });
console.log('Saved public/captures/mobile-navbar.png');

await context.close();

// Desktop captures for /tv and /admin from 3099
const desktopCtx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const dPage = await desktopCtx.newPage();
for (const dr of [
  { url: 'http://localhost:3099/admin', file: 'public/captures/admin.png' },
  { url: 'http://localhost:3099/tv', file: 'public/captures/tv.png' },
]) {
  await dPage.goto(dr.url, { waitUntil: 'networkidle' });
  await dPage.addStyleTag({
    content: 'nextjs-portal, [data-nextjs-toast] { display: none !important; }',
  });
  await dPage.waitForTimeout(500);
  await dPage.screenshot({ path: dr.file });
  console.log('Saved', dr.file);
}
await browser.close();
