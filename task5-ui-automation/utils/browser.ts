import { Page, BrowserContext } from '@playwright/test';

/**
 * Browser utilities for common actions.
 */
export async function clearCookiesAndStorage(context: BrowserContext) {
    await context.clearCookies();
    await context.clearPermissions();
}

/**
 * Custom screenshot helper.
 */
export async function takeScreenshot(page: Page, name: string) {
    await page.screenshot({ path: `screenshots/${name}-${Date.now()}.png` });
}
