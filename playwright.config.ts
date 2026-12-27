import { defineConfig, devices } from '@playwright/test';

/**
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({
  testDir: './tests',
  /* Run tests in files in parallel */
  fullyParallel: true,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  retries: process.env.CI ? 2 : 0,
  /* Opt out of parallel tests on CI. */
  workers: process.env.CI ? 1 : undefined,
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: [
    [
      'html',
      {
        open: 'never',
        outputFolder: process.env.DROPOUTS ? 'playwright-report/dropouts' : 'playwright-report/e2e',
      },
    ],
    ['line'],
  ],
  outputDir: process.env.DROPOUTS ? 'test-results/dropouts' : 'test-results/e2e',
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    /* Base URL to use in actions like `await page.goto('/')`. */
    baseURL: 'http://localhost:3000',

    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    trace: 'on-first-retry',
  },

  /* Configure projects for major browsers */
  // chromium only — add firefox/webkit projects when cross-browser bugs actually appear
  projects: [
    {
      name: 'chromium',
      testIgnore: /\.prod\.spec\.ts$/,
      // CPU-sensitive: other tests running in parallel cause underruns. See test:dropouts.
      grepInvert: process.env.DROPOUTS ? undefined : /dropouts:/,
      use: {
        ...devices['Desktop Chrome'],
        // Audio worklets never start under the default autoplay policy in headless
        launchOptions: {
          args: ['--autoplay-policy=no-user-gesture-required'],
        },
      },
    },
    {
      // Vite only inlines small assets at build time, so dev cannot catch
      // asset transforms that break the built output.
      name: 'production-build',
      testMatch: /\.prod\.spec\.ts$/,
      use: { ...devices['Desktop Chrome'], baseURL: 'http://localhost:4180' },
    },
  ],

  /* Run your local dev server before starting the tests */
  webServer: [
    {
      command: 'vp dev',
      url: 'http://localhost:3000',
      reuseExistingServer: !process.env.CI,
      timeout: 120 * 1000,
    },
    ...(process.env.DROPOUTS
      ? []
      : [
          {
            command: 'vp build && vp preview --port 4180 --strictPort',
            url: 'http://localhost:4180',
            reuseExistingServer: false,
            timeout: 120 * 1000,
          },
        ]),
  ],
});
