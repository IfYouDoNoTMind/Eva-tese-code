# Evernote E2E UI Automation Framework

A production-grade E2E test framework for Evernote using **Playwright** and **TypeScript**.

## Features
- **Page Object Model (POM)**: Organized and maintainable structure.
- **Cross-browser**: Supports Chromium, Firefox, and Webkit.
- **Environment Management**: Configurable via `.env` files.
- **Robust Locators**: Built using Playwright best practices.
- **Reporting**: Generates HTML reports with screenshots on failure.

## Project Structure
```text
/evernote-e2e
 ├── playwright.config.ts  # Playwright configuration
 ├── package.json          # Dependencies and scripts
 ├── tsconfig.json         # TypeScript configuration
 ├── .env                  # Environment variables (Secrets)
 ├── /config               # Config management
 ├── /tests                # Test specifications
 ├── /pages                # Page Object Model classes
 ├── /data                 # Test data (Users, items)
 └── /utils                # Reusable helpers
```

## Setup Instructions

1. **Install Dependencies**
   ```bash
   cd evernote-e2e
   npm install
   ```

2. **Configure Environment**
   - Copy `.env.example` to `.env`:
     ```bash
     cp .env.example .env
     ```
   - Update `.env` with your Evernote credentials:
     ```env
     EVERNOTE_EMAIL=your_real_email@gmail.com
     EVERNOTE_PASSWORD=your_real_password
     ```

3. **Install Playwright Browsers**
   ```bash
   npx playwright install
   ```

## Running Tests

- **Run all tests (Headless)**
  ```bash
  npm test
  ```

- **Run in Headed mode**
  ```bash
  npm run test:headed
  ```

- **Open Playwright UI**
  ```bash
  npm run test:ui
  ```

- **Generate & View Report**
  ```bash
  npm run report
  ```

## Implemented Flows
1. **Unsuccessful Login**: Verifies error handling with wrong credentials.
2. **Successful Login**: Validates access to the dashboard.
3. **Note Creation**: Full flow from login to creating a note and logging out.
4. **Note Persistence**: Logs in again to verify the previously created note.

---
Created by Antigravity - Advanced Agentic Coding
