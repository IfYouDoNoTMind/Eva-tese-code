import { Page, Locator, expect } from '@playwright/test';

/**
 * Page Object for the Evernote Login Page.
 * Handles the two-step login process (email -> password).
 */
export class LoginPage {
    readonly page: Page;
    readonly emailInput: Locator;
    readonly passwordInput: Locator;
    readonly continueButton: Locator;
    readonly errorMessage: Locator;

    constructor(page: Page) {
        this.page = page;
        this.emailInput = page.locator('//input[@id="email"]');
        this.passwordInput = page.locator('//input[@placeholder="Password"]');
        this.continueButton = page.locator('//button[span[text()="Continue"]]');
        this.errorMessage = page.locator('//span[contains(text(), "Please verify your credentials") or contains(text(), "The email address you entered")]');
    }

    async navigate() {
        await this.page.goto('https://www.evernote.com/Login.action');
    }

    async enterEmail(email: string) {
        await this.emailInput.waitFor({ state: 'visible' });
        await this.emailInput.fill(''); // Clear first
        await this.emailInput.type(email, { delay: 50 }); // Type like a human
        await this.continueButton.click();
        // Wait for the next step to load (either password field or error)
        await this.page.waitForTimeout(2000);
    }

    async enterPassword(password: string) {
        if (await this.passwordInput.isVisible()) {
            await this.passwordInput.fill('');
            await this.passwordInput.type(password, { delay: 50 });
            await this.continueButton.click();
            // Wait for the next step to load (either password field or error)
            await this.page.waitForTimeout(2000);
        } else {
            console.log('Password input not found, might be a login error or slow transition.');
        }
    }

    async login(email: string, password: string) {
        await this.enterEmail(email);
        await this.enterPassword(password);
        // Wait for redirection
        await this.page.waitForLoadState('load');
    }

    async verifyLoginError() {
        await expect(this.errorMessage).toBeVisible();
    }
}
