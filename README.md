# Cypress Demo

A boilerplate Cypress end-to-end testing project. It is configured for Cypress 16.5.0 and uses Chrome as its default test browser.

## Requirements

- Node.js 22.x, 24.x, or 26+
- npm 10.1+
- Google Chrome for local test runs

Install the locked dependencies with:

```sh
npm ci
```

## Project structure

- `cypress/e2e` contains the example end-to-end specs.
- `cypress/fixtures` contains example data files.
- `cypress/reports` stores Mochawesome JSON reports and screenshots moved there after capture.
- `cypress.config.js` configures Cypress, registers Node tasks, and moves screenshots into the reports folder.

The configuration keeps old screenshots by setting `trashAssetsBeforeRuns` to `false`, disables video, sets a 4-second default command timeout, enables two retries, and selects Chrome so runs do not fall back to the deprecated Electron browser.

Public sample settings such as `host` and `api_server` use `Cypress.expose()`. Pass public runtime overrides with `--expose`; use `cy.env()` for secrets.

## Run Cypress

Open the interactive runner:

```sh
npm run uitest
```

Run headlessly and generate the HTML Mochawesome report:

```sh
npm test
npm run generate-report
```

## Docker

The Docker image pins Cypress 16.5.0, Node.js 26, Chrome, Firefox, and Edge. Build and run the suite with:

```sh
docker compose up --build
```
