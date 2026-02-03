import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { DashboardPage } from '../pages/DashboardPage';
import { NotesPage } from '../pages/NotesPage';
import { testData } from '../data/users';

test.describe('Evernote UI Automation Suite', () => {
    let loginPage: LoginPage;
    let dashboardPage: DashboardPage;
    let notesPage: NotesPage;

    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
        dashboardPage = new DashboardPage(page);
        notesPage = new NotesPage(page);
        await loginPage.navigate();
    });

    test('1. Unsuccessful login using email', async () => {
        await loginPage.enterEmail(testData.invalidUser.email);
        await loginPage.enterPassword(testData.invalidUser.password);
        await loginPage.verifyLoginError();
    });

    test('2. Successful login using email', async () => {
        await loginPage.login(testData.validUser.email, testData.validUser.password);
        await dashboardPage.verifyIsLoggedIn();
    });

    test('3. Login -> create a note -> logout', async () => {
        await loginPage.login(testData.validUser.email, testData.validUser.password);
        await dashboardPage.verifyIsLoggedIn();

        await dashboardPage.createNewNote();
        await notesPage.createNote(testData.note.title, testData.note.content);

        await dashboardPage.logout();
    });

    test('4. Login again -> open the note created in step 3 and verify its content', async () => {
        await loginPage.login(testData.validUser.email, testData.validUser.password);
        await dashboardPage.verifyIsLoggedIn();

        await dashboardPage.goToNotes();
        await notesPage.openNoteByTitle(testData.note.title);
        await notesPage.verifyNoteContent(testData.note.title, testData.note.content);
    });
});
