### Pre-requisites
- IDE (VSCode, IntelliJ ...)
- nodejs
- Git

### Install dependencies
- npm install
- (if there are still any problems with the packages, we can install the packages separately)

Playwright will download the browsers needed as well as create the following files.

- node_modules
- playwright.config.js
- package.json
- package-lock.json
- tests/
    example.spec.js
- tests-examples/
    demo-todo-app.spec.js

  
#### dotenv Package Installation Command
- npm install dotenv --save

## Playwright Important Commands

  npx playwright install
   - Install Browsers manually.
    
  npx playwright test
   - Runs the end-to-end tests.

  npx playwright test --ui
   - Starts the interactive UI mode.

  npx playwright test --project=chromium
   - Runs the tests only on Desktop Chrome.

  npx playwright test example
  -  Runs the tests in a specific file.

  npx playwright test --debug
  - Runs the tests in debug mode.

  npx playwright codegen
- Auto generate tests with Codegen.

## Running the test
  
    npm run run-test
    
    (or)
    
    npx playwright test

## Generate report

    npm run show-report

    (or)

    npx playwright show-report

## .env file has global variables
