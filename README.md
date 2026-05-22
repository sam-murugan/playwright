## 📘 1. Purpose of this Document

This document explains the **automation framework structure and design** in a simple, easy-to-understand way.


---

## 🧠 2. What is this Framework?

This framework is built using:
- ✅ Playwright (UI automation)
- ✅ TypeScript (structured coding)
- ✅ DSL (easy readable test steps)

It helps us:
- Automate multiple brands in one system
- Reduce duplication
- Improve maintainability
- Scale to hundreds of test cases

---

## 🏗️ 3. High-Level Architecture

Flow of execution:

Tests → Flows → Pages → Locators → Playwright

---

## 📁 4. Folder Structure

playwright-fw/
│
├── tests/                → Test scenarios
│   └── rebel/
│       └── cart.spec.ts
│
├── brands/               → Brand-specific logic
│   └── rebel/
│       ├── flows/
│       ├── pages/
│       └── locators/
│
├── flows/                → Entry point (brand routing)
│
├── core/                 → Shared utilities
│
├── config/               → Environment & credentials

---

## 🔄 5. How Test Execution Works

Step-by-step:

1. Playwright starts test execution
2. It loads files from /tests
3. Example file runs: cart.spec.ts
4. Test calls: user(page, "rebel")
5. Framework selects Rebel flow
6. Flow builds list of actions
7. execute() runs them one by one

---

## ✅ 6. Layers Explained (IMPORTANT)

### ✅ Tests (WHAT to test)
- Define scenarios
- No UI logic

Example:
- Login
- Add to cart

---

### ✅ Flows (Business logic)

Represents **user journey**

Example:
- openHomePage()
- loginAsUser()

Responsibilities:
- Call Page methods
- Control execution order

---

### ✅ Pages (UI behavior)

Represents actions on UI

Example:
- enterUsername()
- clickLogin()

Responsibilities:
- Interact with browser
- Use locators

---

### ✅ Locators (Selectors only)

Example:

username = "#username"

Responsibilities:
- Store selectors
- No logic

---

## 🔗 7. Relationship Between Layers

Flow → Page → Locator → Playwright

Example:

loginAsUser()
   ↓
LoginPage.enterUsername()
   ↓
#username
   ↓
page.fill()

---

## ⚙️ 8. Utility Functions

We use reusable wait helpers:

### waitForPageToLoad
- Waits until page fully loads

### waitForLocator
- Waits until element is visible

---

## 🔐 9. Authentication Handling

HTTP authentication is handled globally in config file.

No need to write it in test or flow.

---

## ⚙️ 10. Configuration (env.ts)

Stores:
- URL
- Username
- Password

Example:

baseUrl = dev site

---

## ▶️ 11. Running Tests

npm command:

npx playwright test

---

## 🐞 12. Debugging

Use:

npx playwright test --debug

OR VS Code Debugger

---

## ✅ 13. Best Practices

### ✅ DO
- Keep logic in correct layer
- Use waits properly
- Use config for data

### ❌ DON’T
- Don’t use locators in flows
- Don’t write UI steps in tests
- Don’t hardcode credentials

---

## 📈 14. Scalability Benefits

- Supports multiple brands
- Easy to add new tests
- Low maintenance effort

---

## 🎯 15. Summary

This framework ensures:
- Clean architecture
- Easy readability
- High scalability
- Better collaboration across teams

---

## ✅ Final Note

If unsure:
Ask before changing framework structure.

---

