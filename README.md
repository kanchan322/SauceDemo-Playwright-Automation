# SauceDemo UI Automation Testing

## Project Overview
This project automates important end-to-end user workflows of the SauceDemo web application using Playwright with JavaScript.

## Application Under Test
- Website: https://www.saucedemo.com/
- Automation Tool: Playwright
- Programming Language: JavaScript
- Design Pattern: Page Object Model (POM)

## Project Structure
```text
ui-automation/
├── pages/
│   ├── LoginPage.js
│   ├── ProductsPage.js
│   ├── CartPage.js
│   └── CheckoutPage.js
├── tests/
│   ├── login-workflows.spec.js
│   ├── shopping-workflows.spec.js
│   └── checkout-workflows.spec.js
├── test-data/
│   └── users.js
├── Evidence/
├── playwright.config.js
├── package.json
├── package-lock.json
└── README.md
```

## Test Scenarios
- Login with valid credentials
- Login with invalid credentials
- Login with locked-out user
- Add product to cart
- Remove product from cart
- Complete checkout successfully
- Checkout with missing first name

## Installation and Setup

Install dependencies:

```bash
npm install
```

Install Playwright browsers:

```bash
npx playwright install
```

## Running Tests

Run all tests:

```bash
npm test
```

Run Chromium tests:

```bash
npm run test:chromium
```

Run Firefox tests:

```bash
npm run test:firefox
```

Open HTML report:

```bash
npm run report
```

## Test Execution Results

- Total test executions: 14
- Passed: 14
- Failed: 0
- Browsers: Chromium and Firefox

## Evidence
Screenshots and execution reports are maintained in the local Evidence folder.

## Author
Prepared as part of the Software Quality Assurance course project.