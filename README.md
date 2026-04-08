# Playwright + Cucumber (TypeScript) Automation Framework

## Overview

### This project is a UI automation framework built using:
*	Playwright
*	Cucumber (BDD)
*	TypeScript
*	Page Object Model (POM)

### It automates key user journeys on BBC Shop including:
*	Login Validation
*	Landing page validation
*	Header menu validation
*	Product Flow - Product search and add to basket
*	Checkout validation

### Tech Stack
*   Playwright → Browser automation
*   Cucumber → BDD test design
*   TypeScript → Type safety & maintainability

### Framework Design
*   Page Object Model (POM)
*   LoginPage - Login functionality
*   LandingPage - Account page & header validation
*   CheckoutPage - Checkout assertions

### Step Definitions
*   login.steps.ts -> login flow
*   landingpage.steps.ts -> account & header validations
*   shop-bbc.steps.ts ->  product & checkout flow

### Hooks
*   Located in: src/hooks/hooks.ts
    Handles: Browser setup (Before), Cleanup (After), Screenshot on failure

### Logs
*   Located in: src/utils/logger.ts
    Handles: Logs and displays test logs where provided (some examples are added)

### Run tests
*   npm test
    (Executes test scenarios, Generates JSON report)

### Run tests + HTML report
*   npm run test:report
    (Executes test scenarios, Generates JSON report, Generates HTML report)

### Reporting
*   JSON Report: reports/cucumber-report.json
*   HTML Report: reports/html/index.html
*   Screenshots (on failure): reports/screenshots/

### Logging (Winston Integration)
*   This framework uses Winston for structured and centralized logging.
    The logger is implemented in: src/utils/logger.ts



 

