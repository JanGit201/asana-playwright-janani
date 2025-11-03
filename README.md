# Playwright Data-Driven Test Suite for Asana Demo App

*This project automates login and task verification for the Asana-style demo app using Playwright and TypeScript. 
*Test cases are driven from a JSON file for scalability and maintainability.

## 🔧 Setup

```bash
npm install
npx playwright install
## ▶️ Run Tests
```bash
npx playwright test
npx playwright report

## 📁 Structure

- `data/testCases.json`: Contains all test scenarios in a structured JSON format for data-driven execution.
- `test/taskTags.spec.ts`: Main Playwright test suite that dynamically runs tests based on the JSON data.
- `asana.config.ts`: Centralized configuration file for base URL, credentials, and reusable selectors.
- `login.ts`: Reusable login helper that automates login flow using credentials from `asana.config.ts`.
- `tsconfig.json`: TypeScript compiler configuration — enables JSON imports, strict typing, and Playwright type support.
- `.github/workflows/playwright.yml`: GitHub Actions workflow to run tests automatically on push or pull request.


## 🌐 Demo App

- URL: https://animated-gingersnap-8cf7f2.netlify.app
- Login: admin / password123

