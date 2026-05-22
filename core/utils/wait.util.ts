import { Page, Locator } from '@playwright/test';

// Wait for full page load
export async function waitForPageToLoad(page: Page) {

  // Wait for DOM content
  await page.waitForLoadState('domcontentloaded');
  console.log(" Page fully loaded");
}


//  Wait for element to be visible and ready
export async function waitForLocator(locator: Locator) {

  await locator.waitFor({ state: 'visible' });

  console.log("Locator is visible");
}