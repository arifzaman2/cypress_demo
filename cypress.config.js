const { defineConfig } = require('cypress')
const fs = require('node:fs/promises')
const path = require('node:path')

module.exports = defineConfig({
  defaultBrowser: 'chrome',
  trashAssetsBeforeRuns: false,
  video: false,
  defaultCommandTimeout: 4000,
  expose: {
    host: 'veronica.dev.local',
    api_server: 'http://localhost:8888/v1/',
    circle: false,
    shippable: false,
  },
  reporter: 'cypress-multi-reporters',
  reporterOptions: {
    reporterEnabled: 'mochawesome',
    mochawesomeReporterOptions: {
      reportDir: 'cypress/reports',
      charts: true,
      quiet: true,
      overwrite: false,
      html: false,
      json: true,
    },
  },
  retries: 2,
  e2e: {
    setupNodeEvents(on, config) {
      on('task', {
        echo(message) {
          return String(message)
        },
        readProjectConfig() {
          return fs.readFile(path.join(config.projectRoot, 'cypress.config.js'), 'utf8')
        },
        workingDirectory() {
          return process.cwd()
        },
      })

      on('after:screenshot', async (details) => {
        const timestamp = new Date(details.takenAt).toISOString().replace(/[:.]/g, '-')
        const fileName = `${timestamp}-${path.basename(details.path)}`
        const newPath = path.join(config.projectRoot, 'cypress', 'reports', fileName)

        await fs.mkdir(path.dirname(newPath), { recursive: true })
        await fs.rename(details.path, newPath)

        return { path: newPath }
      })
    }
  }
})
