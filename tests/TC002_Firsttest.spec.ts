import { test, expect, chromium } from '@playwright/test'

test('Open 5 tabs with different URLs', async () => {
  const browser = await chromium.launch({ headless: false });
  const context = await browser.newContext();

  const urls = [
    'https://www.amazon.in/',
    'https://www.flipkart.com/',
    'https://www.meesho.com/',
    'https://www.youtube.com/',
    'https://www.hotstar.com/'
  ];

  const pages = [];
  for (const url of urls) {
    const page = await context.newPage();
    await page.goto(url);
    pages.push(page);
  }

  await browser.close();
})