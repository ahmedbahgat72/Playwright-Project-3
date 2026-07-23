# Playwright Automation Template

## Overview

A ready-to-use Playwright JavaScript automation template built following industry best practices for end-to-end testing.

### Key Features

-  **Page Object Model (POM)** - Organized page components and actions
-  **Reusable Fixtures** - Custom test fixtures for common scenarios
-  **Modular Structure** - Clean, organized folder layout
-  **Centralized Test Data** - All test data in one place
-  **Utility Functions** - Helper functions, logging, and API client
-  **Production-Ready** - Best practices implemented from the start

---

## Project Structure

```
playwright-template/
├── package.json
├── playwright.config.js
├── README.md
├── .env
├── .gitignore
│
├── tests/
│   ├── auth/                 # Login/logout tests
│   ├── smoke/                # Smoke tests
│   └── regression/           # Full regression tests
│
├── pages/
│   ├── base/                 # BasePage with common functions
│   ├── auth/                 # Authentication pages
│   └── home/                 # Home/dashboard pages
│
├── fixtures/                 # Custom fixtures for logged-in sessions
│
├── data/
│   ├── users.json            # User test data
│   ├── testData.js           # Other test data
│   └── environments/
│       ├── dev.json          # Development environment
│       └── prod.json         # Production environment
│
├── utils/
│   ├── helpers.js            # Helper functions
│   ├── logger.js             # Logging wrapper
│   └── apiClient.js          # API request client
│
└── resources/                # Test files (PDFs, CSVs, images, etc.)
```

---

## Installation

### Prerequisites

- **Node.js** (v16 or higher)
  - Download from [nodejs.org](https://nodejs.org)
  - Verify installation:
    ```bash
    node -v
    npm -v
    ```

### Setup

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Install Playwright browsers**
   ```bash
   npx playwright install
   ```

---

## Running Tests

### Run all tests
```bash
npx playwright test
```

### Run specific test file
```bash
npx playwright test tests/auth/login.spec.js
```

### Run in headed mode (browser visible)
```bash
npx playwright test --headed
```

### Run with interactive UI mode
```bash
npx playwright test --ui
```

### Run with debugging
```bash
npx playwright test --debug
```

---

## Test Data Management

| File/Folder | Purpose |
|---|---|
| `data/users.json` | User credentials and profiles |
| `data/testData.js` | Additional test data objects |
| `data/environments/dev.json` | Development environment config |
| `data/environments/prod.json` | Production environment config |

---

## Utilities

### helpers.js
Common utility functions like:
- Random email generation
- Password validation
- String utilities

### logger.js
Logging wrapper for:
- Console logging with timestamps
- Test execution tracking
- Debug information

### apiClient.js
API request client for:
- HTTP requests
- Authentication
- API testing

---

## Resources

The `resources/` folder contains static test files for upload tests:
- PDFs
- CSV files
- Images
- Other document types

---

## Environment Configuration

Create a `.env` file in the root directory with the following variables:

```env
BASE_URL=https://example.com
ENV=dev
API_KEY=your_api_key_here
```

---

## Best Practices Implemented

 **Page Object Model (POM)** - Separates page logic from tests
 **Custom Fixtures** - Reusable test setup to reduce code duplication
 **Modular Structure** - Easy to navigate and maintain
 **Centralized Test Data** - Single source of truth for test data
 **Environment Management** - Support for multiple environments
 **Utility Functions** - DRY principle with shared utilities
 **Logging** - Comprehensive logging for debugging

## Centralized test data

- Utility functions for shared commands

- Clear folder structure

- Ready for team scaling or large projects

 ## Summary

This template allows any automation team to:

- Start a new project quickly
- Write clean, readable tests
- Apply Playwright and JavaScript best practices
- Easily handle multiple environments
