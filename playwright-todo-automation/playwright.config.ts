import { defineConfig } from '@playwright/test';

export default defineConfig({
  timeout: 60000,
  retries: 0,

  reporter: [
    ['html', { open: 'never' }],
    ['list']
  ],

  use: {
    headless: true, // Codespace ต้อง true
    viewport: { width: 1280, height: 720 },
    actionTimeout: 30000,
    navigationTimeout: 30000,

    trace: 'on',        // เก็บ trace ทุก test
    screenshot: 'on',   // ทุก test
    video: 'on',        // ทุก test

    launchOptions: {
      args: [
        '--no-sandbox',
        '--disable-setuid-sandbox',
        '--disable-dev-shm-usage'
      ]
    },
  },
});