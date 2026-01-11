# Playwright Automation – New Sale Transaction

This repository contains Playwright end-to-end tests for the **New Sale Transaction** feature (static HTML app).

The automation covers:
- **Positive flow (Happy path)**: submit a valid transaction and verify redirection to Summary page.
- **Negative flow (Validation)**: submit invalid data and verify error handling without redirect.

---

## 1. Tech Stack
- Playwright Test Runner (JavaScript)
- Node.js + npm
- Browsers: Chromium / Firefox / WebKit (Playwright default)

---

## 2. Project Structure

PLAYWRIGHT-TESTS/
├── tests/
│ ├── happycase.spec.js
│ └── negativecase.spec.js
├── test-data/
│ ├── ownership.pdf
│ └── big_file.pdf
├── playwright.config.js
├── package.json
└── README.md

Notes:
- `tests/`: contains test scripts.
- `test-data/`: contains files for upload scenarios (PDF files).
- `playwright-report/` and `test-results/` are generated after running tests.

---

## 3. Prerequisites
- Node.js (LTS recommended)
- npm (bundled with Node.js)

Verify installation:

```bash
node -v
npm -v
```

##4. Install Dependencies

From the project root (PLAYWRIGHT-TESTS), run:

```bash
npm install
```

This installs Playwright and required browser dependencies.

##5. Application Under Test (AUT)

The application under test is a static HTML New Sale Transaction form.

How the AUT is run
The application is served via a local HTTP server (recommended for stable automation execution):

```bash
npx serve .
```

The application is accessible at:

```bash
http://localhost:3000/index.html
```

Note:
Running the app via HTTP is preferred over opening index.html directly using file://, as it avoids browser security restrictions and ensures consistent redirect behavior.

## 6. Running Playwright Tests
Run all tests (headless)
```bash
npx playwright test
```

Run tests in UI mode
```bash
npx playwright test --ui
```

Run a specific test file
```bash
npx playwright test tests/happycase.spec.js
```

## 7. Test Report

After test execution, view the HTML report:
```bash
npx playwright show-report
``` 

## 8. Test Coverage
8.1 Happy Path – happycase.spec.js

Fill all required fields with valid data
Upload a valid PDF file (<10MB)
Submit the form

Assertions:
User is redirected to the Summary page (URL contains /summary)
Submission completes successfully

8.2 Negative Validation – negativecase.spec.js

Enter an invalid email format (e.g. david@)
Submit the form

Assertions:
Email validation error message is displayed
User is not redirected to the Summary page

## 9. Locators & Assertions Strategy

Stable ID-based locators are used where possible (e.g. #buyerName, #buyerEmailError).
Assertions focus on business behavior (redirect vs. no redirect, error visibility) rather than fragile implementation details (exact file names or routing).

## 10. Submission

This Playwright project can be submitted via:
A GitHub repository link, or
A ZIP file of the Playwright project (excluding node_modules).

## Final checklist before submission

All tests pass on Chromium, Firefox, and WebKit
README.md is present at project root
No node_modules committed to Git

## Automation is designed to validate user-facing behavior and reduce false failures by avoiding brittle assertions. The structure allows easy extension for additional validation and edge cases.