import { Page, Locator, expect } from '@playwright/test';

/**
 * Page Object for the Evernote Dashboard (Main UI).
 * Handles navigation components and logout.
 */
export class DashboardPage {
    readonly page: Page;
    readonly userProfileIcon: Locator;
    readonly logoutButton: Locator;
    readonly newNoteButton: Locator;
    readonly notesMenuButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.userProfileIcon = page.locator('//div[@id="qa-NAV_USER"]');
        this.logoutButton = page.locator('//a[@id="qa-ACCOUNT_DROPDOWN_LOGOUT"]');
        this.newNoteButton = page.locator('//button[@id="qa-NAV_NEW_NOTE"]');
        this.notesMenuButton = page.locator('//a[@id="qa-NAV_ALL_NOTES"]');
    }

    async logout() {
        await this.userProfileIcon.click();
        await this.logoutButton.click();
    }

    async verifyIsLoggedIn() {
        await expect(this.userProfileIcon).toBeVisible({ timeout: 150000 });
    }

    async goToNotes() {
        await this.notesMenuButton.click();
    }

    async createNewNote() {
        await this.newNoteButton.click();
    }
}
