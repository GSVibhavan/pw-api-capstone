import { request, FullConfig } from '@playwright/test';
import * as fs from 'fs';
import * as path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config();

export default async function globalSetup(config: FullConfig) {
  const baseURL = process.env.BASE_URL || 'https://dummyjson.com';
  const username = process.env.API_USERNAME || 'emilys';
  const password = process.env.API_PASSWORD || 'emilyspass';

  console.log('🔐 Starting authentication...');

  const req = await request.newContext({ baseURL });

  const res = await req.post('/auth/login', {
    data: { username, password },
    headers: { 'Content-Type': 'application/json' }
  });

  if (!res.ok()) {
    const error = await res.text();
    throw new Error(`Authentication failed: ${res.status()} - ${error}`);
  }

  const { accessToken, refreshToken } = await res.json();

  process.env.TOKEN = accessToken;
  process.env.REFRESH_TOKEN = refreshToken;

  const authFile = path.join(__dirname, '.auth', 'token.json');
  fs.mkdirSync(path.dirname(authFile), { recursive: true });
  fs.writeFileSync(authFile, JSON.stringify({ accessToken, refreshToken, timestamp: Date.now() }, null, 2));

  console.log('✅ Authentication successful, token stored');

  // Warm up the API to avoid cold start latency in performance tests
  console.log('🔥 Warming up API...');
  await req.get('/products/1');
  await req.get('/products?limit=10');
  console.log('✅ API warmed up');

  await req.dispose();
}
