import { chromium } from 'playwright';

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 390, height: 844 } });

await page.goto('http://localhost:3000/path', { waitUntil: 'networkidle' });
await page.waitForTimeout(700);
await page.screenshot({ path: 'public/captures/mobile-path.png', fullPage: true });

// Open the mobile navbar menu
const menuBtn = page.locator('header button').last();
if (await menuBtn.count()) {
  await menuBtn.click();
  await page.waitForTimeout(500);
}
await page.screenshot({ path: 'public/captures/mobile-navbar.png' });

await browser.close();
console.log('Saved mobile-path.png and mobile-navbar.png');
