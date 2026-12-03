import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './e2e',
  timeout: 30000,
  use: {
    baseURL: 'http://127.0.0.1:8125',
    headless: true,
    serviceWorkers: 'block',
  },
  webServer: {
    command: 'python3 -m http.server 8125 --bind 127.0.0.1',
    url: 'http://127.0.0.1:8125/index.html',
    reuseExistingServer: true,
    timeout: 30000,
  },
  projects: [{ name: 'chromium', use: { browserName: 'chromium' } }],
});
