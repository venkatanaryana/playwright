//first test / tests folder / TC001_NameOfTheTest.spec.ts

import { test, expect } from '@playwright/test'

test('TestName', async({page}) => {
 await page.goto("https://www.saucedemo.com/");
 await page.locator("//input[@placeholder='Username']");
 await page.getByPlaceholder("Password");
 await page.locator("#login-button"); 
})