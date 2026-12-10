// @ts-check
import { defineConfig, devices } from '@playwright/test';



/**
 * @see https://playwright.dev/docs/test-configuration
 */
const config = ({
  testDir: './tests',
  workers: 1,
  retries: 1,
  timeout: 31000,
  expect:
  {
    timeout: 10000,
  },
  reporter: 'html',
  projects:
  [ 
    {
      name: 'chrome',
      use: {
        browserName: 'chromium',
        headless: process.env.CI ? true : false,
        screenshot: 'only-on-failure', // on, off, only-on-failure
        video: 'retain-on-failure', // on, off, retain-on-failure, on-first-retry
        trace: 'retain-on-failure', // on, off, retain-on-failure, on-first-retry
  }
    },

{
      name: 'firefox',
      use: {
        browserName: 'firefox',
        headless: process.env.CI ? true : false,
        screenshot: 'only-on-failure', // on, off, only-on-failure
        video: 'retain-on-failure', // on, off, retain-on-failure, on-first-retry
        trace: 'retain-on-failure', // on, off, retain-on-failure, on-first-retry
  }
    },
{
      name: 'edge',
      use: {
        browserName: 'chromium',
        channel: 'msedge',
        headless: process.env.CI ? true : false,
        screenshot: 'only-on-failure', // on, off, only-on-failure
        video: 'retain-on-failure', // on, off, retain-on-failure, on-first-retry
        trace: 'retain-on-failure', // on, off, retain-on-failure, on-first-retry
  }
    },

    {
      name: 'safari',
      use: {
        browserName: 'webkit',
        headless: process.env.CI ? true : false,
        screenshot: 'only-on-failure', // on, off, only-on-failure
        video: 'retain-on-failure', // on, off, retain-on-failure, on-first-retry
        trace: 'retain-on-failure', // on, off, retain-on-failure, on-first-retry
  }
    }

  ]
 
  
});

module.exports = config
