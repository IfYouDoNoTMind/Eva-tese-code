import { Page } from '@playwright/test';

/**
 * Wait utilities for the framework.
 */
export async function waitForNetworkIdle(page: Page) {
    await page.waitForLoadState('networkidle');
}

export async function waitForElement(page: Page, selector: string) {
    await page.waitForSelector(selector, { state: 'visible' });
}

export async function sleep(ms: number) {
    return new Promise(resolve => setTimeout(resolve, ms));
}
