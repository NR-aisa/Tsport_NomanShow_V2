import { chromium } from 'playwright';

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
await page.goto('http://localhost:3000/', { waitUntil: 'networkidle' });
await page.waitForTimeout(800);
await page.screenshot({ path: 'public/captures/mobile-landing-full.png', fullPage: true });
await browser.close();
console.log('Saved public/captures/mobile-landing-full.png');
