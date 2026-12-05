import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './production',
  workers: 1,
  timeout: 120000,
  use: {
    baseURL: 'http://127.0.0.1:4174',
    launchOptions: {
      executablePath: process.env.CHROMIUM_PATH,
      args: ['--no-sandbox', '--no-zygote', '--disable-dev-shm-usage'],
    },
  },
  webServer: {
    command:
      'node node_modules/vite/bin/vite.js preview --host 127.0.0.1 --port 4174',
    url: 'http://127.0.0.1:4174',
    gracefulShutdown: { signal: 'SIGINT', timeout: 10000 },
    timeout: 30000,
    reuseExistingServer: false,
  },
});
