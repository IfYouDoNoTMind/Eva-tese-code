import * as dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(__dirname, '../.env') });

export const config = {
    email: process.env.EVERNOTE_EMAIL || '',
    password: process.env.EVERNOTE_PASSWORD || '',
    baseUrl: process.env.BASE_URL || 'https://www.evernote.com',
    timeout: 30000,
};
