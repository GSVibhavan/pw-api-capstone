import { defineConfig } from '@playwright/test';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default defineConfig({
  globalSetup: path.resolve(__dirname, './global-setup.ts'),
  testDir: './tests',
  timeout: 30_000,
  retries: 1,
  workers: '50%',
  use: {
    baseURL: process.env.BASE_URL || 'https://dummyjson.com',
    extraHTTPHeaders: {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
      ...(process.env.TOKEN ? { 'Authorization': `Bearer ${process.env.TOKEN}` } : {})
    }
  },
  reporter: [
    ['html'],
    ['list'],
    ['junit', { outputFile: 'reports/junit.xml' }],
    ['json', { outputFile: 'reports/results.json' }]
  ]
});
