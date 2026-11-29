# Jawa Website Automation

A web automation testing project for the **Jawa and Yezdi website**, developed using **Playwright, JavaScript, and Page Object Model (POM)**.

The project contains automated test scripts for different website sections, including Homepage, Landing Page, Product Listing Page (PLP), and Product Detail Pages (PDP).

## Tech Stack

- **Automation Tool:** Playwright
- **Programming Language:** JavaScript
- **Runtime:** Node.js
- **Design Pattern:** Page Object Model (POM)

## Project Structure

```text
Jawa Automation/
│
├── pages/
│   ├── homePage.js
│   ├── JawaPDP.js
│   ├── LandingPage.js
│   ├── PLP.js
│   └── YezdiPDP.js
│
├── tests/
│   ├── homePage.spec.js
│   ├── JawaPDP.spec.js
│   ├── LandingPage.spec.js
│   ├── PLP.spec.js
│   ├── regression.spec.js
│   └── YezdiPDP.spec.js
│
├── playwright.config.js
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

## Test Coverage

The project includes automation test files for:

- **Homepage:** Homepage functionality and UI validation.
- **Landing Page:** Landing page functionality and validation.
- **PLP:** Product Listing Page testing.
- **Jawa PDP:** Jawa Product Detail Page testing.
- **Yezdi PDP:** Yezdi Product Detail Page testing.
- **Regression:** Combined regression test execution.

## Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/22-tushar/Jawa-Automation.git
```

### 2. Navigate to the Project

```bash
cd Jawa-Automation
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Install Playwright Browsers

```bash
npx playwright install
```

## Running Tests

### Run All Tests

```bash
npx playwright test
```

### Run Tests in Headed Mode

```bash
npx playwright test --headed
```

### Run a Specific Test File

```bash
npx playwright test tests/regression.spec.js
```

### Run Tests in a Specific Browser

```bash
npx playwright test --project=chromium
```

### View HTML Test Report

```bash
npx playwright show-report
```

## Page Object Model (POM)

This project follows the Page Object Model approach.

- `pages/` contains page classes and locators.
- `tests/` contains test scenarios and execution logic.
- `playwright.config.js` contains Playwright configuration.

This structure helps maintain reusable locators, organized test scripts, and easier test maintenance.

## GitHub Repository

[ Jawa Automation – GitHub](https://github.com/22-tushar/Jawa-Automation)

---

**Author:** Tushar
