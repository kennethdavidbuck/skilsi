import { defineConfig } from '@playwright/test';
export default defineConfig({
  testDir: './jig-checks',
  workers: 1,
  timeout: 60000,
  use: {
    baseURL: 'http://127.0.0.1:4175',
    launchOptions: {
      executablePath: process.env.CHROMIUM_PATH,
      args: ['--no-sandbox', '--no-zygote', '--disable-dev-shm-usage'],
    },
  },
  webServer: {
    command:
      'node node_modules/vite/bin/vite.js preview --outDir dist-jig --host 127.0.0.1 --port 4175',
    url: 'http://127.0.0.1:4175',
    gracefulShutdown: { signal: 'SIGINT', timeout: 10000 },
    reuseExistingServer: false,
  },
});
