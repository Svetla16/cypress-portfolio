# Cypress E2E Test Suite — SauceDemo

Automated end-to-end tests for [SauceDemo](https://www.saucedemo.com) — a demo e-commerce application used for automation practice.

Built with **Cypress 13** using the **Page Object Model** pattern.

![CI](https://github.com/Svetla16/cypress-portfolio/actions/workflows/ci.yml/badge.svg)

---

## Test coverage

| Area | Tests |
|------|-------|
| Login | valid login, invalid credentials, locked user, empty fields, logout |
| Inventory | product count, sort A-Z / Z-A, add to cart |
| Checkout | complete flow, missing first name, missing postal code |

---

## Tech stack

- [Cypress 13](https://www.cypress.io/)
- JavaScript (ES6+)
- Page Object Model
- GitHub Actions (CI)

---

## Project structure

```
cypress/
  e2e/
    login.cy.js        # Login / logout tests
    inventory.cy.js    # Product listing and sorting tests
    checkout.cy.js     # Checkout flow tests
  pages/
    LoginPage.js       # Login page selectors and actions
    InventoryPage.js   # Inventory page selectors and actions
    CheckoutPage.js    # Checkout page selectors and actions
  fixtures/
    users.json         # Test user data
  support/
    commands.js        # Custom Cypress commands
    e2e.js             # Support file entry point
cypress.config.js      # Cypress configuration
.github/workflows/
  ci.yml               # GitHub Actions pipeline
```

---

## How to run

**Prerequisites:** Node.js 18+ installed.

```bash
# Install dependencies
npm install

# Open Cypress Test Runner (interactive)
npm run cy:open

# Run all tests headless
npm run cy:run

# Run in Chrome
npm run cy:run:chrome
```

---

## CI

Tests run automatically on every push and pull request via GitHub Actions.
Screenshots are uploaded as artifacts on test failure.
