import { config } from '../config/env';

export const testData = {
    validUser: {
        email: config.email,
        password: config.password,
    },
    invalidUser: {
        email: 'invalid_user_evernote_test@gmail.com',
        password: 'wrong_password_123',
    },
    note: {
        title: `Automation Note - ${Date.now()}`,
        content: 'This is a production-grade automated note created by Playwright.',
    }
};
