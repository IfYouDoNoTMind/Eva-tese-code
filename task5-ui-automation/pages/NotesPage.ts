import { Page, Locator, expect } from '@playwright/test';

/**
 * Page Object for the Notes Editor and List.
 * Handles note creation, editing, and content verification.
 */
export class NotesPage {
    readonly page: Page;
    readonly noteTitle: Locator;
    readonly noteEditorFrame: Locator;
    readonly noteBody: Locator;
    readonly lastNoteInList: Locator;

    constructor(page: Page) {
        this.page = page;
        this.noteTitle = page.locator('//textarea[@id="qa-NOTE_EDITOR_TITLE"]');
        this.noteEditorFrame = page.locator('//iframe[@id="qa-COMMON_EDITOR_IFRAME"]');
        this.noteBody = this.page.frameLocator('//iframe[@id="qa-COMMON_EDITOR_IFRAME"]').locator('div[contenteditable="true"]');
        this.lastNoteInList = page.locator('div.qa-notes-list-item-title').first();
    }

    async createNote(title: string, body: string) {
        await this.noteTitle.fill(title);
        await this.noteBody.fill(body);
        // Wait for some time to ensure auto-save
        await this.page.waitForTimeout(2000);
    }

    async verifyNoteInList(title: string) {
        const note = this.page.locator(`//div[contains(text(), "${title}")]`);
        await expect(note).toBeVisible();
    }

    async openNoteByTitle(title: string) {
        const note = this.page.locator(`//div[contains(text(), "${title}")]`);
        await note.click();
    }

    async verifyNoteContent(title: string, body: string) {
        await expect(this.noteTitle).toHaveValue(title);
        await expect(this.noteBody).toContainText(body);
    }
}
