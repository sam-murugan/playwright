import { defineConfig } from '@playwright/test';
import { env } from './config/env';

export default defineConfig({

  testDir: './tests',

  use: {
    headless: false,   // browser will open visibly


    baseURL: env.baseUrl,

    httpCredentials: {
      username: env.httpAuth.username,
      password: env.httpAuth.password
    },

    viewport: { width: 1920, height: 1080 },
    deviceScaleFactor: 1

  }

});