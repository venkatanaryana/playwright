import { test, expect, chromium } from '@playwright/test'

test('Test Without Page Fixture By Mohan', async() => {
   const browser = await chromium.launch();
   const context = await browser.newContext();
   const page = await context.newPage();
   const NewPage = await context.newPage();

   await page.goto("https://www.saucedemo.com/")
   await page.locator("//input[@placeholder='Username']");
   await page.getByPlaceholder("Password");
   await page.waitForTimeout(3000)
   await page.locator("#login-button"); 

   await NewPage.goto("https://www.saucedemo.com/")
   await NewPage.locator("//input[@placeholder='Username']");
   await NewPage.getByPlaceholder("Password");
   await NewPage.locator("#login-button"); 

   await browser.close();
})
